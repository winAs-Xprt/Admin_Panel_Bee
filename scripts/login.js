// ============================================
// DUMMY DATA - Admin Credentials
// ============================================
const adminCredentials = {
    email: 'admin@bee.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'super_admin'
};

// ============================================
// DOM ELEMENTS
// ============================================
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberMeCheckbox = document.getElementById('rememberMe');
const togglePasswordBtn = document.getElementById('togglePassword');
const loginBtn = document.getElementById('loginBtn');
const btnText = document.getElementById('btnText');
const btnLoader = document.getElementById('btnLoader');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');

// ============================================
// CHECK IF ALREADY LOGGED IN
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    const authToken = localStorage.getItem('authToken');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (authToken && isLoggedIn === 'true') {
        // Already logged in, redirect to dashboard
        window.location.href = 'dashboard.html';
    }
    
    // Check if remember me was enabled
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        emailInput.value = rememberedEmail;
        rememberMeCheckbox.checked = true;
    }
});

// ============================================
// TOGGLE PASSWORD VISIBILITY
// ============================================
togglePasswordBtn.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type');
    
    if (type === 'password') {
        passwordInput.setAttribute('type', 'text');
        togglePasswordBtn.textContent = '🙈'; // Hide icon
    } else {
        passwordInput.setAttribute('type', 'password');
        togglePasswordBtn.textContent = '👁️'; // Show icon
    }
});

// ============================================
// HIDE ERROR MESSAGE ON INPUT
// ============================================
emailInput.addEventListener('input', hideError);
passwordInput.addEventListener('input', hideError);

function hideError() {
    errorMessage.style.display = 'none';
}

// ============================================
// FORM VALIDATION
// ============================================
function validateForm(email, password) {
    // Check if fields are empty
    if (!email.trim()) {
        showError('Please enter your email address');
        return false;
    }
    
    if (!password.trim()) {
        showError('Please enter your password');
        return false;
    }
    
    // Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('Please enter a valid email address');
        return false;
    }
    
    // Check password length
    if (password.length < 6) {
        showError('Password must be at least 6 characters');
        return false;
    }
    
    return true;
}

// ============================================
// SHOW ERROR MESSAGE
// ============================================
function showError(message) {
    errorText.textContent = message;
    errorMessage.style.display = 'flex';
}

// ============================================
// LOGIN AUTHENTICATION
// ============================================
function authenticateUser(email, password) {
    // Simulate API call delay
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Check credentials against dummy data
            if (email === adminCredentials.email && password === adminCredentials.password) {
                resolve({
                    success: true,
                    token: 'dummy-auth-token-' + Date.now(),
                    user: {
                        name: adminCredentials.name,
                        email: adminCredentials.email,
                        role: adminCredentials.role
                    }
                });
            } else {
                reject({
                    success: false,
                    message: 'Invalid email or password'
                });
            }
        }, 1500); // 1.5 second delay to simulate network request
    });
}

// ============================================
// HANDLE FORM SUBMISSION
// ============================================
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form values
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const rememberMe = rememberMeCheckbox.checked;
    
    // Validate form
    if (!validateForm(email, password)) {
        return;
    }
    
    // Show loading state
    setLoadingState(true);
    
    try {
        // Authenticate user
        const response = await authenticateUser(email, password);
        
        // Store auth data in localStorage
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('adminUser', JSON.stringify(response.user));
        localStorage.setItem('loginTime', new Date().toISOString());
        
        // Handle remember me
        if (rememberMe) {
            localStorage.setItem('rememberedEmail', email);
        } else {
            localStorage.removeItem('rememberedEmail');
        }
        
        // Show success message (optional)
        console.log('Login successful!');
        
        // Redirect to dashboard after short delay
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 500);
        
    } catch (error) {
        // Show error message
        showError(error.message);
        setLoadingState(false);
    }
});

// ============================================
// SET LOADING STATE
// ============================================
function setLoadingState(isLoading) {
    if (isLoading) {
        loginBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-block';
    } else {
        loginBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

// ============================================
// FORGOT PASSWORD (Demo)
// ============================================
const forgotPasswordLink = document.querySelector('.forgot-password');
forgotPasswordLink.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Forgot Password feature is not implemented in this demo.\n\nUse these credentials:\nEmail: admin@bee.com\nPassword: admin123');
});

// ============================================
// AUTO-FILL DEMO CREDENTIALS (Optional)
// ============================================
// Double click on demo credentials to auto-fill
const demoCredentials = document.querySelector('.demo-credentials');
if (demoCredentials) {
    demoCredentials.addEventListener('dblclick', () => {
        emailInput.value = adminCredentials.email;
        passwordInput.value = adminCredentials.password;
        
        // Show feedback
        demoCredentials.style.background = '#d4edda';
        demoCredentials.style.borderColor = '#28a745';
        
        setTimeout(() => {
            demoCredentials.style.background = '#f0f4ff';
            demoCredentials.style.borderColor = '#667eea';
        }, 1000);
    });
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
    // Alt + D: Auto-fill demo credentials
    if (e.altKey && e.key === 'd') {
        e.preventDefault();
        emailInput.value = adminCredentials.email;
        passwordInput.value = adminCredentials.password;
        emailInput.focus();
    }
});

// ============================================
// SESSION TIMEOUT CHECK (Optional)
// ============================================
function checkSessionTimeout() {
    const loginTime = localStorage.getItem('loginTime');
    
    if (loginTime) {
        const currentTime = new Date();
        const loginDate = new Date(loginTime);
        const timeDiff = currentTime - loginDate;
        
        // Session timeout: 24 hours (in milliseconds)
        const sessionTimeout = 24 * 60 * 60 * 1000;
        
        if (timeDiff > sessionTimeout) {
            // Session expired, clear localStorage
            localStorage.clear();
            console.log('Session expired. Please login again.');
        }
    }
}

// Check session on page load
checkSessionTimeout();

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log('%c🐝 BEE Admin Panel', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cDemo Credentials:', 'font-size: 14px; font-weight: bold;');
console.log('Email: admin@bee.com');
console.log('Password: admin123');
console.log('%cTip: Press Alt+D to auto-fill credentials', 'color: #666; font-style: italic;');
