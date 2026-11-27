<!--
Programmer Name : Sim Tian (TP077056)
Program Name    : register.php
Description     : PHP - Member Registration Form
First Written on: Monday, 26-May-2025
Edited on : Tuesday, 24-June-2025
-->

<?php
include('config.php');

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

function sanitize($data, $con) {
    return mysqli_real_escape_string($con, trim($data));
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    // Get and sanitize form data
    $username = sanitize($_POST['username'], $con);
    $fullName = sanitize($_POST['fullName'], $con);
    $email = sanitize($_POST['email'], $con);
    $phone = sanitize($_POST['phone'], $con);
    $password = sanitize($_POST['password'], $con);
    $confirmPassword = sanitize($_POST['confirmPassword'], $con);
    $securityKeyword = sanitize($_POST['security_keyword'], $con);
    $role = 'member'; // Fixed as member

    // Password match check
    if ($password !== $confirmPassword) {
        echo "<script>
                alert('Passwords do not match.');
                window.location.replace('register.html');
            </script>";
        exit;
    }

    // Username uniqueness check
    $checkUserQuery = "SELECT * FROM users WHERE usr_username = '$username'";
    $result = $con->query($checkUserQuery);
    if ($result->num_rows > 0) {
        echo "<script>
                alert('Username already taken.');
                window.location.replace('register.html');
            </script>";
        exit;
    }

    // Optional: Hash the password (recommended)
    // $password = password_hash($password, PASSWORD_DEFAULT);

    // Insert into users table
    $stmt = $con->prepare("INSERT INTO users (usr_username, usr_full_name, usr_email, usr_phone, usr_password, usr_security_keyword, usr_role) 
                           VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssss", $username, $fullName, $email, $phone, $password, $securityKeyword, $role);

    if ($stmt->execute()) {
        $userID = $stmt->insert_id;

        // Get and validate member fields
        $dobInput = $_POST['dob'];
        $dob = DateTime::createFromFormat('d/m/Y', $dobInput);
        if (!$dob) {
            echo "<script>
                    alert('Invalid date format. Please use DD/MM/YYYY.');
                    window.location.replace('register.html');
                  </script>";
            exit;
        }
        $dobFormatted = $dob->format('Y-m-d');
        $gender = sanitize($_POST['gender'], $con);
        $height = (float) $_POST['height'];
        $weight = (float) $_POST['weight'];
        $goal = sanitize($_POST['goal'], $con);

        // Insert into member_profiles table
        $stmt_member = $con->prepare("INSERT INTO member_profiles (mbp_user_ID, mbp_dob, mbp_gender, mbp_height, mbp_weight, mbp_goal) 
                                      VALUES (?, ?, ?, ?, ?, ?)");
        $stmt_member->bind_param("issdds", $userID, $dobFormatted, $gender, $height, $weight, $goal);

        if ($stmt_member->execute()) {
            echo "<script>
                    alert('Registration successful!');
                    window.location.replace('login.html');
                </script>";
        } else {
            echo "Member profile insert failed: " . $stmt_member->error;
        }
    } else {
        echo "User insert failed: " . $stmt->error;
    }

    $con->close();
}
?>
