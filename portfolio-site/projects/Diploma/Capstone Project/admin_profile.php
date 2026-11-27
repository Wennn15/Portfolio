<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Profile - RUNTIME FITNESS</title>
    <style>
        body {
            padding: 2rem; 
            font-family:font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: #fdf8f2;
        }

        .profile-container {
            max-width: 600px;
            margin: auto;
            background: white;
            padding: 2rem;
            border-radius: 14px;
            box-shadow: 0 6px 18px rgba(0,0,0,0.07);
        }

        h2 {
            color: #5a4033;
            margin-bottom: 1rem;
        }

        label {
            font-weight: bold;
            display: block;
            margin-top: 1rem;
        }

        input[type="text"], input[type="email"] {
            width: 100%;
            padding: 0.5rem;
            border: 1px solid #ccc;
            border-radius: 8px;
        }

        button{
            margin-top: 1.5rem;
            padding: 0.6rem 1.2rem;
            background-color: #836953;
            color: white;
            border: none;
            border-radius: 12px;
            cursor: pointer;
        }

        button:hover {
            background-color: #a5836b;
        }
    </style>
</head>
<body>
    <div class="profile-container">
        <h2>Admin Profile</h2>
        <form action="update_admin_profile.php" method="POST">
            <label for="name">Name:</label>
            <input type="text" id="name" name="name" value="<?=htmlspecialchars($adminName)?>"> <!--CAN EDIT: I don't have admin name database-->

            <label for="email">Email:</label>
            <input type="email" id="email" value="admin@example.com">

            <button type="submit">Update Profile</button>
        </form>
    </div>
</body>
</html>
