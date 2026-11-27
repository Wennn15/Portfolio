<!--
Programmer Name : Sim Tian (TP077056)
Program Name    : processEditProfile.php
Description     : Process of Updating User Profile
First Written on: Tuesday, 24-June-2025
Edited on: Tuesday, 24-June-2025
-->
<?php
session_start();
include 'config.php';

if (!isset($_SESSION['usr_user_id'])) {
    header("Location: login.html");
    exit();
}

$user_id = $_SESSION['usr_user_id'];

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Collect and sanitize input
    $username = trim($_POST["username"]);
    $fullName = trim($_POST["fullName"]);
    $email = trim($_POST["email"]);
    $phone = trim($_POST["phone"]);

    $dob = trim($_POST["dob"]); // Expected format: dd/mm/yyyy
    $gender = $_POST["gender"];
    $height = $_POST["height"];
    $weight = $_POST["weight"];
    $goal = trim($_POST["goal"]);

    // Convert date format to yyyy-mm-dd
    $dob_parts = explode("/", $dob);
    if (count($dob_parts) === 3) {
        $dob = $dob_parts[2] . "-" . $dob_parts[1] . "-" . $dob_parts[0];
    }

    // Update `users` table
    $sql_users = "UPDATE users SET usr_username = ?, usr_full_name = ?, usr_email = ?, usr_phone = ? WHERE usr_user_id = ?";
    $stmt_users = $con->prepare($sql_users);
    $stmt_users->bind_param("ssssi", $username, $fullName, $email, $phone, $user_id);

    // Update `member_profiles` table
    $sql_profile = "UPDATE member_profiles SET mbp_dob = ?, mbp_gender = ?, mbp_height = ?, mbp_weight = ?, mbp_goal = ? WHERE mbp_user_ID = ?";
    $stmt_profile = $con->prepare($sql_profile);
    $stmt_profile->bind_param("ssddsi", $dob, $gender, $height, $weight, $goal, $user_id);

    // Execute both
    $success_users = $stmt_users->execute();
    $success_profile = $stmt_profile->execute();

    if ($success_users && $success_profile) {
        echo "<script>alert('Profile updated successfully!'); window.location.href='editProfile.php';</script>";
    } else {
        echo "<script>alert('Error updating profile. Please try again.'); window.history.back();</script>";
    }

    $stmt_users->close();
    $stmt_profile->close();
    $con->close();
}
?>
