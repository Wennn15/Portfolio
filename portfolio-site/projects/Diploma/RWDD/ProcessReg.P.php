<?php
require('config.php');
session_start();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['parentName'], $_POST['parentPW'], $_POST['parentEmail'])) {
        $parentName = trim($_POST['parentName']);
        $parentPW = $_POST['parentPW'];
        $parentEmail = trim($_POST['parentEmail']);

        $parentQuery = $con->prepare('INSERT INTO parent (parentName, parentPW, parentEmail) VALUES (?, ?, ?)');
        if ($parentQuery) {
            $parentQuery->bind_param('sss', $parentName, $parentPW, $parentEmail);
        }

        if ($parentQuery && $parentQuery->execute()) {
            $parentID = $parentQuery->insert_id;
            $parentQuery->close();
            echo "<script>
                    alert('Registration successful! Your Parent ID is: $parentID');
                    window.location.replace('LOGIN.P.html');
                  </script>";
        } else {
            if ($parentQuery) {
                $parentQuery->close();
            }
            echo "<script>
                    alert('Error occurred during registration. Please try again later.');
                    window.location.replace('Register.P.php');
                  </script>";
        }
    } else {
        echo "<script>
                alert('Please fill in all the required fields.');
                window.location.replace('Register.P.php');
              </script>";
    }
}
?>
