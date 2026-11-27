<?php
// ---------------------------------------------------------------
// Site settings: edit these first. Everything else reads from here.
// ---------------------------------------------------------------
declare(strict_types=1);

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$site = [
    'name'      => 'Yeo Pei Wen',
    'tagline'   => 'A FinTech student exploring how technology can solve real-world problems.',
    'eyebrow'   => 'Innovation Technology · Financial Technology (FinTech)',
    'intro'     => 'I am a second-year degree student seeking an internship from January to April 2027. I am eager to gain hands-on experience, learn from a professional team, and grow through constructive feedback.',
    'location'  => 'Cheras, Malaysia',
    'studying'  => 'Bachelor\'s Degree in Information Technology (Financial Technology), dual-degree programme with Asia Pacific University and Montfort University',
    'open_to'   => 'Internship · January–April 2027',
    'email'     => 'yeopeiwen0515@gmail.com',
    'phone'     => '+6012-5651900',
    'linkedin'  => 'https://www.linkedin.com/in/yeo-pei-wen-7aa11431a/',
    'photo'     => 'profile.jpeg',
];

$about = [
    'I am currently a second-year degree student study in Information Technology, specialising in Financial Technology (FinTech), through a dual-degree programme with Asia Pacific University of Technology & Innovation (APU) and De Montfort University (DMU).',
    'Through coursework, I have built web applications, Java and Python systems, a MySQL e-library, and an AI chatbot. I am currently looking for an internship from January to April 2027 to apply what I have learned in a professional environment.',
    'I am motivated, open to learning, and keen to grow through hands-on experience and constructive feedback.',
];

$skills = [
    'Programming & web' => ['Python', 'Java', 'HTML', 'JavaScript', 'CSS', 'PHP'],
    'Database'          => ['MySQL', 'Microsoft', 'SQL Server Management Studio'],
    'Design & creative' => ['UI/UX Design', 'Video Editing', 'Photo Editing', 'Poster Designing'],
    'Productivity & business' => ['Microsoft Word', 'Microsoft PowerPoint', 'Microsoft Excel', 'Financial Management'],
    'Languages'         => ['English — Fluent', 'Chinese — Native', 'Malay — Good'],
];

$journey = [
    ['when' => 'Current', 'title' => 'Bachelor\'s Degree in Information Technology (Financial Technology)', 'detail' => 'Dual-degree programme with Asia Pacific University and Montfort University. CGPA: 2.75 (Y2S1).'],
    ['when' => 'Completed', 'title' => 'Diploma in Software Engineering, Asia Pacific University', 'detail' => 'CGPA: 3.29.'],
    ['when' => 'During diploma', 'title' => 'IT Executive Intern, Easy Outdesk Sdn Bhd', 'detail' => 'Internship completed as part of the Diploma in Software Engineering.'],
    ['when' => 'Part-time', 'title' => 'Pharmacy Assistant, SY Pharmacy', 'detail' => 'Part-time work experience.'],
    ['when' => '2026', 'title' => 'FinTech Hackathon', 'detail' => 'Finalist.'],
    ['when' => 'Hackathon', 'title' => 'ADAPTIS Hackathon Challenge', 'detail' => 'Participated in the challenge.'],
];

/** Escape for HTML output. Use on every value you print. */
function e(?string $value): string
{
    return htmlspecialchars($value ?? '', ENT_QUOTES, 'UTF-8');
}

/** One CSRF token per session, used by the contact form. */
function csrf_token(): string
{
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(16));
    }
    return $_SESSION['csrf'];
}
