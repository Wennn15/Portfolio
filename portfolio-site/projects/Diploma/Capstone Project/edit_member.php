<?php
//JUST FOR UR REFERENCE, YOU MAY EDIT IT

include 'config.php'; 

// Get member ID from URL
$memberId = $_GET['id'] ?? null;

if ($memberId) {
    $query = "SELECT * FROM members WHERE id = $memberId";
    $result = mysqli_query($conn, $query);
    $member = mysqli_fetch_assoc($result);
} else {
    die("Invalid member ID");
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'];
    $email = $_POST['email'];

    $update = "UPDATE members SET name='$name', email='$email' WHERE id=$memberId";
    if (mysqli_query($conn, $update)) {
        header("Location: view_members.php");
        exit;
    } else {
        echo "Update failed: " . mysqli_error($conn);
    }
}
?>

<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Member</title>
</head>
<body>
    <h2>Edit Member</h2>
    <form method="POST">
        <label>Name:</label><br>
        <input type="text" name="name" value="<?= htmlspecialchars($member['name']) ?>" required> <br><br>
        <label>Email:</label>
        <input type="email" name="email" value="<?= htmlspecialchars($member['email'])?>" required><br><br>
        <button type="submit">Update</button>
    </form>
</body>
</html>
