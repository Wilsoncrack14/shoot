// theme.js
document.addEventListener("DOMContentLoaded", () => {
    const themeBtn = document.getElementById("theme-toggle");
    if (!themeBtn) return;
    
    const icon = themeBtn.querySelector("i");
    
    // Check local storage or system preference
    const isDark = localStorage.getItem("shootTheme") === "dark" || 
                  (!("shootTheme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches);
                  
    if (isDark) {
        document.documentElement.classList.add("dark");
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        document.documentElement.classList.remove("dark");
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
    
    // Toggle theme
    themeBtn.addEventListener("click", () => {
        document.documentElement.classList.toggle("dark");
        const isNowDark = document.documentElement.classList.contains("dark");
        
        if (isNowDark) {
            localStorage.setItem("shootTheme", "dark");
            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");
        } else {
            localStorage.setItem("shootTheme", "light");
            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");
        }
    });

    // Theme logic must also update inline styles dynamically if needed, 
    // but Tailwind CSS vars handle most of it.
});

// Immediately invoke to prevent flash of wrong theme
const storedTheme = localStorage.getItem("shootTheme");
if (storedTheme === "dark" || (!storedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    document.documentElement.classList.add("dark");
} else {
    document.documentElement.classList.remove("dark");
}
