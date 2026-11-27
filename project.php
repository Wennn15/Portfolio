<?php
declare(strict_types=1);
require __DIR__ . '/includes/config.php';
require __DIR__ . '/includes/projects.php';

$slug = (string)($_GET['slug'] ?? '');
$project = find_project($projects, $slug);

if ($project === null) {
    http_response_code(404);
    $pageTitle = 'Not found';
    require __DIR__ . '/includes/header.php';
    echo '<section class="container section"><h1>Project not found</h1><p><a href="index.php#projects">Back to all projects</a></p></section>';
    require __DIR__ . '/includes/footer.php';
    exit;
}

$index = array_search($project, $projects, true);
$next = $projects[($index + 1) % count($projects)];

$pageTitle = $project['title'];
require __DIR__ . '/includes/header.php';
?>

<article class="case">
    <header class="container-narrow case-head">
        <a class="back-link" href="index.php#projects">← Back to all projects</a>
        <p class="eyebrow"><?= e($project['label']) ?></p>
        <h1><?= e($project['title']) ?></h1>
        <p class="lead"><?= e($project['summary']) ?></p>
        <dl class="case-facts">
            <div><dt>Project type</dt><dd>Coursework</dd></div>
            <div><dt>Tools</dt><dd><?= e(implode(', ', $project['stack'])) ?></dd></div>
        </dl>
    </header>

    <div class="container-narrow case-body">
        <section class="split">
            <h2>Project overview</h2>
            <div class="split-body">
                <p>This project was completed as part of my studies at Asia Pacific University of Technology &amp; Innovation.</p>
                <p>The project uses <?= e(implode(', ', $project['stack'])) ?>.</p>
            </div>
        </section>
    </div>

    <footer class="band case-foot">
        <div class="container-narrow case-foot-inner">
            <a class="card-link" href="project.php?slug=<?= e($next['slug']) ?>">Next project: <?= e($next['title']) ?> →</a>
        </div>
    </footer>
</article>

<?php require __DIR__ . '/includes/footer.php'; ?>
