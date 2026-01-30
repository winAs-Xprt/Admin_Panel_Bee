// ============================================
// AUTHENTICATION CHECK
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    const authToken = localStorage.getItem('authToken');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    // If not logged in, redirect to login page
    if (!authToken || isLoggedIn !== 'true') {
        window.location.href = 'login.html';
        return;
    }
    
    // Load user info
    loadUserInfo();
    
    // Load settings
    loadSettings();
    
    // Setup tabs
    setupTabs();
});

// ============================================
// DEFAULT SETTINGS
// ============================================
let appSettings = {
    // General
    themeMode: 'light',
    sidebarCollapsed: false,
    language: 'en',
    dateFormat: 'dd/mm/yyyy',
    timeFormat: '12',
    
    // Notifications
    emailNewOrders: true,
    emailSupportTickets: true,
    emailVendorApprovals: true,
    emailSystemUpdates: false,
    pushEnabled: false,
    pushSound: true,
    
    // Security
    twoFactorAuth: false,
    sessionTimeout: '30',
    loginAlerts: true,
    
    // System
    maintenanceMode: false,
    debugMode: false,
    cacheDuration: '24',
    
    // Advanced
    apiAccess: false
};

// ============================================
// LOAD USER INFO
// ============================================
function loadUserInfo() {
    const adminUser = JSON.parse(localStorage.getItem('adminUser'));
    
    if (adminUser) {
        const userNameElement = document.getElementById('userName');
        if (userNameElement) {
            userNameElement.textContent = adminUser.name;
        }
    }
}

// ============================================
// LOAD SETTINGS
// ============================================
function loadSettings() {
    // Load from localStorage if exists
    const savedSettings = localStorage.getItem('appSettings');
    if (savedSettings) {
        appSettings = JSON.parse(savedSettings);
    }
    
    // Apply settings to UI
    applySettingsToUI();
}

// ============================================
// APPLY SETTINGS TO UI
// ============================================
function applySettingsToUI() {
    // General Settings
    document.getElementById('themeMode').value = appSettings.themeMode;
    document.getElementById('sidebarCollapsed').checked = appSettings.sidebarCollapsed;
    document.getElementById('language').value = appSettings.language;
    document.getElementById('dateFormat').value = appSettings.dateFormat;
    document.getElementById('timeFormat').value = appSettings.timeFormat;
    
    // Notification Settings
    document.getElementById('emailNewOrders').checked = appSettings.emailNewOrders;
    document.getElementById('emailSupportTickets').checked = appSettings.emailSupportTickets;
    document.getElementById('emailVendorApprovals').checked = appSettings.emailVendorApprovals;
    document.getElementById('emailSystemUpdates').checked = appSettings.emailSystemUpdates;
    document.getElementById('pushEnabled').checked = appSettings.pushEnabled;
    document.getElementById('pushSound').checked = appSettings.pushSound;
    
    // Security Settings
    document.getElementById('sessionTimeout').value = appSettings.sessionTimeout;
    document.getElementById('loginAlerts').checked = appSettings.loginAlerts;
    
    // System Settings
    document.getElementById('maintenanceMode').checked = appSettings.maintenanceMode;
    document.getElementById('debugMode').checked = appSettings.debugMode;
    document.getElementById('cacheDuration').value = appSettings.cacheDuration;
    
    // Advanced Settings
    document.getElementById('apiAccess').checked = appSettings.apiAccess;
}

// ============================================
// SETUP TABS
// ============================================
function setupTabs() {
    const tabButtons = document.querySelectorAll('.settings-tab');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.dataset.tab;
            
            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked tab
            button.classList.add('active');
            
            // Hide all panels
            const panels = document.querySelectorAll('.settings-panel');
            panels.forEach(panel => panel.classList.remove('active'));
            
            // Show corresponding panel
            const targetPanel = document.getElementById(tabName + 'Panel');
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

// ============================================
// SAVE SETTINGS
// ============================================
const saveSettingsBtn = document.getElementById('saveSettingsBtn');

if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener('click', saveSettings);
}

function saveSettings() {
    // Get all settings from UI
    appSettings = {
        // General
        themeMode: document.getElementById('themeMode').value,
        sidebarCollapsed: document.getElementById('sidebarCollapsed').checked,
        language: document.getElementById('language').value,
        dateFormat: document.getElementById('dateFormat').value,
        timeFormat: document.getElementById('timeFormat').value,
        
        // Notifications
        emailNewOrders: document.getElementById('emailNewOrders').checked,
        emailSupportTickets: document.getElementById('emailSupportTickets').checked,
        emailVendorApprovals: document.getElementById('emailVendorApprovals').checked,
        emailSystemUpdates: document.getElementById('emailSystemUpdates').checked,
        pushEnabled: document.getElementById('pushEnabled').checked,
        pushSound: document.getElementById('pushSound').checked,
        
        // Security
        twoFactorAuth: appSettings.twoFactorAuth, // Maintained from previous state
        sessionTimeout: document.getElementById('sessionTimeout').value,
        loginAlerts: document.getElementById('loginAlerts').checked,
        
        // System
        maintenanceMode: document.getElementById('maintenanceMode').checked,
        debugMode: document.getElementById('debugMode').checked,
        cacheDuration: document.getElementById('cacheDuration').value,
        
        // Advanced
        apiAccess: document.getElementById('apiAccess').checked
    };
    
    // Save to localStorage
    localStorage.setItem('appSettings', JSON.stringify(appSettings));
    
    // Apply theme if changed
    applyTheme(appSettings.themeMode);
    
    showToast('Settings saved successfully!', 'success');
}

// ============================================
// APPLY THEME
// ============================================
function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        showToast('Dark theme will be available in the next update', 'error');
    } else if (theme === 'auto') {
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (isDark) {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
    } else {
        document.body.classList.remove('dark-theme');
    }
}

// ============================================
// ENABLE 2FA
// ============================================
const enable2FABtn = document.getElementById('enable2FABtn');

if (enable2FABtn) {
    enable2FABtn.addEventListener('click', () => {
        if (appSettings.twoFactorAuth) {
            if (confirm('Do you want to disable Two-Factor Authentication?')) {
                appSettings.twoFactorAuth = false;
                enable2FABtn.textContent = 'Enable 2FA';
                enable2FABtn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                showToast('Two-Factor Authentication disabled', 'success');
                localStorage.setItem('appSettings', JSON.stringify(appSettings));
            }
        } else {
            appSettings.twoFactorAuth = true;
            enable2FABtn.textContent = 'Disable 2FA';
            enable2FABtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            showToast('Two-Factor Authentication enabled! (Demo mode)', 'success');
            localStorage.setItem('appSettings', JSON.stringify(appSettings));
        }
    });
    
    // Set initial button state
    if (appSettings.twoFactorAuth) {
        enable2FABtn.textContent = 'Disable 2FA';
        enable2FABtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    }
}

// ============================================
// CHANGE PASSWORD
// ============================================
const changePasswordBtn = document.getElementById('changePasswordBtn');

if (changePasswordBtn) {
    changePasswordBtn.addEventListener('click', () => {
        window.location.href = 'profile.html';
    });
}

// ============================================
// CLEAR CACHE
// ============================================
const clearCacheBtn = document.getElementById('clearCacheBtn');

if (clearCacheBtn) {
    clearCacheBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all cached data?')) {
            // Simulate cache clearing
            setTimeout(() => {
                showToast('Cache cleared successfully!', 'success');
            }, 500);
        }
    });
}

// ============================================
// BACKUP DATA
// ============================================
const backupDataBtn = document.getElementById('backupDataBtn');

if (backupDataBtn) {
    backupDataBtn.addEventListener('click', () => {
        // Create backup data
        const backupData = {
            settings: appSettings,
            profile: JSON.parse(localStorage.getItem('userProfile') || '{}'),
            timestamp: new Date().toISOString()
        };
        
        // Convert to JSON
        const dataStr = JSON.stringify(backupData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        // Create download link
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `bee-admin-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        showToast('Backup downloaded successfully!', 'success');
    });
}

// ============================================
// EXPORT REPORTS
// ============================================
const exportReportsBtn = document.getElementById('exportReportsBtn');

if (exportReportsBtn) {
    exportReportsBtn.addEventListener('click', () => {
        // Create sample CSV data
        const csvData = [
            ['Date', 'Orders', 'Revenue', 'Customers'],
            ['2026-01-30', '45', '15200', '32'],
            ['2026-01-29', '52', '18900', '38'],
            ['2026-01-28', '48', '16500', '35'],
            ['2026-01-27', '41', '14200', '29']
        ];
        
        // Convert to CSV string
        const csvContent = csvData.map(row => row.join(',')).join('\n');
        const csvBlob = new Blob([csvContent], { type: 'text/csv' });
        
        // Create download link
        const url = URL.createObjectURL(csvBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `bee-admin-report-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        showToast('Report exported successfully!', 'success');
    });
}

// ============================================
// GENERATE API KEY
// ============================================
const generateApiKeyBtn = document.getElementById('generateApiKeyBtn');

if (generateApiKeyBtn) {
    generateApiKeyBtn.addEventListener('click', () => {
        // Generate random API key
        const apiKey = 'bee_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        
        // Copy to clipboard
        navigator.clipboard.writeText(apiKey).then(() => {
            showToast(`API Key generated and copied: ${apiKey}`, 'success');
        }).catch(() => {
            alert(`Your API Key: ${apiKey}`);
        });
    });
}

// ============================================
// MANAGE WEBHOOKS
// ============================================
const manageWebhooksBtn = document.getElementById('manageWebhooksBtn');

if (manageWebhooksBtn) {
    manageWebhooksBtn.addEventListener('click', () => {
        showToast('Webhook management coming soon!', 'error');
    });
}

// ============================================
// RESET SETTINGS
// ============================================
const resetSettingsBtn = document.getElementById('resetSettingsBtn');

if (resetSettingsBtn) {
    resetSettingsBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to reset all settings to default? This action cannot be undone.')) {
            if (confirm('This will reset ALL your preferences. Are you absolutely sure?')) {
                // Reset to default settings
                appSettings = {
                    themeMode: 'light',
                    sidebarCollapsed: false,
                    language: 'en',
                    dateFormat: 'dd/mm/yyyy',
                    timeFormat: '12',
                    emailNewOrders: true,
                    emailSupportTickets: true,
                    emailVendorApprovals: true,
                    emailSystemUpdates: false,
                    pushEnabled: false,
                    pushSound: true,
                    twoFactorAuth: false,
                    sessionTimeout: '30',
                    loginAlerts: true,
                    maintenanceMode: false,
                    debugMode: false,
                    cacheDuration: '24',
                    apiAccess: false
                };
                
                // Save to localStorage
                localStorage.setItem('appSettings', JSON.stringify(appSettings));
                
                // Reload UI
                applySettingsToUI();
                
                showToast('All settings have been reset to default', 'success');
            }
        }
    });
}

// ============================================
// DELETE ACCOUNT
// ============================================
const deleteAccountBtn = document.getElementById('deleteAccountBtn');

if (deleteAccountBtn) {
    deleteAccountBtn.addEventListener('click', () => {
        if (confirm('⚠️ WARNING: This will permanently delete your account and ALL data. This action CANNOT be undone!')) {
            if (confirm('Are you absolutely sure? Type YES in the next prompt to confirm.')) {
                const confirmation = prompt('Type "DELETE" to confirm account deletion:');
                
                if (confirmation === 'DELETE') {
                    // Clear all data
                    localStorage.clear();
                    showToast('Account deleted. Redirecting...', 'success');
                    
                    setTimeout(() => {
                        window.location.href = 'login.html';
                    }, 2000);
                } else {
                    showToast('Account deletion cancelled', 'error');
                }
            }
        }
    });
}

// ============================================
// TOAST NOTIFICATION
// ============================================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const toastIcon = document.getElementById('toastIcon');
    
    if (!toast) return;
    
    toastMessage.textContent = message;
    
    if (type === 'success') {
        toastIcon.textContent = '✓';
        toast.className = 'toast success';
    } else {
        toastIcon.textContent = '⚠️';
        toast.className = 'toast error';
    }
    
    toast.style.display = 'flex';
    
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

// ============================================
// SIDEBAR TOGGLE (Mobile)
// ============================================
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const closeSidebar = document.getElementById('closeSidebar');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.add('active');
    });
}

if (closeSidebar) {
    closeSidebar.addEventListener('click', () => {
        sidebar.classList.remove('active');
    });
}

document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});

// ============================================
// USER PROFILE DROPDOWN
// ============================================
const userProfile = document.getElementById('userProfile');
const userDropdown = document.getElementById('userDropdown');

if (userProfile) {
    userProfile.addEventListener('click', (e) => {
        e.stopPropagation();
        
        if (userDropdown.style.display === 'none' || !userDropdown.style.display) {
            userDropdown.style.display = 'block';
        } else {
            userDropdown.style.display = 'none';
        }
    });
}

document.addEventListener('click', (e) => {
    if (userDropdown && userProfile && !userProfile.contains(e.target)) {
        userDropdown.style.display = 'none';
    }
});

// ============================================
// LOGOUT FUNCTIONALITY
// ============================================
const logoutBtn = document.getElementById('logoutBtn');
const logoutDropdown = document.getElementById('logoutDropdown');

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('authToken');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('adminUser');
        localStorage.removeItem('loginTime');
        window.location.href = 'login.html';
    }
}

if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
}

if (logoutDropdown) {
    logoutDropdown.addEventListener('click', (e) => {
        e.preventDefault();
        handleLogout();
    });
}

// ============================================
// NOTIFICATION CLICK
// ============================================
const notificationIcon = document.getElementById('notificationIcon');

if (notificationIcon) {
    notificationIcon.addEventListener('click', () => {
        alert('You have 5 new notifications!');
    });
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
    // ESC: Close dropdown
    if (e.key === 'Escape') {
        if (userDropdown) {
            userDropdown.style.display = 'none';
        }
    }
    
    // Ctrl/Cmd + S: Save settings
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveSettings();
    }
});

// ============================================
// AUTO-SAVE WARNING
// ============================================
let settingsChanged = false;

// Listen for any setting changes
document.querySelectorAll('input, select').forEach(input => {
    input.addEventListener('change', () => {
        settingsChanged = true;
    });
});

// Warn before leaving if unsaved changes
window.addEventListener('beforeunload', (e) => {
    if (settingsChanged) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// Reset flag after saving
if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener('click', () => {
        settingsChanged = false;
    });
}

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c⚙️ Settings Page Loaded!', 'font-size: 16px; font-weight: bold; color: #667eea;');
console.log('%cKeyboard Shortcuts:', 'font-weight: bold;');
console.log('Ctrl/Cmd + S: Save settings');
console.log('ESC: Close dropdown');
console.log('%cAll settings are stored locally', 'color: #10b981; font-weight: bold;');
