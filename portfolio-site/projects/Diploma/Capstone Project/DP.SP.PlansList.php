<!--
Programmer Name : Sim Tian (TP077056)
Program Name    : DP.SP.PlansList.php
Description     : Show the list of saved diet plans
First Written on: Sunday, 22-June-2025
-->
<?php
session_start();
if (!isset($_SESSION['usr_user_id'])) {
    echo "<script>alert('Please login first.'); window.location.href = 'login.html';</script>";
    exit;
}

include("config.php");

$userId = $_SESSION['usr_user_id'];

if (isset($_SESSION['plan_deleted'])) {
    if ($_SESSION['plan_deleted']) {
        echo "<script>alert('Plan deleted successfully!');</script>";
    } else {
        echo "<script>alert('Failed to delete plan. Please try again.');</script>";
    }
    unset($_SESSION['plan_deleted']);
}

$stmt = $con->prepare("SELECT * FROM meal_plans WHERE mpl_user_id = ? ORDER BY mpl_created_at DESC");
$stmt->bind_param("i", $userId);
$stmt->execute();
$result = $stmt->get_result();
$plans = $result->fetch_all(MYSQLI_ASSOC);
?>

<!DOCTYPE html>
<html>
<head>
    <title>My Plans</title>
    <style>
        body {
            font-family: Arial, sans-serif;
        }
        .plan-card {
            border: 1px solid #ddd;
            padding: 15px;
            margin: 10px;
            border-radius: 8px;
        }
        .plan-title {
            font-size: 18px;
            font-weight: bold;
        }
        .main-header {
            background-color: #f0f0f0;
            padding: 10px;
        }
        .main-nav ul {
            list-style: none;
            padding: 0;
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 15px;
        }
        .main-nav ul li a {
            text-decoration: none;
            color: #333;
        }
        .main-nav ul li.active a {
            font-weight: bold;
        }
    </style>
</head>
<body>
    <header class="main-header">
        <nav class="main-nav">
            <ul>
                <li class="active"><a href="DP.MAIN.php">Home</a></li>
                <li><a href="DP.DF.Main.php">Diet Plans</a></li>
                <li><a href="DP.PS.Main.php">Personalized Diet Plan</a></li>
                <li><a href="DP.PS.step1.php">Nutrition Chatbot</a></li>
                <li><a href="DP.NT.Main.php">Nutrition Journal</a></li>
                <li><a href="DP.SP.PlansList.php">My Plans</a></li>
                <li><a href="workoutPlan.php">Workout Plans</a></li>
                <li><a href="viewProfile.php">Profile</a></li>
                <li><a href="logout.php">Logout</a></li>
            </ul>
        </nav>
    </header>

    <h1>My Saved Plans</h1>

    <?php if (count($plans) === 0): ?>
        <p>You haven't saved any plans yet.</p>
    <?php else: ?>
        <?php foreach ($plans as $plan): ?>
            <div class="plan-card">
                <div class="plan-title"><?= htmlspecialchars($plan['mpl_title']) ?></div>
                <div>Created on: <?= date("d M Y", strtotime($plan['mpl_created_at'])) ?></div>
                <a href="DP.SP.ViewDetails.php?mpl_id=<?= $plan['mpl_id'] ?>">📄 View Details</a>
            </div>
        <?php endforeach; ?>
    <?php endif; ?>
</body>
</html>
