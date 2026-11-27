<?php
declare(strict_types=1);
require __DIR__ . '/includes/config.php';
require __DIR__ . '/includes/projects.php';

// Flash message from contact.php (non-JS fallback)
$flash = $_SESSION['flash'] ?? null;
unset($_SESSION['flash']);

require __DIR__ . '/includes/header.php';
?>

<!-- HERO -->
<section class="hero container" id="top">
    <div class="hero-text">
        <p class="eyebrow"><?= e($site['eyebrow']) ?></p>
        <h1>Hi, I'm <?= e($site['name']) ?>. <?= e($site['tagline']) ?></h1>
        <p class="lead"><?= e($site['intro']) ?></p>
        <div class="btn-row">
            <a class="btn btn-primary" href="#projects">See my projects</a>
            <a class="btn btn-outline" href="mailto:<?= e($site['email']) ?>">Get in touch</a>
        </div>
    </div>
    <div class="hero-photo reveal">
        <?= media($site['photo'], 'Portrait of ' . $site['name'], 'portrait') ?>
    </div>
</section>

<!-- ABOUT -->
<section class="band" id="about">
    <div class="container split">
        <h2>About me</h2>
        <div class="split-body">
            <?php foreach ($about as $para): ?>
                <p><?= e($para) ?></p>
            <?php endforeach; ?>
            <dl class="facts">
                <div><dt>Based in</dt><dd><?= e($site['location']) ?></dd></div>
                <div><dt>Studying</dt><dd><?= e($site['studying']) ?></dd></div>
                <div><dt>Open to</dt><dd><?= e($site['open_to']) ?></dd></div>
            </dl>
        </div>
    </div>
</section>

<!-- PROJECTS -->
<section class="container section" id="projects">
    <div class="section-head">
        <h2>Coursework projects</h2>
        <p>A selection of projects completed during my software engineering and FinTech studies.</p>
    </div>

    <div class="card-grid">
        <?php foreach ($projects as $p): ?>
            <a class="card reveal" href="project.php?slug=<?= e($p['slug']) ?>">
                <div class="card-body">
                    <span class="card-label"><?= e($p['label']) ?></span>
                    <h3><?= e($p['title']) ?></h3>
                    <p><?= e($p['summary']) ?></p>
                    <p class="meta"><strong>Tools:</strong> <?= e(implode(', ', $p['stack'])) ?></p>
                    <span class="card-link">View project →</span>
                </div>
            </a>
        <?php endforeach; ?>
    </div>
</section>

<!-- SKILLS -->
<section class="band" id="skills">
    <div class="container section-tight">
        <h2>Skills &amp; tools</h2>
        <div class="skill-groups">
            <?php foreach ($skills as $group => $items): ?>
                <div class="skill-group">
                    <h3><?= e($group) ?></h3>
                    <ul class="chips">
                        <?php foreach ($items as $item): ?>
                            <li><?= e($item) ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- JOURNEY -->
<section class="container section split" id="journey">
    <h2>Education &amp; experience</h2>
    <ol class="timeline split-body">
        <?php foreach ($journey as $row): ?>
            <li class="reveal">
                <span class="when"><?= e($row['when']) ?></span>
                <div>
                    <h3><?= e($row['title']) ?></h3>
                    <p><?= e($row['detail']) ?></p>
                </div>
            </li>
        <?php endforeach; ?>
    </ol>
</section>

<!-- CONTACT -->
<section class="contact" id="contact">
    <div class="container contact-inner">
        <div>
            <h2>Let's connect.</h2>
            <p>I am available for internship opportunities from January to April 2027.</p>
            <div class="btn-row">
                <a class="btn btn-light" href="mailto:<?= e($site['email']) ?>"><?= e($site['email']) ?></a>
                <a class="btn btn-ghost" href="tel:<?= e(str_replace([' ', '-'], '', $site['phone'])) ?>"><?= e($site['phone']) ?></a>
                <a class="btn btn-ghost" href="<?= e($site['linkedin']) ?>" target="_blank" rel="noopener">LinkedIn</a>
            </div>
        </div>

        <form class="contact-form" action="contact.php" method="post" novalidate>
            <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
            <!-- Honeypot: bots fill this, humans never see it -->
            <div class="hp" aria-hidden="true">
                <label for="website">Website</label>
                <input type="text" id="website" name="website" tabindex="-1" autocomplete="off">
            </div>

            <div class="field">
                <label for="name">Name</label>
                <input type="text" id="name" name="name" required maxlength="100" autocomplete="name">
                <span class="error" aria-live="polite"></span>
            </div>
            <div class="field">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" required maxlength="150" autocomplete="email">
                <span class="error" aria-live="polite"></span>
            </div>
            <div class="field">
                <label for="message">Message</label>
                <textarea id="message" name="message" rows="5" required maxlength="2000"></textarea>
                <span class="error" aria-live="polite"></span>
            </div>
            <button class="btn btn-light" type="submit">Send message</button>
            <p class="form-status <?= $flash ? e($flash['type']) : '' ?>" role="status"><?= $flash ? e($flash['text']) : '' ?></p>
        </form>
    </div>
</section>

<?php require __DIR__ . '/includes/footer.php'; ?>
