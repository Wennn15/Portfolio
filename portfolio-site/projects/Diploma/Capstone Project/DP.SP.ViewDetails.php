<!--
Programmer Name : Sim Tian (TP077056)
Program Name    : DP.SP.ViewDetails.php
Description     : View Diet Plans in details (Day 1 - Day 7)
First Written on: Sunday, 22-June-2025
-->

<?php
session_start();
if (!isset($_SESSION['usr_user_id'])) {
    echo "<script>alert('Please login first.'); window.location.href = 'login.html';</script>";
    exit;
}

if (!isset($_GET['mpl_id'])) {
    echo "<script>alert('No plan selected.'); window.location.href = 'DP.SP.PlansList.php';</script>";
    exit;
}

include("config.php");
$planId = $_GET['mpl_id'];
$userId = $_SESSION['usr_user_id'];

// Fetch plan from DB
$stmt = $con->prepare("SELECT * FROM meal_plans WHERE mpl_id = ? AND mpl_user_id = ?");
$stmt->bind_param("ii", $planId, $userId);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo "<script>alert('Plan not found.'); window.location.href = 'DP.SP.PlansList.php';</script>";
    exit;
}

$plan = $result->fetch_assoc();
$planData = json_decode($plan['mpl_plan_data'], true);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($plan['mpl_title']) ?> - Plan Details</title>
    <style>
        .account-links {
            display: flex;
            flex-wrap: wrap;
            gap: 16px;
            margin-bottom: 20px;
        }
        .account-links a {
            color: #8D7151;
            text-decoration: none;
        }
        .day-card {
            border: 1px solid #ccc;
            padding: 15px;
            margin: 10px 0;
            border-radius: 6px;
        }
        h2 { color: #333; }
        ul { list-style-type: none; padding: 0; }
        li { margin-bottom: 5px; }
    </style>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
</head>
<body>
<nav class="account-links" aria-label="Account navigation">
    <a href="DP.SP.PlansList.php">Back to My Plans</a>
    <a href="DP.MAIN.php">Diet Home</a>
    <a href="DP.PS.step1.php">Nutrition Chatbot</a>
    <a href="workoutPlan.php">Workout Plans</a>
    <a href="viewProfile.php">Profile</a>
    <a href="logout.php">Logout</a>
</nav>

<h1><?= htmlspecialchars($plan['mpl_title']) ?></h1>

<div style="margin-bottom: 20px;">
    <form action="DP.SP.DeletePlan.php" method="post" style="display:inline;" onsubmit="return confirm('Are you sure you want to delete this plan?');">
        <input type="hidden" name="mpl_id" value="<?= $planId ?>">
        <button type="submit" style="background-color: #e74c3c; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 4px;">
            🗑️ Delete Plan
        </button>
    </form>

    <button id="export-pdf-btn" style="background-color: #89CFF0; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 4px;">
        📤 Export Plan as PDF
    </button>

</div>

<p>Created on: <?= date("d M Y", strtotime($plan['mpl_created_at'])) ?></p>

<div id="plan-container">
    <?php foreach ($planData as $index => $day): ?>

        <div class="day-card">
            <h2>Day <?= $index + 1 ?></h2>
            <ul>
                <li><strong>Breakfast:</strong> <?= $day['breakfast']['name'] ?></li>
                <li><strong>Lunch:</strong> <?= $day['lunch']['name'] ?></li>
                <li><strong>Dinner:</strong> <?= $day['dinner']['name'] ?></li>
                <li><strong>Snack:</strong> <?= $day['snack']['name'] ?></li>
                <li><strong>Total Calories:</strong> <?= $day['totalCalories'] ?> kcal</li>
                <li><strong>Total Price:</strong> RM <?= number_format($day['totalPrice'], 2) ?></li>
            </ul>
        </div>
    <?php endforeach; ?>
</div>

<script>
    document.getElementById("export-pdf-btn").addEventListener("click", function () {
        const element = document.getElementById("plan-container"); // Or any container of the plan
        html2pdf().from(element).save("MyMealPlan.pdf");
    });

</script>
</body>
</html>
