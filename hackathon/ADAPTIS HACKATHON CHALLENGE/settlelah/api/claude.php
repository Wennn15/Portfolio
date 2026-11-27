<?php
/*
 * SettleLah AI endpoint.
 * Receives chat or receipt-photo requests from js/ai-bridge.js and forwards them to the Anthropic
 * Messages API, so the API key never reaches the browser.
 *
 * GET  api/claude.php?health=1  -> {"ok": true} when a key is configured
 * POST api/claude.php           -> {"tier": "quick|default|complex", "messages": [...], "tools": [...]}
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$config = is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : [];
if (!is_array($config)) $config = [];

$apiKey = getenv('ANTHROPIC_API_KEY') ?: ($config['api_key'] ?? '');
$models = [
    'quick'   => $config['model_quick']   ?? 'claude-haiku-5-5',
    'default' => $config['model_default'] ?? 'claude-sonnet-5-5',
    'complex' => $config['model_complex'] ?? 'claude-sonnet-5-5',
];

function reply(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if (isset($_GET['health'])) {
    reply(200, ['ok' => $apiKey !== '' && function_exists('curl_init')]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(405, ['error' => ['message' => 'Use POST.']]);
}
if ($apiKey === '') {
    reply(503, ['error' => ['message' => 'No API key set. Copy api/config.example.php to api/config.php and add your key.']]);
}
if (!function_exists('curl_init')) {
    reply(500, ['error' => ['message' => 'PHP cURL extension is not enabled.']]);
}

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 25 * 1024 * 1024) {
    reply(413, ['error' => ['message' => 'Request too large. Use a photo under 20 MB.']]);
}
$in = json_decode($raw, true);
if (!is_array($in) || empty($in['messages']) || !is_array($in['messages'])) {
    reply(400, ['error' => ['message' => 'Missing messages.']]);
}

// Only pass through the fields the app uses.
$payload = [
    'model'      => $models[$in['tier'] ?? 'default'] ?? $models['default'],
    'max_tokens' => 2048,
    'messages'   => $in['messages'],
];
if (!empty($in['tools']) && is_array($in['tools'])) {
    $payload['tools'] = $in['tools'];
}

$ch = curl_init('https://api.anthropic.com/v1/messages');
curl_setopt_array($ch, [
    CURLOPT_POST           => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT        => 120,
    CURLOPT_HTTPHEADER     => [
        'content-type: application/json',
        'x-api-key: ' . $apiKey,
        'anthropic-version: 2023-06-01',
    ],
    CURLOPT_POSTFIELDS     => json_encode($payload),
]);
$response = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);
curl_close($ch);

if ($response === false) {
    reply(502, ['error' => ['message' => 'Could not reach the Anthropic API: ' . $error]]);
}

http_response_code($status ?: 502);
echo $response;
