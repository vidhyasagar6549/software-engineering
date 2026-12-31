export function setupTheme() {

    let themeBtn = document.getElementById("themeBtn");

    let savedTheme = localStorage.getItem("shelfTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }

    function updateButton() {

        if (document.body.classList.contains("dark")) {
            themeBtn.textContent = "Light Mode";
        } else {
            themeBtn.textContent = "Dark Mode";
        }

    }

    updateButton();

    themeBtn.addEventListener("click", function() {

        let isDark = document.body.classList.toggle("dark");

        if (isDark) {
            localStorage.setItem("shelfTheme", "dark");
        } else {
            localStorage.setItem("shelfTheme", "light");
        }

        updateButton();

    });

}