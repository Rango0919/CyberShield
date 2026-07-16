// Authentication System for CyberShield Admin
// Note: This is a client-side implementation for demonstration purposes.
// In production, authentication should be handled by a secure backend server.

class AuthSystem {
    constructor() {
        this.STORAGE_KEY = 'cybershield_auth';
        this.SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes
        this.currentUser = null;
        
        // Default admin credentials (CHANGE THESE IN PRODUCTION)
        this.adminCredentials = {
            username: 'admin',
            password: 'cybershield2026'
        };
        
        this.init();
    }

    init() {
        // Check if we're on the login page
        if (this.isLoginPage()) {
            this.setupLoginForm();
        }
        
        // Check if we're on the dashboard page
        if (this.isDashboardPage()) {
            this.checkAuth();
            this.setupDashboard();
        }
        
        // Clear expired sessions
        this.clearExpiredSessions();
    }

    isLoginPage() {
        return window.location.pathname.includes('admin/login.html');
    }

    isDashboardPage() {
        return window.location.pathname.includes('admin/dashboard.html');
    }

    setupLoginForm() {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }
    }

    handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('errorMessage');

        // Validate credentials
        if (this.validateCredentials(username, password)) {
            // Create session
            const session = {
                username: username,
                loginTime: Date.now(),
                expiresAt: Date.now() + this.SESSION_TIMEOUT
            };
            
            // Store session
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(session));
            
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        } else {
            // Show error
            errorMessage.style.display = 'block';
            
            // Clear password field
            document.getElementById('password').value = '';
            
            // Add shake animation
            const container = document.querySelector('.login-container');
            container.style.animation = 'shake 0.5s';
            setTimeout(() => {
                container.style.animation = '';
            }, 500);
        }
    }

    validateCredentials(username, password) {
        return username === this.adminCredentials.username && 
               password === this.adminCredentials.password;
    }

    checkAuth() {
        const session = this.getSession();
        
        if (!session) {
            // No session found, redirect to login
            window.location.href = 'login.html';
            return false;
        }
        
        if (this.isSessionExpired(session)) {
            // Session expired, redirect to login
            this.logout();
            return false;
        }
        
        // Session is valid
        this.currentUser = session.username;
        this.updateSessionExpiry();
        return true;
    }

    getSession() {
        const sessionData = localStorage.getItem(this.STORAGE_KEY);
        if (!sessionData) return null;
        
        try {
            return JSON.parse(sessionData);
        } catch (e) {
            return null;
        }
    }

    isSessionExpired(session) {
        return Date.now() > session.expiresAt;
    }

    updateSessionExpiry() {
        const session = this.getSession();
        if (session) {
            session.expiresAt = Date.now() + this.SESSION_TIMEOUT;
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(session));
        }
    }

    clearExpiredSessions() {
        const session = this.getSession();
        if (session && this.isSessionExpired(session)) {
            localStorage.removeItem(this.STORAGE_KEY);
        }
    }

    logout() {
        localStorage.removeItem(this.STORAGE_KEY);
        this.currentUser = null;
        window.location.href = 'login.html';
    }

    setupDashboard() {
        // Update username display
        const usernameDisplay = document.getElementById('adminUsername');
        if (usernameDisplay && this.currentUser) {
            usernameDisplay.textContent = this.currentUser;
        }
        
        // Setup logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }
        
        // Setup add article form
        this.setupArticleManagement();
        
        // Update article count
        this.updateArticleCount();
    }

    setupArticleManagement() {
        const addArticleBtn = document.getElementById('addArticleBtn');
        const addArticleForm = document.getElementById('addArticleForm');
        const cancelArticleBtn = document.getElementById('cancelArticleBtn');
        const saveArticleBtn = document.getElementById('saveArticleBtn');
        
        if (addArticleBtn && addArticleForm) {
            addArticleBtn.addEventListener('click', () => {
                addArticleForm.classList.toggle('active');
            });
        }
        
        if (cancelArticleBtn && addArticleForm) {
            cancelArticleBtn.addEventListener('click', () => {
                addArticleForm.classList.remove('active');
                this.clearArticleForm();
            });
        }
        
        if (saveArticleBtn) {
            saveArticleBtn.addEventListener('click', () => {
                this.saveArticle();
            });
        }
    }

    clearArticleForm() {
        document.getElementById('articleTitle').value = '';
        document.getElementById('articleContent').value = '';
    }

    saveArticle() {
        const title = document.getElementById('articleTitle').value;
        const content = document.getElementById('articleContent').value;
        
        if (!title || !content) {
            alert('Please fill in both title and content');
            return;
        }
        
        // In a real application, this would send data to a backend server
        // For now, we'll just show a success message
        alert('Article saved successfully! (Note: This is a demo - in production, articles would be saved to a database)');
        
        // Clear form and hide it
        this.clearArticleForm();
        document.getElementById('addArticleForm').classList.remove('active');
        
        // Update article count
        this.updateArticleCount();
    }

    updateArticleCount() {
        const totalArticlesEl = document.getElementById('totalArticles');
        if (totalArticlesEl) {
            const currentCount = parseInt(totalArticlesEl.textContent);
            totalArticlesEl.textContent = currentCount + 1;
        }
    }
}

// Add shake animation to the page
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Initialize the auth system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.authSystem = new AuthSystem();
});

// Export for use in other files if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthSystem;
}
