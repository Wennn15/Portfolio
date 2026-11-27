<?php
/*
Programmer Name : Sim Tian (TP077056)
Program Name    : DP.NT.GetMoodSummary.php
Description     : Retrive mood summary from database
First Written on: Friday, 20-June-2025
*/
session_start();
include 'config.php';

$userID = $_SESSION['usr_user_id'] ?? null;
$month = $_GET['month'] ?? date('m');
$year = $_GET['year'] ?? date('Y');

if (!$userID) {
    echo json_encode(['error' => 'User not logged in']);
    exit;
}

$sql = "SELECT ntj_mood AS mood, COUNT(*) AS count
        FROM nutrition_journal
        WHERE ntj_user_id = ?
          AND MONTH(ntj_entry_date) = ?
          AND YEAR(ntj_entry_date) = ?
          AND ntj_mood != ''
        GROUP BY ntj_mood";


$stmt = $con->prepare($sql);
$stmt->bind_param("iii", $userID, $month, $year);
$stmt->execute();
$result = $stmt->get_result();

$moods = [];
while ($row = $result->fetch_assoc()) {
    $moods[$row['mood']] = (int)$row['count'];
}

echo json_encode($moods);
?>
