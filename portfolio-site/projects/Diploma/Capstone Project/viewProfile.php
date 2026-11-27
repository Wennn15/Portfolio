<?php
session_start();

if (!isset($_SESSION['usr_user_id'])) {
    header('Location: login.html');
    exit;
}

require_once 'config.php';

$userId = (int) $_SESSION['usr_user_id'];
$sql = 'SELECT u.usr_username, u.usr_full_name, u.usr_email, u.usr_phone, u.usr_role,
               p.mbp_dob, p.mbp_gender, p.mbp_height, p.mbp_weight, p.mbp_goal
        FROM users u
        LEFT JOIN member_profiles p ON p.mbp_user_ID = u.usr_user_id
        WHERE u.usr_user_id = ?';

try {
    $stmt = $con->prepare($sql);
    $stmt->bind_param('i', $userId);
    $stmt->execute();
    $user = $stmt->get_result()->fetch_assoc();
    $stmt->close();
} catch (mysqli_sql_exception $exception) {
    error_log('Unable to load Runtime Fitness profile: ' . $exception->getMessage());
    http_response_code(500);
    exit('Unable to load your profile right now. Please try again later.');
}

if (!$user) {
    http_response_code(404);
    exit('Profile not found.');
}

function profileValue(array $user, string $key): string
{
    return htmlspecialchars((string) ($user[$key] ?? ''), ENT_QUOTES, 'UTF-8');
}

$dateOfBirth = '';
if (!empty($user['mbp_dob']) && $user['mbp_dob'] !== '0000-00-00') {
    $dateOfBirth = date('Y-m-d', strtotime($user['mbp_dob']));
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Runtime Fitness - View Profile</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <link rel="stylesheet" href="profile.css">
    <script type="module" src="https://unpkg.com/@splinetool/viewer@1.10.7/build/spline-viewer.js"></script>
    <style>
        .logout-icon {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 14px 18px;
            border: 2px solid rgba(141, 113, 81, 0.1);
            border-radius: 24px;
            background: #fff;
            color: #8D7151;
            font-size: 15px;
            text-decoration: none;
            z-index: 1000;
        }

        .logout-icon:hover {
            color: #fff;
            background: #8D7151;
        }
    </style>
</head>
<body>
    <a href="memberHomepage.php" class="home-icon" title="BACK TO MAIN PAGE" aria-label="Back to dashboard">
        <i class="fas fa-home"></i>
    </a>
    <a href="logout.php" class="logout-icon">Logout</a>

    <div class="profile-container">
        <div class="avatar-section">
            <spline-viewer id="spline-avatar" events-target="global"></spline-viewer>
        </div>

        <div class="user-details">
            <div class="input-group">
                <label for="username">USERNAME</label>
                <input type="text" id="username" value="<?= profileValue($user, 'usr_username') ?>" readonly>
            </div>
            <div class="input-group">
                <label for="fullName">FULL NAME</label>
                <input type="text" id="fullName" value="<?= profileValue($user, 'usr_full_name') ?>" readonly>
            </div>
            <div class="input-group">
                <label for="email">EMAIL</label>
                <input type="email" id="email" value="<?= profileValue($user, 'usr_email') ?>" readonly>
            </div>
            <div class="input-group">
                <label for="phone">PHONE</label>
                <input type="tel" id="phone" value="<?= profileValue($user, 'usr_phone') ?>" readonly>
            </div>
            <div class="input-group">
                <label for="dob">DATE OF BIRTH</label>
                <input type="text" id="dob" value="<?= htmlspecialchars($dateOfBirth, ENT_QUOTES, 'UTF-8') ?>" readonly>
            </div>
            <div class="input-group">
                <label for="gender">GENDER</label>
                <input type="text" id="gender" value="<?= profileValue($user, 'mbp_gender') ?>" readonly>
            </div>
            <div class="input-group">
                <label for="height">HEIGHT</label>
                <input type="number" id="height" value="<?= profileValue($user, 'mbp_height') ?>" readonly>
            </div>
            <div class="input-group">
                <label for="weight">WEIGHT</label>
                <input type="number" id="weight" value="<?= profileValue($user, 'mbp_weight') ?>" readonly>
            </div>
            <div class="input-group">
                <label for="goal">FITNESS GOAL</label>
                <input type="text" id="goal" value="<?= profileValue($user, 'mbp_goal') ?>" readonly>
            </div>
        </div>

        <button class="edit-btn" onclick="window.location.href='editProfile.php'">EDIT</button>
    </div>

    <script>
        const role = <?= json_encode($user['usr_role']) ?>;
        const gender = <?= json_encode($user['mbp_gender'] ?? '') ?>;
        const avatar = document.getElementById('spline-avatar');

        if (role === 'member') {
            const avatarUrl = gender === 'female'
                ? 'https://prod.spline.design/zQQIvkTiRez2eqPg/scene.splinecode'
                : 'https://prod.spline.design/nam4RXFcB01Zdnz1/scene.splinecode';
            avatar.setAttribute('url', avatarUrl);
        }
    </script>
</body>
</html>
