
document.addEventListener("DOMContentLoaded", function () {
    const profileBtn = document.getElementById("profileBtn");
    const profilePanel = document.getElementById("profilePanel");
    const profileView = document.getElementById("profileView");
    const profileEdit = document.getElementById("profileEdit");
    const editProfileBtn = document.getElementById("editProfileBtn");
    const cancelEditBtn = document.getElementById("cancelEditBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    // Clear old mobile error when user changes the number
    const editMobile = document.getElementById("editMobile");

    if (editMobile) {
        editMobile.addEventListener("input", function () {
            editMobile.classList.remove("input-error");

            const mobileError = document.querySelector(".mobile-error-message");

            if (mobileError) {
                mobileError.remove();
            }
        });
    }

    function showProfileDetails() {
        profileView.hidden = false;
        profileEdit.hidden = true;
    }

    function showProfileForm() {
        profileView.hidden = true;
        profileEdit.hidden = false;
    }

    // Profile icon: open / close panel
    if (profileBtn && profilePanel) {
        profileBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            profilePanel.classList.toggle("show");
        });
    }

    // Open edit form
   if (editProfileBtn) {
    editProfileBtn.addEventListener("click", function () {
        const mobileError = document.querySelector(".mobile-error-message");
        const profileError = document.querySelector(".profile-error");
        const editMobile = document.getElementById("editMobile");

        if (mobileError) {
            mobileError.remove();
        }

        if (profileError) {
            profileError.remove();
        }

        if (editMobile) {
            editMobile.classList.remove("input-error");
        }

        showProfileForm();
        });
        }

    // Cancel editing
    if (cancelEditBtn) {
        cancelEditBtn.addEventListener("click", function () {
            showProfileDetails();
        });
    }

    // Keep edit form open if server returns a validation error
    // Keep edit form open only when a server validation error exists
    const hasProfileError = document.querySelector(".profile-error");
    const hasMobileError = document.querySelector(".mobile-error-message");

    if (hasProfileError || hasMobileError) {
        showProfileForm();
        profilePanel.classList.add("show");
    }

    // Close panel when clicking outside it
    document.addEventListener("click", function (event) {
        if (
            profilePanel &&
            profileBtn &&
            !profilePanel.contains(event.target) &&
            !profileBtn.contains(event.target)
        ) {
            profilePanel.classList.remove("show");
        }
    });

    // Logout (existing behavior)
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            if (confirm("Are you sure you want to logout?")) {
                window.location.href = "/";
            }
        });
    }

    // Feature buttons
    document.querySelectorAll(".feature-card button").forEach(function (button) {
        button.addEventListener("click", function () {
            alert("This feature will be available soon.");
        });
    });
});
