<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>View Members</title>
    <style>
        body {
            background: #fdf8f2;
            padding: 2rem;
            font-family: sans-serif;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 1.5rem;
        }

        th, td{
            padding: 1rem;
            border: 1px solid #ccc;
            text-align: left;
        }

        th {
            background-color: #e5d5c5;
            color: #5a4033
        }

        tr:hover {
            background-color: #f9f1e7;
        }

        h2 {
            color: #4d3d36;
        }
    </style>
</head>
<body>
    <h2>Registered Member Profiles</h2>
    <table>
        <tr><th>ID</th><th>Name</th><th>Email</th><th>Action</th></tr>
        <?php foreach ($member as $member): ?> <!--CAN EDIT: loop member in database-->
        <tr>
            <td><?= $member['id'] ?></td> <!--CAN EDIT: member id in database (or any identities info)-->
            <td><?= $member['name']?></td> <!--CAN EDIT: member name in database-->
            <td><?= $member['email']?></td> <!--CAN EDIT: member email in database-->
            <td>
                <a href="edit_member.php?id=<?= $member['id'] ?>">Edit</a> | <!--CAN EDIT: link to edit_member.php w member's ID passed via URL-->
                <a href="deactivate_member.php?id=<?= $member['id']?>" onclick="return confirm('Are you sure?')">Deactivate</a> <!--CAN EDIT: link to deactivate_member.php?id and includes js popup using onclick-->
            </td>
        </tr>
        <?php endforeach; ?> <!--end php for loop-->
    </table>
</body>
</html>
