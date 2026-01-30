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
    loadUserProfile();
    
    // Update last login time
    updateLastLogin();
});

// ============================================
// USER PROFILE DATA
// ============================================
let userProfile = {
    userId: 'ADM001',
    username: 'admin',
    fullName: 'Admin User',
    email: 'admin@beeadmin.com',
    phone: '+91 98765 43210',
    dob: '1990-03-15',
    gender: 'Male',
    address: '123, MG Road, T Nagar, Chennai - 600017',
    role: 'Super Admin',
    status: 'Active',
    memberSince: '2024-01-15',
    avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=667eea&color=fff&size=150'
};

// ============================================
// LOAD USER PROFILE
// ============================================
function loadUserProfile() {
    // Load from localStorage if exists
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
        userProfile = JSON.parse(savedProfile);
    }
    
    // Update header
    const userName = document.getElementById('userName');
    if (userName) {
        userName.textContent = userProfile.fullName;
    }
    
    // Update profile header
    document.getElementById('profileName').textContent = userProfile.fullName;
    document.getElementById('profileRole').textContent = userProfile.role;
    document.getElementById('profileAvatar').src = userProfile.avatar;
    
    // Update personal information
    document.getElementById('fullName').textContent = userProfile.fullName;
    document.getElementById('email').textContent = userProfile.email;
    document.getElementById('phone').textContent = userProfile.phone;
    document.getElementById('dob').textContent = formatDate(userProfile.dob);
    document.getElementById('gender').textContent = userProfile.gender;
    document.getElementById('address').textContent = userProfile.address;
    
    // Update account information
    document.getElementById('userId').textContent = userProfile.userId;
    document.getElementById('username').textContent = userProfile.username;
    document.getElementById('memberSince').textContent = formatDate(userProfile.memberSince);
}

// ============================================
// UPDATE LAST LOGIN
// ============================================
function updateLastLogin() {
    const now = new Date();
    const lastLogin = now.toLocaleString('en-IN', { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
    
    document.getElementById('lastLogin').textContent = lastLogin;
}

// ============================================
// CHANGE AVATAR
// ============================================
const changeAvatarBtn = document.getElementById('changeAvatarBtn');
const avatarUpload = document.getElementById('avatarUpload');
const profileAvatar = document.getElementById('profileAvatar');

if (changeAvatarBtn) {
    changeAvatarBtn.addEventListener('click', () => {
        avatarUpload.click();
    });
}

if (avatarUpload) {
    avatarUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                showToast('Please select a valid image file', 'error');
                return;
            }
            
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                showToast('Image size should be less than 5MB', 'error');
                return;
            }
            
            // Read and display image
            const reader = new FileReader();
            reader.onload = (event) => {
                const imageUrl = event.target.result;
                profileAvatar.src = imageUrl;
                
                // Update in profile data
                userProfile.avatar = imageUrl;
                
                // Save to localStorage
                localStorage.setItem('userProfile', JSON.stringify(userProfile));
                
                // Update user avatar in header
                const headerAvatar = document.querySelector('.user-avatar');
                if (headerAvatar) {
                    headerAvatar.src = imageUrl;
                }
                
                showToast('Profile picture updated successfully!', 'success');
            };
            reader.readAsDataURL(file);
        }
    });
}

// ============================================
// EDIT PROFILE MODAL
// ============================================
const editProfileBtn = document.getElementById('editProfileBtn');
const editProfileModal = document.getElementById('editProfileModal');
const editProfileOverlay = document.getElementById('editProfileOverlay');
const closeEditProfileModal = document.getElementById('closeEditProfileModal');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const editProfileForm = document.getElementById('editProfileForm');

if (editProfileBtn) {
    editProfileBtn.addEventListener('click', openEditProfileModal);
}

function openEditProfileModal() {
    // Populate form with current data
    document.getElementById('editFullName').value = userProfile.fullName;
    document.getElementById('editEmail').value = userProfile.email;
    document.getElementById('editPhone').value = userProfile.phone;
    document.getElementById('editDob').value = userProfile.dob;
    document.getElementById('editGender').value = userProfile.gender;
    document.getElementById('editUsername').value = userProfile.username;
    document.getElementById('editAddress').value = userProfile.address;
    
    editProfileModal.style.display = 'flex';
}

function closeEditProfileModalFunc() {
    editProfileModal.style.display = 'none';
    editProfileForm.reset();
}

if (closeEditProfileModal) {
    closeEditProfileModal.addEventListener('click', closeEditProfileModalFunc);
}

if (editProfileOverlay) {
    editProfileOverlay.addEventListener('click', closeEditProfileModalFunc);
}

if (cancelEditBtn) {
    cancelEditBtn.addEventListener('click', closeEditProfileModalFunc);
}

// Submit Edit Profile Form
if (editProfileForm) {
    editProfileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const fullName = document.getElementById('editFullName').value.trim();
        const email = document.getElementById('editEmail').value.trim();
        const phone = document.getElementById('editPhone').value.trim();
        const dob = document.getElementById('editDob').value;
        const gender = document.getElementById('editGender').value;
        const address = document.getElementById('editAddress').value.trim();
        
        // Validate
        if (!fullName || !email || !phone) {
            showToast('Please fill all required fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Please enter a valid email address', 'error');
            return;
        }
        
        // Update profile data
        userProfile.fullName = fullName;
        userProfile.email = email;
        userProfile.phone = phone;
        userProfile.dob = dob;
        userProfile.gender = gender;
        userProfile.address = address;
        
        // Update avatar URL with new name
        if (!userProfile.avatar.startsWith('data:')) {
            userProfile.avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=667eea&color=fff&size=150`;
        }
        
        // Save to localStorage
        localStorage.setItem('userProfile', JSON.stringify(userProfile));
        
        // Reload profile display
        loadUserProfile();
        
        // Close modal
        closeEditProfileModalFunc();
        
        showToast('Profile updated successfully!', 'success');
    });
}

// ============================================
// CHANGE PASSWORD MODAL
// ============================================
const changePasswordBtn = document.getElementById('changePasswordBtn');
const changePasswordModal = document.getElementById('changePasswordModal');
const changePasswordOverlay = document.getElementById('changePasswordOverlay');
const closeChangePasswordModal = document.getElementById('closeChangePasswordModal');
const cancelPasswordBtn = document.getElementById('cancelPasswordBtn');
const changePasswordForm = document.getElementById('changePasswordForm');

if (changePasswordBtn) {
    changePasswordBtn.addEventListener('click', openChangePasswordModal);
}

function openChangePasswordModal() {
    changePasswordModal.style.display = 'flex';
}

function closeChangePasswordModalFunc() {
    changePasswordModal.style.display = 'none';
    changePasswordForm.reset();
}

if (closeChangePasswordModal) {
    closeChangePasswordModal.addEventListener('click', closeChangePasswordModalFunc);
}

if (changePasswordOverlay) {
    changePasswordOverlay.addEventListener('click', closeChangePasswordModalFunc);
}

if (cancelPasswordBtn) {
    cancelPasswordBtn.addEventListener('click', closeChangePasswordModalFunc);
}

// Submit Change Password Form
if (changePasswordForm) {
    changePasswordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const currentPassword = document.getElementById('currentPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        // Validate
        if (!currentPassword || !newPassword || !confirmPassword) {
            showToast('Please fill all fields', 'error');
            return;
        }
        
        // Check if current password is correct (in real app, verify with backend)
        const savedPassword = localStorage.getItem('adminPassword') || 'admin123';
        if (currentPassword !== savedPassword) {
            showToast('Current password is incorrect', 'error');
            return;
        }
        
        // Check if new passwords match
        if (newPassword !== confirmPassword) {
            showToast('New passwords do not match', 'error');
            return;
        }
        
        // Check password length
        if (newPassword.length < 6) {
            showToast('Password must be at least 6 characters long', 'error');
            return;
        }
        
        // Check if new password is same as current
        if (currentPassword === newPassword) {
            showToast('New password must be different from current password', 'error');
            return;
        }
        
        // Save new password
        localStorage.setItem('adminPassword', newPassword);
        
        // Close modal
        closeChangePasswordModalFunc();
        
        showToast('Password changed successfully!', 'success');
    });
}

// ============================================
// FORMAT DATE
// ============================================
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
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
const userProfile2 = document.getElementById('userProfile');
const userDropdown = document.getElementById('userDropdown');

if (userProfile2) {
    userProfile2.addEventListener('click', (e) => {
        e.stopPropagation();
        
        if (userDropdown.style.display === 'none' || !userDropdown.style.display) {
            userDropdown.style.display = 'block';
        } else {
            userDropdown.style.display = 'none';
        }
    });
}

document.addEventListener('click', (e) => {
    if (userDropdown && userProfile2 && !userProfile2.contains(e.target)) {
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
    // ESC: Close modals
    if (e.key === 'Escape') {
        editProfileModal.style.display = 'none';
        changePasswordModal.style.display = 'none';
        if (userDropdown) {
            userDropdown.style.display = 'none';
        }
    }
    
    // Ctrl/Cmd + E: Edit profile
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        openEditProfileModal();
    }
});

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c👤 Profile Page Loaded!', 'font-size: 16px; font-weight: bold; color: #667eea;');
console.log('%cKeyboard Shortcuts:', 'font-weight: bold;');
console.log('Ctrl/Cmd + E: Edit profile');
console.log('ESC: Close modal');
console.log(`%cWelcome, ${userProfile.fullName}!`, 'color: #10b981; font-weight: bold;');
