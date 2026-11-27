<?php
/*
Programmer Name : Sim Tian (TP077056)
Program Name    : DP.PS.GetMemberData.php
Description     : Personalized Diet Plan - Get Member Data for chatbot 
First Written on: Sunday, 15-June-2025
Edited on : Sunday, 22-June-2025
*/
session_start();
header('Content-Type: text/plain; charset=UTF-8');

if (!isset($_SESSION['usr_user_id'])) {
    http_response_code(401);
    echo 'ERROR: Please log in to retrieve your nutrition profile.';
    exit;
}

include 'config.php';

$mbp_user_ID = (int) $_SESSION['usr_user_id'];

$sql = "SELECT mbp_height, mbp_weight, mbp_dob, mbp_gender FROM member_profiles WHERE mbp_user_ID = ?";
$stmt = $con->prepare($sql);

if (!$stmt) {
    die("Prepare failed: " . $con->error);
}

$stmt->bind_param("i", $mbp_user_ID);
$stmt->execute();
$result = $stmt->get_result();
$userData = $result->fetch_assoc();

if (!$userData) {
    echo "ERROR: No user found";
    exit;
}

$height = $userData['mbp_height'];
$weight = $userData['mbp_weight'];
$dob = $userData['mbp_dob'];
$genderVal = strtolower(trim((string) $userData['mbp_gender']));

if ($genderVal === '0') {
    $gender = 'Male';
} elseif ($genderVal === '1') {
    $gender = 'Female';
} else {
    $gender = ucfirst($genderVal);
}

if (empty($dob) || $dob === '0000-00-00') {
    http_response_code(422);
    echo 'ERROR: Add your date of birth to your profile before creating a personalized plan.';
    exit;
}

$dobDate = new DateTime($dob);
$today = new DateTime();
$age = $today->diff($dobDate)->y;

// ✅ Output for frontend
echo "$height,$weight,$age,$gender";
?>
