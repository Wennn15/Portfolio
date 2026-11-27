<?php
// ---------------------------------------------------------------
// Contact form handler.
// - JS submits with fetch and gets JSON back.
// - Without JS, the form posts normally and we redirect back.
// Messages are appended to data/messages.csv (works on XAMPP with no
// mail server). Uncomment the mail() block once your host supports it.
// ---------------------------------------------------------------
declare(strict_types=1);
require __DIR__ . '/includes/config.php';

$isAjax = ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') === 'fetch';

function respond(bool $ok, string $text, array $errors, bool $isAjax): never
{
    if ($isAjax) {
        header('Content-Type: application/json');
        http_response_code($ok ? 200 : 422);
        echo json_encode(['ok' => $ok, 'message' => $text, 'errors' => $errors]);
    } else {
        $_SESSION['flash'] = ['type' => $ok ? 'success' : 'error', 'text' => $text];
        header('Location: index.php#contact');
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.php#contact');
    exit;
}

// CSRF check
if (!hash_equals($_SESSION['csrf'] ?? '', (string)($_POST['csrf'] ?? ''))) {
    respond(false, 'Your session expired. Refresh the page and try again.', [], $isAjax);
}

// Honeypot: pretend success so bots don't retry
if (!empty($_POST['website'])) {
    respond(true, 'Thanks! I will get back to you soon.', [], $isAjax);
}

// Simple rate limit: one message per 30 seconds per session
if (isset($_SESSION['last_contact']) && time() - $_SESSION['last_contact'] < 30) {
    respond(false, 'Please wait a moment before sending another message.', [], $isAjax);
}

$name    = trim((string)($_POST['name'] ?? ''));
$email   = trim((string)($_POST['email'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));

$errors = [];
if ($name === '' || mb_strlen($name) > 100) {
    $errors['name'] = 'Please enter your name.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 150) {
    $errors['email'] = 'Please enter a valid email.';
}
if (mb_strlen($message) < 10 || mb_strlen($message) > 2000) {
    $errors['message'] = 'Message should be 10 to 2000 characters.';
}
if ($errors) {
    respond(false, 'Please fix the highlighted fields.', $errors, $isAjax);
}

// Save to CSV
$dir = __DIR__ . '/data';
if (!is_dir($dir)) {
    mkdir($dir, 0750, true);
}
$fh = fopen($dir . '/messages.csv', 'a');
if ($fh === false) {
    respond(false, 'Could not save your message. Please email me directly.', [], $isAjax);
}
// Prefix values that start with = + - @ so Excel won't treat them as formulas
$safe = fn(string $v) => preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v;
fputcsv($fh, [date('c'), $safe($name), $safe($email), $safe($message)]);
fclose($fh);

/*
// Optional: email yourself (needs a configured mail server)
$headers = 'From: no-reply@' . ($_SERVER['SERVER_NAME'] ?? 'localhost') . "\r\n"
         . 'Reply-To: ' . $email;
mail($site['email'], 'Portfolio message from ' . $name, $message, $headers);
*/

$_SESSION['last_contact'] = time();
respond(true, 'Thanks! I will get back to you soon.', [], $isAjax);
