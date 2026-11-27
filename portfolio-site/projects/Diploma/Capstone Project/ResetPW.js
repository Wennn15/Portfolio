document.addEventListener('DOMContentLoaded', function() {
    const togglePasswordVisibility = (passwordInput, toggleButton) => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        toggleButton.classList.toggle('fa-eye');
        toggleButton.classList.toggle('fa-eye-slash');
    };

    // New password
    const toggleNewPassword = document.getElementById('toggleNewPassword');
    const newPasswordInput = document.getElementById('newPassword');
    toggleNewPassword.addEventListener('click', () => togglePasswordVisibility(newPasswordInput, toggleNewPassword));

    // Confirm password 
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    toggleConfirmPassword.addEventListener('click', () => togglePasswordVisibility(confirmPasswordInput, toggleConfirmPassword));

    // Keyword validation (need modify again)
    const keyPasswordInput = document.getElementById('keyPassword');
    const resetUsernameInput = document.getElementById('resetUsername');
    const resetUsernameError = document.getElementById('resetUsernameError');
    const resetUsernameGroup = resetUsernameInput.closest('.input-group');
    const keyPasswordError = document.getElementById('keyPasswordError');
    const passwordMatchError = document.getElementById('passwordMatchError');
    // Simulated database
    const validUsers = [{ username: 'user1', keyword: '123456' }, { username: 'user2', keyword: 'abcdef' }];
    let validKeyword = false;

    resetUsernameInput.addEventListener('input', function() {
        const user = validUsers.find(u => u.username === this.value);
        if (!user) {
            resetUsernameGroup.classList.add('error');
            resetUsernameError.style.display = 'block';
            keyPasswordInput.disabled = true;
        } else {
            resetUsernameGroup.classList.remove('error');
            resetUsernameError.style.display = 'none';
            keyPasswordInput.disabled = false;
        }
        // Reset keyword and password fields
        keyPasswordInput.value = '';
        keyPasswordError.style.display = 'none';
        passwordMatchError.style.display = 'none';
    });

    keyPasswordInput.addEventListener('input', function() {
        const user = validUsers.find(u => u.username === resetUsernameInput.value);
        if (!user || this.value !== user.keyword) {
            keyPasswordError.style.display = 'block';
            validKeyword = false;
        } else {
            keyPasswordError.style.display = 'none';
            validKeyword = true;
        }
        // Enable/disable the rest of the form based on keyword validation
        const newPasswordInput = document.getElementById('newPassword');
        const confirmPasswordInput = document.getElementById('confirmPassword');
        const resetButton = document.getElementById('resetPasswordForm').querySelector('button[type="submit"]');
        newPasswordInput.disabled = !validKeyword;
        confirmPasswordInput.disabled = !validKeyword;
        resetButton.disabled = !validKeyword;
        if (!validKeyword) {
            newPasswordInput.value = '';
            confirmPasswordInput.value = '';
        }
        passwordMatchError.style.display = 'none';
    });

    // Reset password form validation
    const resetPasswordForm = document.getElementById('resetPasswordForm');
    resetPasswordForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (newPasswordInput.value !== confirmPasswordInput.value) {
            passwordMatchError.style.display = 'block';
            return;
        } else {
            passwordMatchError.style.display = 'none';
        }
        // **Add password reset logic here
    });

    // Back to login link
    const backToLoginLink = document.getElementById('backToLoginLink');
    backToLoginLink.addEventListener('click', function(e) {
        // Just a link, no JS needed unless you want to prevent default
    });
}); 