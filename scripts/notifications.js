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
    
    // Load notifications
    loadNotifications();
    
    // Setup filters
    setupFilters();
});

// ============================================
// NOTIFICATIONS DATA
// ============================================
let notifications = [
    {
        id: 'NOT001',
        type: 'orders',
        icon: '📦',
        title: 'New Order Placed',
        message: 'Order #ORD001234 has been placed by Priya Sharma for ₹1,250',
        time: '2 minutes ago',
        timestamp: new Date(Date.now() - 2 * 60 * 1000),
        read: false,
        link: 'orders.html',
        priority: 'high'
    },
    {
        id: 'NOT002',
        type: 'support',
        icon: '🎫',
        title: 'New Support Ticket',
        message: 'Ticket #TKT001234 - Order not delivered yet by Priya Sharma',
        time: '15 minutes ago',
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        read: false,
        link: 'support.html',
        priority: 'high'
    },
    {
        id: 'NOT003',
        type: 'vendors',
        icon: '🏪',
        title: 'Vendor Approval Pending',
        message: 'Fresh Fruits Co. has submitted documents for approval',
        time: '1 hour ago',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        read: false,
        link: 'vendors.html',
        priority: 'medium'
    },
    {
        id: 'NOT004',
        type: 'orders',
        icon: '📦',
        title: 'Order Delivered',
        message: 'Order #ORD001230 has been successfully delivered to Amit Patel',
        time: '2 hours ago',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        read: true,
        link: 'orders.html',
        priority: 'low'
    },
    {
        id: 'NOT005',
        type: 'alerts',
        icon: '⚠️',
        title: 'Low Stock Alert',
        message: 'Organic Milk is running low in inventory. Only 15 units left.',
        time: '3 hours ago',
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        read: false,
        link: 'categories.html',
        priority: 'high'
    },
    {
        id: 'NOT006',
        type: 'support',
        icon: '🎫',
        title: 'Ticket Resolved',
        message: 'Ticket #TKT001232 - Received damaged product has been resolved',
        time: '5 hours ago',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        read: true,
        link: 'support.html',
        priority: 'low'
    },
    {
        id: 'NOT007',
        type: 'vendors',
        icon: '🏪',
        title: 'Vendor Approved',
        message: 'Dairy Fresh has been approved and activated successfully',
        time: '6 hours ago',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        read: true,
        link: 'vendors.html',
        priority: 'low'
    },
    {
        id: 'NOT008',
        type: 'system',
        icon: '💻',
        title: 'System Backup Completed',
        message: 'Daily system backup completed successfully at 2:00 AM',
        time: '18 hours ago',
        timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000),
        read: true,
        link: 'settings.html',
        priority: 'low'
    },
    {
        id: 'NOT009',
        type: 'orders',
        icon: '📦',
        title: 'Payment Confirmed',
        message: 'Payment of ₹2,450 received for Order #ORD001228',
        time: '1 day ago',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        read: true,
        link: 'orders.html',
        priority: 'medium'
    },
    {
        id: 'NOT010',
        type: 'alerts',
        icon: '⚠️',
        title: 'Failed Login Attempt',
        message: '3 failed login attempts detected from IP 192.168.1.100',
        time: '1 day ago',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        read: true,
        link: 'settings.html',
        priority: 'high'
    },
    {
        id: 'NOT011',
        type: 'support',
        icon: '🎫',
        title: 'Support Ticket Updated',
        message: 'Customer replied to Ticket #TKT001233 - Payment issue',
        time: '2 days ago',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        read: true,
        link: 'support.html',
        priority: 'medium'
    },
    {
        id: 'NOT012',
        type: 'vendors',
        icon: '🏪',
        title: 'Vendor Suspended',
        message: 'Spice World has been suspended due to quality issues',
        time: '2 days ago',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        read: true,
        link: 'vendors.html',
        priority: 'medium'
    },
    {
        id: 'NOT013',
        type: 'orders',
        icon: '📦',
        title: 'Order Cancelled',
        message: 'Order #ORD001220 cancelled by customer Deepa Menon',
        time: '3 days ago',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        read: true,
        link: 'orders.html',
        priority: 'low'
    },
    {
        id: 'NOT014',
        type: 'system',
        icon: '💻',
        title: 'Database Optimization',
        message: 'Database optimization completed. Performance improved by 15%',
        time: '3 days ago',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        read: true,
        link: 'settings.html',
        priority: 'low'
    },
    {
        id: 'NOT015',
        type: 'alerts',
        icon: '⚠️',
        title: 'Server Maintenance Scheduled',
        message: 'System maintenance scheduled for 2 Feb 2026, 02:00 AM - 04:00 AM',
        time: '4 days ago',
        timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        read: true,
        link: 'settings.html',
        priority: 'medium'
    }
];

// Load from localStorage if exists
const savedNotifications = localStorage.getItem('notifications');
if (savedNotifications) {
    notifications = JSON.parse(savedNotifications);
    // Convert timestamp strings back to Date objects
    notifications.forEach(notif => {
        notif.timestamp = new Date(notif.timestamp);
    });
}

let currentFilter = 'all';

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
// LOAD NOTIFICATIONS
// ============================================
function loadNotifications() {
    const notificationsList = document.getElementById('notificationsList');
    const emptyState = document.getElementById('emptyState');
    
    // Filter notifications
    let filteredNotifications = notifications;
    if (currentFilter !== 'all') {
        filteredNotifications = notifications.filter(n => n.type === currentFilter);
    }
    
    // Update counts
    updateCounts();
    
    // Simulate loading delay
    setTimeout(() => {
        notificationsList.innerHTML = '';
        
        if (filteredNotifications.length === 0) {
            notificationsList.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }
        
        notificationsList.style.display = 'flex';
        emptyState.style.display = 'none';
        
        filteredNotifications.forEach(notification => {
            const notifElement = createNotificationElement(notification);
            notificationsList.appendChild(notifElement);
        });
    }, 300);
}

// ============================================
// CREATE NOTIFICATION ELEMENT
// ============================================
function createNotificationElement(notification) {
    const div = document.createElement('div');
    div.className = `notification-item ${notification.read ? '' : 'unread'}`;
    div.dataset.id = notification.id;
    
    const iconClass = `icon-${notification.type}`;
    
    div.innerHTML = `
        <div class="notification-icon-wrapper ${iconClass}">
            ${notification.icon}
        </div>
        <div class="notification-content">
            <div class="notification-title">${notification.title}</div>
            <div class="notification-message">${notification.message}</div>
            <div class="notification-meta">
                <span class="notification-time">
                    <span>🕐</span>
                    <span>${notification.time}</span>
                </span>
            </div>
            <div class="notification-actions">
                <button class="notification-action-btn mark-read-btn" data-id="${notification.id}">
                    ${notification.read ? 'Mark Unread' : 'Mark Read'}
                </button>
                <button class="notification-action-btn delete-btn" data-id="${notification.id}">
                    Delete
                </button>
            </div>
        </div>
    `;
    
    // Click to view details
    div.addEventListener('click', (e) => {
        if (!e.target.classList.contains('notification-action-btn')) {
            openNotificationModal(notification);
        }
    });
    
    // Mark read button
    const markReadBtn = div.querySelector('.mark-read-btn');
    markReadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleReadStatus(notification.id);
    });
    
    // Delete button
    const deleteBtn = div.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteNotification(notification.id);
    });
    
    return div;
}

// ============================================
// UPDATE COUNTS
// ============================================
function updateCounts() {
    const unreadCount = notifications.filter(n => !n.read).length;
    const totalCount = notifications.length;
    
    document.getElementById('unreadCount').textContent = `${unreadCount} Unread`;
    document.getElementById('totalCount').textContent = `${totalCount} Total`;
    document.getElementById('notificationCount').textContent = unreadCount;
    
    // Hide badge if no unread
    if (unreadCount === 0) {
        document.getElementById('notificationCount').style.display = 'none';
    } else {
        document.getElementById('notificationCount').style.display = 'block';
    }
}

// ============================================
// TOGGLE READ STATUS
// ============================================
function toggleReadStatus(notificationId) {
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
        notification.read = !notification.read;
        saveNotifications();
        loadNotifications();
        showToast(`Notification marked as ${notification.read ? 'read' : 'unread'}`, 'success');
    }
}

// ============================================
// DELETE NOTIFICATION
// ============================================
function deleteNotification(notificationId) {
    if (confirm('Are you sure you want to delete this notification?')) {
        notifications = notifications.filter(n => n.id !== notificationId);
        saveNotifications();
        loadNotifications();
        showToast('Notification deleted', 'success');
    }
}

// ============================================
// SAVE NOTIFICATIONS
// ============================================
function saveNotifications() {
    localStorage.setItem('notifications', JSON.stringify(notifications));
}

// ============================================
// SETUP FILTERS
// ============================================
function setupFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Update filter
            currentFilter = tab.dataset.filter;
            
            // Reload notifications
            loadNotifications();
        });
    });
}

// ============================================
// MARK ALL AS READ
// ============================================
const markAllReadBtn = document.getElementById('markAllReadBtn');

if (markAllReadBtn) {
    markAllReadBtn.addEventListener('click', () => {
        const unreadCount = notifications.filter(n => !n.read).length;
        
        if (unreadCount === 0) {
            showToast('No unread notifications', 'error');
            return;
        }
        
        if (confirm(`Mark all ${unreadCount} notifications as read?`)) {
            notifications.forEach(n => n.read = true);
            saveNotifications();
            loadNotifications();
            showToast('All notifications marked as read', 'success');
        }
    });
}

// ============================================
// CLEAR ALL NOTIFICATIONS
// ============================================
const clearAllBtn = document.getElementById('clearAllBtn');

if (clearAllBtn) {
    clearAllBtn.addEventListener('click', () => {
        if (notifications.length === 0) {
            showToast('No notifications to clear', 'error');
            return;
        }
        
        if (confirm(`Are you sure you want to delete all ${notifications.length} notifications? This action cannot be undone.`)) {
            notifications = [];
            saveNotifications();
            loadNotifications();
            showToast('All notifications cleared', 'success');
        }
    });
}

// ============================================
// NOTIFICATION MODAL
// ============================================
const notificationModal = document.getElementById('notificationModal');
const notificationOverlay = document.getElementById('notificationOverlay');
const closeNotificationModal = document.getElementById('closeNotificationModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const markReadBtn = document.getElementById('markReadBtn');
const viewDetailsBtn = document.getElementById('viewDetailsBtn');

let currentNotification = null;

function openNotificationModal(notification) {
    currentNotification = notification;
    
    modalTitle.textContent = notification.title;
    
    modalBody.innerHTML = `
        <div style="margin-bottom: 20px;">
            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 15px;">
                <div class="notification-icon-wrapper icon-${notification.type}" style="width: 60px; height: 60px; font-size: 30px;">
                    ${notification.icon}
                </div>
                <div>
                    <h3 style="margin-bottom: 5px; color: #333;">${notification.title}</h3>
                    <span style="font-size: 13px; color: #888;">🕐 ${notification.time}</span>
                </div>
            </div>
        </div>
        
        <div style="padding: 15px; background: #f9fafb; border-radius: 10px; margin-bottom: 20px;">
            <p style="font-size: 15px; color: #555; line-height: 1.6; margin: 0;">${notification.message}</p>
        </div>
        
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <span style="padding: 5px 12px; background: #dbeafe; color: #3b82f6; border-radius: 15px; font-size: 12px; font-weight: 600;">
                ${notification.type.toUpperCase()}
            </span>
            <span style="padding: 5px 12px; background: ${notification.priority === 'high' ? '#fee2e2' : notification.priority === 'medium' ? '#fef3c7' : '#d1fae5'}; color: ${notification.priority === 'high' ? '#ef4444' : notification.priority === 'medium' ? '#f59e0b' : '#10b981'}; border-radius: 15px; font-size: 12px; font-weight: 600;">
                ${notification.priority.toUpperCase()} PRIORITY
            </span>
            <span style="padding: 5px 12px; background: ${notification.read ? '#e5e7eb' : '#dbeafe'}; color: ${notification.read ? '#6b7280' : '#3b82f6'}; border-radius: 15px; font-size: 12px; font-weight: 600;">
                ${notification.read ? 'READ' : 'UNREAD'}
            </span>
        </div>
    `;
    
    // Update button text
    markReadBtn.textContent = notification.read ? 'Mark as Unread' : 'Mark as Read';
    
    notificationModal.style.display = 'flex';
    
    // Mark as read when opened
    if (!notification.read) {
        notification.read = true;
        saveNotifications();
        updateCounts();
    }
}

if (closeNotificationModal) {
    closeNotificationModal.addEventListener('click', closeNotificationModalFunc);
}

if (notificationOverlay) {
    notificationOverlay.addEventListener('click', closeNotificationModalFunc);
}

function closeNotificationModalFunc() {
    notificationModal.style.display = 'none';
    loadNotifications();
}

if (markReadBtn) {
    markReadBtn.addEventListener('click', () => {
        if (currentNotification) {
            toggleReadStatus(currentNotification.id);
            closeNotificationModalFunc();
        }
    });
}

if (viewDetailsBtn) {
    viewDetailsBtn.addEventListener('click', () => {
        if (currentNotification && currentNotification.link) {
            window.location.href = currentNotification.link;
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
// NOTIFICATION ICON CLICK
// ============================================
const notificationIcon = document.getElementById('notificationIcon');

if (notificationIcon) {
    notificationIcon.addEventListener('click', () => {
        // Already on notifications page
        window.location.reload();
    });
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
    // ESC: Close modal
    if (e.key === 'Escape') {
        notificationModal.style.display = 'none';
        if (userDropdown) {
            userDropdown.style.display = 'none';
        }
    }
    
    // Ctrl/Cmd + R: Mark all as read
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        markAllReadBtn.click();
    }
});

// ============================================
// AUTO REFRESH NOTIFICATIONS
// ============================================
// Refresh notification times every minute
setInterval(() => {
    notifications.forEach(notification => {
        const now = new Date();
        const diff = now - notification.timestamp;
        
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);
        
        if (days > 0) {
            notification.time = `${days} day${days > 1 ? 's' : ''} ago`;
        } else if (hours > 0) {
            notification.time = `${hours} hour${hours > 1 ? 's' : ''} ago`;
        } else if (minutes > 0) {
            notification.time = `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
        } else {
            notification.time = 'Just now';
        }
    });
    
    saveNotifications();
    loadNotifications();
}, 60000); // Every 1 minute

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c🔔 Notifications Page Loaded!', 'font-size: 16px; font-weight: bold; color: #667eea;');
console.log('%cKeyboard Shortcuts:', 'font-weight: bold;');
console.log('Ctrl/Cmd + R: Mark all as read');
console.log('ESC: Close modal');
console.log(`%cTotal Notifications: ${notifications.length}`, 'color: #10b981; font-weight: bold;');
console.log(`%cUnread: ${notifications.filter(n => !n.read).length}`, 'color: #3b82f6; font-weight: bold;');
