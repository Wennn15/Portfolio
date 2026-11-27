<?php
session_start();
header('Content-Type: application/json');
/*Programmer Name : Sim Tian (TP077056)
Program Name    : DP.PS.ProcessSavePlan.php
Description     : Personalized Diet Plan - Save Generated Diet Plans to the database
First Written on: Sunday, 15-June-2025
Edited on : Sunday, 22-June-2025
*/
require 'config.php';

if (!isset($_SESSION['usr_user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Please log in to save a meal plan.']);
    exit;
}

try {
    $data = json_decode(file_get_contents('php://input'), true, 512, JSON_THROW_ON_ERROR);
} catch (JsonException $exception) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'The meal plan data is not valid JSON.']);
    exit;
}

$title = trim((string) ($data['title'] ?? ''));
$planData = $data['plan_data'] ?? null;

if ($title === '' || strlen($title) > 255 || !is_array($planData) || count($planData) === 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Missing required data.']);
    exit;
}

$encodedPlan = json_encode($planData);
if ($encodedPlan === false) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'The meal plan could not be encoded.']);
    exit;
}

try {
    $userId = (int) $_SESSION['usr_user_id'];
    $stmt = $con->prepare("INSERT INTO meal_plans (mpl_user_id, mpl_title, mpl_plan_data) VALUES (?, ?, ?)");
    $stmt->bind_param("iss", $userId, $title, $encodedPlan);

    if (!$stmt->execute()) {
        throw new mysqli_sql_exception($stmt->error, $stmt->errno);
    }

    echo json_encode([
        'success' => true,
        'message' => 'Your meal plan has been saved successfully!',
        'plan_id' => $stmt->insert_id
    ]);
    $stmt->close();
} catch (mysqli_sql_exception $exception) {
    error_log('Unable to save Runtime Fitness meal plan: ' . $exception->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Unable to save the meal plan right now. Please try again.']);
}
?>
    
    
