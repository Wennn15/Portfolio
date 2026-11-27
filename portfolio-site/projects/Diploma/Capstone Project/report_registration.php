<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Report</title>
    <style>
        body {
            background: #fdf8f2;
            padding: 2rem;
            font-family: sans-serif;
        }

        .report-box {
            max-width: 600px;
            margin: auto;
            background: white;
            padding: 2rem;
            border-radius: 14px;
            box-shadow: 0 6px 18px rgba(0,0,0,0.07);
        }

        h2{
            color: #5a4033;
            margin-bottom: 1rem;
        }

        ul{
            list-style: none;
            padding: 0;
        }

        li {
            margin-bottom: 1rem;
            font-size: 1.1rem;
        }
    </style>
</head>
<body>
    <div class="report-box">
        <h2>Member Registration Report</h2>
        <ul>
            <li><strong>This Week:</strong> <?= $weekly ?> members</li>
            <li><strong>This Month:</strong> <?= $monthly ?> members</li>
            <li><strong>This Year:</strong> <?= $yearly ?> members</li>
        </ul>
    </div>
</body>
</html>
