const tips = [
    'Always verify email senders and avoid clicking suspicious links.',
    'Use a password manager to create and store strong, unique passwords.',
    'Enable multi-factor authentication on accounts that support it.',
    'Keep your software, browser, and operating system up to date.',
    'Avoid public Wi-Fi for sensitive activities unless you use a trusted VPN.',
    'Back up important files regularly to a secure location.',
];

const tipElement = document.getElementById('cyber-tip');
const tipButton = document.getElementById('new-tip-btn');
const themeToggle = document.getElementById('dark-mode-toggle');
const darkModeClass = 'dark-mode';
const storageKey = 'cybershield-theme';

function showRandomTip() {
    const index = Math.floor(Math.random() * tips.length);
    if (tipElement) {
        tipElement.textContent = tips[index];
    }
}

function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add(darkModeClass);
        if (themeToggle) themeToggle.textContent = 'Light Mode';
    } else {
        document.body.classList.remove(darkModeClass);
        if (themeToggle) themeToggle.textContent = 'Dark Mode';
    }
}

function toggleTheme() {
    const current = document.body.classList.contains(darkModeClass) ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(storageKey, next);
}

function initTheme() {
    const savedTheme = localStorage.getItem(storageKey);
    const defaultTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(defaultTheme);
}

if (tipButton) {
    tipButton.addEventListener('click', showRandomTip);
}

if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

showRandomTip();
initTheme();
