<?php
//JUST FOR UR REFERENCE, YOU MAY EDIT IT

include 'config.php';
session_start();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'];
    $email = $_POST['email'];

    // Example: Assuming current admin ID is stored in session
    $adminId = $_SESSION['admin_id'] ?? 1;

    $query = "UPDATE admins SET name='$name', email='$email' WHERE id=$adminId";
    if (mysqli_query($conn, $query)) {
        $_SESSION['admin_name'] = $name; // Update session name
        header("Location: admin_profile.php");
        exit;
    } else {
        echo "Failed to update profile: " . mysqli_error($conn);
    }
}
?>
