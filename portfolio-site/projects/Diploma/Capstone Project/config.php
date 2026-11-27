<?php
$con = new mysqli("localhost", "root", "", "sim");

if ($con->connect_error) {
    die("Failed to connect to database: " . $con->connect_error);
}
?>
