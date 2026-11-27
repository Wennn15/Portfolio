<?php
/** @var array $site */
$pageTitle = isset($pageTitle) ? $pageTitle . ' · ' . $site['name'] : $site['name'] . ' · Portfolio';
$isHome = basename($_SERVER['SCRIPT_NAME']) === 'index.php';
$base = $isHome ? '' : 'index.php';
?>
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?= e($pageTitle) ?></title>
    <meta name="description" content="<?= e($site['intro']) ?>">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/style.css">
    <script src="assets/js/main.js" defer></script>
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>

<header class="site-header">
    <div class="container header-inner">
        <a class="brand" href="index.php"><?= e($site['name']) ?></a>

        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">
            <span></span><span></span><span></span>
        </button>

        <nav id="site-nav" class="site-nav" aria-label="Main">
            <a href="<?= $base ?>#about">About</a>
            <a href="<?= $base ?>#projects">Projects</a>
            <a href="<?= $base ?>#skills">Skills</a>
            <a href="<?= $base ?>#journey">Education &amp; experience</a>
            <a href="<?= $base ?>#contact">Contact</a>
        </nav>
    </div>
</header>

<main id="main">
