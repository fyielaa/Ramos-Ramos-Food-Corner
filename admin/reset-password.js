
const client = window.supabaseClient;

const form = document.getElementById("resetPasswordForm");
const message = document.getElementById("message");

function showMessage(text, isError = false) {
    message.textContent = text;
    message.style.color = isError ? "red" : "green";
}

async function checkRecoverySession() {
    if (!client) {
        showMessage("Supabase connection is not configured.", true);
        return;
    }

    const { data, error } = await client.auth.getSession();

    if (error || !data.session) {
        showMessage(
            "Invalid or expired reset link. Please request a new password reset email.",
            true
        );
        form.querySelector("button").disabled = true;
        return;
    }

    showMessage("Enter your new password.");
}

checkRecoverySession();

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (newPassword.length < 8) {
        showMessage("Password must be at least 8 characters.", true);
        return;
    }

    if (newPassword !== confirmPassword) {
        showMessage("Passwords do not match.", true);
        return;
    }

    const { error } = await client.auth.updateUser({
        password: newPassword
    });

    if (error) {
        showMessage(error.message, true);
        return;
    }

    showMessage("Password updated successfully! You can now log in.");

    form.reset();

    setTimeout(() => {
        window.location.href = "login.html";
    }, 2000);
});
