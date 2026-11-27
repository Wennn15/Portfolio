<!--
Programmer Name : Sim Tian (TP077056)
Program Name    : DP.NT.GetMonthlySummary.php
Description     : Retrive monthly summary from database
First Written on: Friday, 20-June-2025
-->
<?php
include 'config.php';
session_start();

$userId = $_SESSION['usr_user_id'] ?? null;
$month = $_GET['month'] ?? null;  // Format: MM
$year = $_GET['year'] ?? null;    // Format: YYYY

if (!$userId || !$month || !$year) {
    echo json_encode(["error" => "Missing data"]);
    exit;
}

// Format month like "01", "02", etc.
$month = str_pad($month, 2, "0", STR_PAD_LEFT);
$startDate = "$year-$month-01";
$endDate = date("Y-m-t", strtotime($startDate));

$sql = "SELECT 
            ntj_breakfast_calories,
            ntj_lunch_calories,
            ntj_dinner_calories,
            ntj_snacks_calories
        FROM nutrition_journal 
        WHERE ntj_user_id = ? AND ntj_entry_date BETWEEN ? AND ?";

$stmt = $con->prepare($sql);
$stmt->bind_param("sss", $userId, $startDate, $endDate);
$stmt->execute();
$result = $stmt->get_result();

$totalEntries = 0;
$totalCalories = 0;
$totalSpending = 0; // You can replace this with actual logic if you track spending

while ($row = $result->fetch_assoc()) {
    $totalEntries++;
    $totalCalories += (int)$row['ntj_breakfast_calories'];
    $totalCalories += (int)$row['ntj_lunch_calories'];
    $totalCalories += (int)$row['ntj_dinner_calories'];
    $totalCalories += (int)$row['ntj_snacks_calories'];
    $totalSpending += 45; // Fixed RM45 per day (or replace with real field)
}

$avgCalories = $totalEntries > 0 ? round($totalCalories / $totalEntries) : 0;
$avgSpending = $totalEntries > 0 ? round($totalSpending / $totalEntries, 2) : 0;

echo json_encode([
    "totalEntries" => $totalEntries,
    "avgCalories" => $avgCalories,
    "avgSpending" => $avgSpending
]);
?>
