<?php /** @var array $site */ ?>
</main>

<footer class="site-footer">
    <div class="container footer-inner">
        <p>© <?= date('Y') ?> <?= e($site['name']) ?></p>
        <div class="footer-links">
            <a href="mailto:<?= e($site['email']) ?>">Email</a>
            <a href="<?= e($site['linkedin']) ?>" target="_blank" rel="noopener">LinkedIn</a>
        </div>
    </div>
</footer>
</body>
</html>
