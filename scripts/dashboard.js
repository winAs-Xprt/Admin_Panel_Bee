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
    
    // Load dashboard data
    loadDashboardMetrics();
    loadRecentOrders();
});

// ============================================
// DUMMY DATA - Dashboard Metrics
// ============================================
const dashboardMetrics = {
    totalOrders: 1234,
    totalRevenue: 1245000,
    totalCustomers: 856,
    totalVendors: 42
};

// ============================================
// DUMMY DATA - Recent Orders
// ============================================
const recentOrders = [
    {
        id: 'ORD001234',
        customer: 'Priya Sharma',
        vendor: 'Fresh Fruits Co.',
        amount: 450,
        status: 'delivered',
        date: '2026-01-29',
        items: ['Apple - 2kg', 'Orange - 1kg'],
        phone: '+91 98765 43210',
        address: '123, MG Road, Chennai'
    },
    {
        id: 'ORD001233',
        customer: 'Amit Patel',
        vendor: 'Green Groceries',
        amount: 680,
        status: 'shipped',
        date: '2026-01-29',
        items: ['Tomato - 3kg', 'Potato - 5kg'],
        phone: '+91 98765 43211',
        address: '456, Anna Nagar, Chennai'
    },
    {
        id: 'ORD001232',
        customer: 'Neha Singh',
        vendor: 'Dairy Delights',
        amount: 320,
        status: 'processing',
        date: '2026-01-28',
        items: ['Milk - 2L', 'Curd - 500g'],
        phone: '+91 98765 43212',
        address: '789, T Nagar, Chennai'
    },
    {
        id: 'ORD001231',
        customer: 'Rajesh Kumar',
        vendor: 'Spice World',
        amount: 890,
        status: 'pending',
        date: '2026-01-28',
        items: ['Turmeric - 500g', 'Chilli Powder - 1kg'],
        phone: '+91 98765 43213',
        address: '321, Velachery, Chennai'
    },
    {
        id: 'ORD001230',
        customer: 'Kavita Reddy',
        vendor: 'Fresh Fruits Co.',
        amount: 550,
        status: 'delivered',
        date: '2026-01-27',
        items: ['Mango - 3kg', 'Banana - 2 dozen'],
        phone: '+91 98765 43214',
        address: '654, Adyar, Chennai'
    },
    {
        id: 'ORD001229',
        customer: 'Suresh Iyer',
        vendor: 'Organic Foods',
        amount: 720,
        status: 'cancelled',
        date: '2026-01-27',
        items: ['Brown Rice - 5kg', 'Quinoa - 1kg'],
        phone: '+91 98765 43215',
        address: '987, Besant Nagar, Chennai'
    },
    {
        id: 'ORD001228',
        customer: 'Deepa Menon',
        vendor: 'Green Groceries',
        amount: 410,
        status: 'delivered',
        date: '2026-01-26',
        items: ['Carrot - 2kg', 'Beans - 1kg'],
        phone: '+91 98765 43216',
        address: '159, Mylapore, Chennai'
    },
    {
        id: 'ORD001227',
        customer: 'Arjun Nair',
        vendor: 'Dairy Delights',
        amount: 290,
        status: 'shipped',
        date: '2026-01-26',
        items: ['Butter - 500g', 'Cheese - 250g'],
        phone: '+91 98765 43217',
        address: '753, Nungambakkam, Chennai'
    }
];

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
// LOAD DASHBOARD METRICS
// ============================================
function loadDashboardMetrics() {
    // Animate counter effect
    animateValue('totalOrders', 0, dashboardMetrics.totalOrders, 1500);
    animateValue('totalCustomers', 0, dashboardMetrics.totalCustomers, 1500);
    animateValue('totalVendors', 0, dashboardMetrics.totalVendors, 1500);
    
    // Format and display revenue
    const revenueElement = document.getElementById('totalRevenue');
    if (revenueElement) {
        let start = 0;
        const end = dashboardMetrics.totalRevenue;
        const duration = 1500;
        const startTime = Date.now();
        
        const updateRevenue = () => {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(progress * end);
            
            revenueElement.textContent = '₹' + current.toLocaleString('en-IN');
            
            if (progress < 1) {
                requestAnimationFrame(updateRevenue);
            }
        };
        
        updateRevenue();
    }
}

// ============================================
// ANIMATE COUNTER
// ============================================
function animateValue(id, start, end, duration) {
    const element = document.getElementById(id);
    if (!element) return;
    
    const startTime = Date.now();
    
    const updateCounter = () => {
        const currentTime = Date.now();
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        
        element.textContent = current.toLocaleString('en-IN');
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    };
    
    updateCounter();
}

// ============================================
// LOAD RECENT ORDERS TABLE
// ============================================
function loadRecentOrders() {
    const tableBody = document.getElementById('ordersTableBody');
    
    if (!tableBody) return;
    
    // Simulate loading delay
    setTimeout(() => {
        tableBody.innerHTML = '';
        
        // Display first 8 orders
        recentOrders.slice(0, 8).forEach(order => {
            const row = createOrderRow(order);
            tableBody.appendChild(row);
        });
    }, 800);
}

// ============================================
// CREATE ORDER ROW
// ============================================
function createOrderRow(order) {
    const tr = document.createElement('tr');
    
    tr.innerHTML = `
        <td><strong>${order.id}</strong></td>
        <td>${order.customer}</td>
        <td>${order.vendor}</td>
        <td><strong>₹${order.amount}</strong></td>
        <td><span class="status-badge status-${order.status}">${order.status}</span></td>
        <td>${formatDate(order.date)}</td>
        <td><button class="action-btn view-order-btn" data-order-id="${order.id}">View</button></td>
    `;
    
    // Add click event to view button
    const viewBtn = tr.querySelector('.view-order-btn');
    viewBtn.addEventListener('click', () => showOrderDetails(order.id));
    
    return tr;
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
// SHOW ORDER DETAILS MODAL
// ============================================
function showOrderDetails(orderId) {
    const order = recentOrders.find(o => o.id === orderId);
    
    if (!order) return;
    
    const modal = document.getElementById('orderModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;
    
    // Build modal content
    modalBody.innerHTML = `
        <div class="order-details">
            <div class="order-detail-item">
                <span class="order-detail-label">Order ID:</span>
                <span class="order-detail-value"><strong>${order.id}</strong></span>
            </div>
            <div class="order-detail-item">
                <span class="order-detail-label">Customer Name:</span>
                <span class="order-detail-value">${order.customer}</span>
            </div>
            <div class="order-detail-item">
                <span class="order-detail-label">Phone:</span>
                <span class="order-detail-value">${order.phone}</span>
            </div>
            <div class="order-detail-item">
                <span class="order-detail-label">Delivery Address:</span>
                <span class="order-detail-value">${order.address}</span>
            </div>
            <div class="order-detail-item">
                <span class="order-detail-label">Vendor:</span>
                <span class="order-detail-value">${order.vendor}</span>
            </div>
            <div class="order-detail-item">
                <span class="order-detail-label">Order Date:</span>
                <span class="order-detail-value">${formatDate(order.date)}</span>
            </div>
            <div class="order-detail-item">
                <span class="order-detail-label">Status:</span>
                <span class="order-detail-value"><span class="status-badge status-${order.status}">${order.status}</span></span>
            </div>
            <div class="order-detail-item">
                <span class="order-detail-label">Items:</span>
                <span class="order-detail-value">${order.items.join(', ')}</span>
            </div>
            <div class="order-detail-item">
                <span class="order-detail-label">Total Amount:</span>
                <span class="order-detail-value"><strong style="color: #10b981; font-size: 18px;">₹${order.amount}</strong></span>
            </div>
        </div>
    `;
    
    // Show modal
    modal.style.display = 'flex';
}

// ============================================
// CLOSE MODAL
// ============================================
const closeModalBtn = document.getElementById('closeModal');
const modalOverlay = document.getElementById('modalOverlay');

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}

if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
}

function closeModal() {
    const modal = document.getElementById('orderModal');
    if (modal) {
        modal.style.display = 'none';
    }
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

// Close sidebar when clicking outside (mobile)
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

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (userDropdown && !userProfile.contains(e.target)) {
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
        // Clear all localStorage data
        localStorage.removeItem('authToken');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('adminUser');
        localStorage.removeItem('loginTime');
        
        // Redirect to login page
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
// SEARCH FUNCTIONALITY
// ============================================
const searchInput = document.getElementById('searchInput');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            loadRecentOrders();
            return;
        }
        
        // Filter orders based on search term
        const filteredOrders = recentOrders.filter(order => {
            return order.id.toLowerCase().includes(searchTerm) ||
                   order.customer.toLowerCase().includes(searchTerm) ||
                   order.vendor.toLowerCase().includes(searchTerm) ||
                   order.status.toLowerCase().includes(searchTerm);
        });
        
        // Update table
        const tableBody = document.getElementById('ordersTableBody');
        if (tableBody) {
            tableBody.innerHTML = '';
            
            if (filteredOrders.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="7" class="loading-cell">
                            <span>No orders found matching "${searchTerm}"</span>
                        </td>
                    </tr>
                `;
            } else {
                filteredOrders.slice(0, 8).forEach(order => {
                    const row = createOrderRow(order);
                    tableBody.appendChild(row);
                });
            }
        }
    });
}

// ============================================
// NOTIFICATION CLICK
// ============================================
const notificationIcon = document.getElementById('notificationIcon');

if (notificationIcon) {
    notificationIcon.addEventListener('click', () => {
        alert('You have 5 new notifications!\n\n1. New order received\n2. Vendor registration pending\n3. Customer support ticket\n4. Low stock alert\n5. Payment received');
    });
}

// ============================================
// PREVENT BACK BUTTON AFTER LOGOUT
// ============================================
window.addEventListener('pageshow', function(event) {
    const authToken = localStorage.getItem('authToken');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (!authToken || isLoggedIn !== 'true') {
        window.location.href = 'login.html';
    }
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
    // Alt + S: Focus search
    if (e.altKey && e.key === 's') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Alt + L: Logout
    if (e.altKey && e.key === 'l') {
        e.preventDefault();
        handleLogout();
    }
    
    // ESC: Close modal
    if (e.key === 'Escape') {
        closeModal();
        if (userDropdown) {
            userDropdown.style.display = 'none';
        }
    }
});

// ============================================
// AUTO REFRESH DATA (Every 30 seconds)
// ============================================
setInterval(() => {
    console.log('Auto-refreshing dashboard data...');
    loadDashboardMetrics();
    loadRecentOrders();
}, 30000);

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log('%c🐝 Dashboard Loaded Successfully!', 'font-size: 16px; font-weight: bold; color: #667eea;');
console.log('%cKeyboard Shortcuts:', 'font-weight: bold;');
console.log('Alt + S: Focus search');
console.log('Alt + L: Logout');
console.log('ESC: Close modal/dropdown');



