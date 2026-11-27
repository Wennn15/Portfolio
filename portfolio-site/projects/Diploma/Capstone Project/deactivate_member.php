<?php
//JUST FOR UR REFERENCE, YOU MAY EDIT IT

include 'config.php';

$memberId = $_GET['id'] ?? null;

if ($memberId) {
    $query = "UPDATE members SET status='inactive' WHERE id=$memberId";
    if (mysqli_query($conn, $query)) {
        header("Location: view_members.php");
        exit;
    } else {
        echo "Failed to deactivate member: " . mysqli_error($conn);
    }
} else {
    echo "Invalid member ID";
}
?>
