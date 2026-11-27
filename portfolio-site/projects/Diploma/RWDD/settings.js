document.addEventListener('DOMContentLoaded', function () {
    const settingsButton = document.getElementById('settingsButton');
    const settingsDropdown = document.getElementById('settingsDropdown');

    if (!settingsButton || !settingsDropdown) {
        return;
    }

    function closeSettings() {
        settingsDropdown.classList.remove('show');
        settingsButton.setAttribute('aria-expanded', 'false');
    }

    settingsButton.addEventListener('click', function (event) {
        event.stopPropagation();
        const isOpen = settingsDropdown.classList.toggle('show');
        settingsButton.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', function (event) {
        if (!settingsDropdown.contains(event.target) && !settingsButton.contains(event.target)) {
            closeSettings();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeSettings();
        }
    });
});
