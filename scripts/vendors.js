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
    
    // Load vendors and stats
    loadStats();
    loadVendors();
});

// ============================================
// DUMMY DATA - Vendors
// ============================================
let vendors = [
    {
        id: 1,
        businessName: 'Fresh Fruits Co.',
        ownerName: 'Rajesh Kumar',
        email: 'rajesh@freshfruits.com',
        phone: '+91 98765 43210',
        address: '123, MG Road, T Nagar, Chennai - 600017',
        category: 'groceries',
        commissionRate: 15,
        accountNumber: '1234567890123',
        ifscCode: 'SBIN0001234',
        status: 'active',
        totalProducts: 45,
        totalOrders: 234,
        totalSales: 125000,
        joinDate: '2025-03-15'
    },
    {
        id: 2,
        businessName: 'Green Groceries',
        ownerName: 'Priya Sharma',
        email: 'priya@greengroceries.com',
        phone: '+91 98765 43211',
        address: '456, Anna Salai, Anna Nagar, Chennai - 600040',
        category: 'groceries',
        commissionRate: 12,
        accountNumber: '9876543210987',
        ifscCode: 'HDFC0002345',
        status: 'active',
        totalProducts: 62,
        totalOrders: 189,
        totalSales: 98000,
        joinDate: '2025-01-20'
    },
    {
        id: 3,
        businessName: 'Tech Electronics',
        ownerName: 'Amit Patel',
        email: 'amit@techelectronics.com',
        phone: '+91 98765 43212',
        address: '789, Mount Road, Nungambakkam, Chennai - 600034',
        category: 'electronics',
        commissionRate: 18,
        accountNumber: '5555666677778',
        ifscCode: 'ICIC0003456',
        status: 'active',
        totalProducts: 128,
        totalOrders: 456,
        totalSales: 567000,
        joinDate: '2024-11-10'
    },
    {
        id: 4,
        businessName: 'Fashion Hub',
        ownerName: 'Neha Singh',
        email: 'neha@fashionhub.com',
        phone: '+91 98765 43213',
        address: '321, Pondy Bazaar, T Nagar, Chennai - 600017',
        category: 'clothing',
        commissionRate: 20,
        accountNumber: '3333444455556',
        ifscCode: 'AXIS0004567',
        status: 'suspended',
        totalProducts: 89,
        totalOrders: 145,
        totalSales: 78000,
        joinDate: '2025-05-08'
    },
    {
        id: 5,
        businessName: 'Book Paradise',
        ownerName: 'Suresh Iyer',
        email: 'suresh@bookparadise.com',
        phone: '+91 98765 43214',
        address: '654, Cathedral Road, Gopalapuram, Chennai - 600086',
        category: 'books',
        commissionRate: 10,
        accountNumber: '7777888899990',
        ifscCode: 'SBIN0005678',
        status: 'active',
        totalProducts: 234,
        totalOrders: 567,
        totalSales: 234000,
        joinDate: '2024-08-22'
    },
    {
        id: 6,
        businessName: 'Sports Arena',
        ownerName: 'Kavita Reddy',
        email: 'kavita@sportsarena.com',
        phone: '+91 98765 43215',
        address: '987, Khader Nawaz Khan Road, Nungambakkam, Chennai - 600006',
        category: 'sports',
        commissionRate: 16,
        accountNumber: '1111222233334',
        ifscCode: 'HDFC0006789',
        status: 'active',
        totalProducts: 76,
        totalOrders: 98,
        totalSales: 67000,
        joinDate: '2025-06-12'
    },
    {
        id: 7,
        businessName: 'Beauty Bliss',
        ownerName: 'Deepa Menon',
        email: 'deepa@beautybliss.com',
        phone: '+91 98765 43216',
        address: '159, Harrington Road, Chetpet, Chennai - 600031',
        category: 'beauty',
        commissionRate: 22,
        accountNumber: '4444555566667',
        ifscCode: 'ICIC0007890',
        status: 'pending',
        totalProducts: 42,
        totalOrders: 0,
        totalSales: 0,
        joinDate: '2026-01-25'
    },
    {
        id: 8,
        businessName: 'Dairy Delights',
        ownerName: 'Arjun Nair',
        email: 'arjun@dairydelights.com',
        phone: '+91 98765 43217',
        address: '753, TTK Road, Alwarpet, Chennai - 600018',
        category: 'groceries',
        commissionRate: 14,
        accountNumber: '8888999900001',
        ifscCode: 'AXIS0008901',
        status: 'active',
        totalProducts: 38,
        totalOrders: 278,
        totalSales: 89000,
        joinDate: '2025-02-18'
    },
    {
        id: 9,
        businessName: 'Spice World',
        ownerName: 'Meera Shah',
        email: 'meera@spiceworld.com',
        phone: '+91 98765 43218',
        address: '852, NSC Bose Road, Mylapore, Chennai - 600004',
        category: 'groceries',
        commissionRate: 13,
        accountNumber: '2222333344445',
        ifscCode: 'SBIN0009012',
        status: 'suspended',
        totalProducts: 56,
        totalOrders: 123,
        totalSales: 45000,
        joinDate: '2024-12-05'
    },
    {
        id: 10,
        businessName: 'Organic Foods',
        ownerName: 'Vikram Desai',
        email: 'vikram@organicfoods.com',
        phone: '+91 98765 43219',
        address: '369, ECR Road, Neelankarai, Chennai - 600041',
        category: 'groceries',
        commissionRate: 17,
        accountNumber: '6666777788889',
        ifscCode: 'HDFC0000123',
        status: 'pending',
        totalProducts: 28,
        totalOrders: 0,
        totalSales: 0,
        joinDate: '2026-01-28'
    }
];

// Store filtered vendors
let filteredVendors = [...vendors];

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
// LOAD STATS
// ============================================
function loadStats() {
    const totalVendors = vendors.length;
    const activeVendors = vendors.filter(v => v.status === 'active').length;
    const suspendedVendors = vendors.filter(v => v.status === 'suspended').length;
    const pendingVendors = vendors.filter(v => v.status === 'pending').length;
    
    // Animate counters
    animateValue('totalVendors', 0, totalVendors, 1000);
    animateValue('activeVendors', 0, activeVendors, 1000);
    animateValue('suspendedVendors', 0, suspendedVendors, 1000);
    animateValue('pendingVendors', 0, pendingVendors, 1000);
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
        
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    };
    
    updateCounter();
}

// ============================================
// LOAD VENDORS
// ============================================
function loadVendors() {
    const tableBody = document.getElementById('vendorsTableBody');
    
    if (!tableBody) return;
    
    // Simulate loading delay
    setTimeout(() => {
        tableBody.innerHTML = '';
        
        if (filteredVendors.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="7" class="loading-cell">
                        <span>No vendors found</span>
                    </td>
                </tr>
            `;
            return;
        }
        
        filteredVendors.forEach(vendor => {
            const row = createVendorRow(vendor);
            tableBody.appendChild(row);
        });
    }, 500);
}

// ============================================
// CREATE VENDOR ROW
// ============================================
function createVendorRow(vendor) {
    const tr = document.createElement('tr');
    
    // Get initials for avatar
    const initials = vendor.ownerName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    
    // Action buttons based on status
    let actionButtons = `
        <button class="action-btn view-btn" data-vendor-id="${vendor.id}">View</button>
        <button class="action-btn edit-btn" data-vendor-id="${vendor.id}">Edit</button>
        <button class="action-btn commission-btn" data-vendor-id="${vendor.id}">Commission</button>
    `;
    
    if (vendor.status === 'active') {
        actionButtons += `<button class="action-btn suspend-btn" data-vendor-id="${vendor.id}">Suspend</button>`;
    } else if (vendor.status === 'suspended') {
        actionButtons += `<button class="action-btn activate-btn" data-vendor-id="${vendor.id}">Activate</button>`;
    } else if (vendor.status === 'pending') {
        actionButtons += `<button class="action-btn activate-btn" data-vendor-id="${vendor.id}">Approve</button>`;
    }
    
    tr.innerHTML = `
        <td>
            <div class="vendor-info">
                <div class="vendor-avatar">${initials}</div>
                <div class="vendor-details">
                    <h4>${vendor.businessName}</h4>
                    <p>${vendor.ownerName}</p>
                </div>
            </div>
        </td>
        <td>
            <div>${vendor.email}</div>
            <div style="color: #888; font-size: 12px;">${vendor.phone}</div>
        </td>
        <td><strong>${vendor.totalProducts}</strong></td>
        <td><strong>${vendor.totalOrders}</strong></td>
        <td><strong>${vendor.commissionRate}%</strong></td>
        <td><span class="status-badge status-${vendor.status}">${vendor.status}</span></td>
        <td>
            <div class="action-buttons">
                ${actionButtons}
            </div>
        </td>
    `;
    
    // Add event listeners
    const viewBtn = tr.querySelector('.view-btn');
    const editBtn = tr.querySelector('.edit-btn');
    const commissionBtn = tr.querySelector('.commission-btn');
    const suspendBtn = tr.querySelector('.suspend-btn');
    const activateBtn = tr.querySelector('.activate-btn');
    
    if (viewBtn) viewBtn.addEventListener('click', () => openViewModal(vendor.id));
    if (editBtn) editBtn.addEventListener('click', () => openEditModal(vendor.id));
    if (commissionBtn) commissionBtn.addEventListener('click', () => openCommissionModal(vendor.id));
    if (suspendBtn) suspendBtn.addEventListener('click', () => toggleVendorStatus(vendor.id, 'suspended'));
    if (activateBtn) activateBtn.addEventListener('click', () => toggleVendorStatus(vendor.id, 'active'));
    
    return tr;
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================
const searchInput = document.getElementById('searchInput');

if (searchInput) {
    searchInput.addEventListener('input', () => {
        applyFilters();
    });
}

// ============================================
// STATUS FILTER
// ============================================
const statusFilter = document.getElementById('statusFilter');

if (statusFilter) {
    statusFilter.addEventListener('change', () => {
        applyFilters();
    });
}

// ============================================
// APPLY FILTERS
// ============================================
function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const statusValue = statusFilter.value;
    
    filteredVendors = vendors.filter(vendor => {
        const matchesSearch = vendor.businessName.toLowerCase().includes(searchTerm) ||
                            vendor.ownerName.toLowerCase().includes(searchTerm) ||
                            vendor.email.toLowerCase().includes(searchTerm) ||
                            vendor.phone.includes(searchTerm);
        
        const matchesStatus = statusValue === 'all' || vendor.status === statusValue;
        
        return matchesSearch && matchesStatus;
    });
    
    loadVendors();
}

// ============================================
// ADD VENDOR BUTTON
// ============================================
const addVendorBtn = document.getElementById('addVendorBtn');
const vendorModal = document.getElementById('vendorModal');
const modalOverlay = document.getElementById('modalOverlay');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const vendorForm = document.getElementById('vendorForm');
const modalTitle = document.getElementById('modalTitle');

if (addVendorBtn) {
    addVendorBtn.addEventListener('click', () => {
        openAddModal();
    });
}

// ============================================
// OPEN ADD MODAL
// ============================================
function openAddModal() {
    modalTitle.textContent = 'Create New Vendor';
    document.getElementById('vendorId').value = '';
    document.getElementById('businessName').value = '';
    document.getElementById('ownerName').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('address').value = '';
    document.getElementById('category').value = '';
    document.getElementById('commissionRate').value = '';
    document.getElementById('accountNumber').value = '';
    document.getElementById('ifscCode').value = '';
    document.getElementById('vendorStatus').value = 'active';
    document.getElementById('submitText').textContent = 'Create Vendor';
    
    vendorModal.style.display = 'flex';
}

// ============================================
// OPEN EDIT MODAL
// ============================================
function openEditModal(vendorId) {
    const vendor = vendors.find(v => v.id === vendorId);
    
    if (!vendor) return;
    
    modalTitle.textContent = 'Edit Vendor';
    document.getElementById('vendorId').value = vendor.id;
    document.getElementById('businessName').value = vendor.businessName;
    document.getElementById('ownerName').value = vendor.ownerName;
    document.getElementById('email').value = vendor.email;
    document.getElementById('phone').value = vendor.phone;
    document.getElementById('address').value = vendor.address;
    document.getElementById('category').value = vendor.category;
    document.getElementById('commissionRate').value = vendor.commissionRate;
    document.getElementById('accountNumber').value = vendor.accountNumber;
    document.getElementById('ifscCode').value = vendor.ifscCode;
    document.getElementById('vendorStatus').value = vendor.status;
    document.getElementById('submitText').textContent = 'Update Vendor';
    
    vendorModal.style.display = 'flex';
}

// ============================================
// CLOSE VENDOR MODAL
// ============================================
if (closeModal) {
    closeModal.addEventListener('click', closeVendorModal);
}

if (modalOverlay) {
    modalOverlay.addEventListener('click', closeVendorModal);
}

if (cancelBtn) {
    cancelBtn.addEventListener('click', closeVendorModal);
}

function closeVendorModal() {
    vendorModal.style.display = 'none';
    vendorForm.reset();
}

// ============================================
// SUBMIT VENDOR FORM
// ============================================
if (vendorForm) {
    vendorForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const vendorId = document.getElementById('vendorId').value;
        const businessName = document.getElementById('businessName').value.trim();
        const ownerName = document.getElementById('ownerName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const address = document.getElementById('address').value.trim();
        const category = document.getElementById('category').value;
        const commissionRate = parseFloat(document.getElementById('commissionRate').value);
        const accountNumber = document.getElementById('accountNumber').value.trim();
        const ifscCode = document.getElementById('ifscCode').value.trim();
        const status = document.getElementById('vendorStatus').value;
        
        if (!businessName || !ownerName || !email || !phone || !address || !category || !commissionRate) {
            showToast('Please fill all required fields', 'error');
            return;
        }
        
        if (vendorId) {
            // Update existing vendor
            const vendor = vendors.find(v => v.id === parseInt(vendorId));
            if (vendor) {
                vendor.businessName = businessName;
                vendor.ownerName = ownerName;
                vendor.email = email;
                vendor.phone = phone;
                vendor.address = address;
                vendor.category = category;
                vendor.commissionRate = commissionRate;
                vendor.accountNumber = accountNumber;
                vendor.ifscCode = ifscCode;
                vendor.status = status;
                showToast('Vendor updated successfully!', 'success');
            }
        } else {
            // Add new vendor
            const newVendor = {
                id: vendors.length > 0 ? Math.max(...vendors.map(v => v.id)) + 1 : 1,
                businessName,
                ownerName,
                email,
                phone,
                address,
                category,
                commissionRate,
                accountNumber,
                ifscCode,
                status,
                totalProducts: 0,
                totalOrders: 0,
                totalSales: 0,
                joinDate: new Date().toISOString().split('T')[0]
            };
            vendors.push(newVendor);
            showToast('Vendor created successfully!', 'success');
        }
        
        closeVendorModal();
        loadStats();
        applyFilters();
    });
}

// ============================================
// VIEW VENDOR DETAILS MODAL
// ============================================
const detailsModal = document.getElementById('detailsModal');
const detailsOverlay = document.getElementById('detailsOverlay');
const closeDetailsModal = document.getElementById('closeDetailsModal');
const detailsBody = document.getElementById('detailsBody');

function openViewModal(vendorId) {
    const vendor = vendors.find(v => v.id === vendorId);
    
    if (!vendor) return;
    
    detailsBody.innerHTML = `
        <div class="detail-section">
            <h3>Business Information</h3>
            <div class="detail-item">
                <span class="detail-label">Business Name:</span>
                <span class="detail-value">${vendor.businessName}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Owner Name:</span>
                <span class="detail-value">${vendor.ownerName}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Category:</span>
                <span class="detail-value">${vendor.category}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Status:</span>
                <span class="detail-value"><span class="status-badge status-${vendor.status}">${vendor.status}</span></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Join Date:</span>
                <span class="detail-value">${formatDate(vendor.joinDate)}</span>
            </div>
        </div>

        <div class="detail-section">
            <h3>Contact Information</h3>
            <div class="detail-item">
                <span class="detail-label">Email:</span>
                <span class="detail-value">${vendor.email}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Phone:</span>
                <span class="detail-value">${vendor.phone}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Address:</span>
                <span class="detail-value">${vendor.address}</span>
            </div>
        </div>

        <div class="detail-section">
            <h3>Financial Information</h3>
            <div class="detail-item">
                <span class="detail-label">Commission Rate:</span>
                <span class="detail-value"><strong>${vendor.commissionRate}%</strong></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Account Number:</span>
                <span class="detail-value">${vendor.accountNumber || 'N/A'}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">IFSC Code:</span>
                <span class="detail-value">${vendor.ifscCode || 'N/A'}</span>
            </div>
        </div>

        <div class="detail-section">
            <h3>Performance Metrics</h3>
            <div class="detail-item">
                <span class="detail-label">Total Products:</span>
                <span class="detail-value"><strong>${vendor.totalProducts}</strong></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Total Orders:</span>
                <span class="detail-value"><strong>${vendor.totalOrders}</strong></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Total Sales:</span>
                <span class="detail-value"><strong style="color: #10b981;">₹${vendor.totalSales.toLocaleString('en-IN')}</strong></span>
            </div>
        </div>
    `;
    
    detailsModal.style.display = 'flex';
}

if (closeDetailsModal) {
    closeDetailsModal.addEventListener('click', () => {
        detailsModal.style.display = 'none';
    });
}

if (detailsOverlay) {
    detailsOverlay.addEventListener('click', () => {
        detailsModal.style.display = 'none';
    });
}

// ============================================
// COMMISSION MODAL
// ============================================
const commissionModal = document.getElementById('commissionModal');
const commissionOverlay = document.getElementById('commissionOverlay');
const closeCommissionModal = document.getElementById('closeCommissionModal');
const cancelCommissionBtn = document.getElementById('cancelCommissionBtn');
const commissionForm = document.getElementById('commissionForm');

function openCommissionModal(vendorId) {
    const vendor = vendors.find(v => v.id === vendorId);
    
    if (!vendor) return;
    
    document.getElementById('commissionVendorId').value = vendor.id;
    document.getElementById('commissionVendorName').value = vendor.businessName;
    document.getElementById('newCommissionRate').value = vendor.commissionRate;
    document.getElementById('currentRate').textContent = vendor.commissionRate + '%';
    
    commissionModal.style.display = 'flex';
}

if (closeCommissionModal) {
    closeCommissionModal.addEventListener('click', closeCommissionModalFunc);
}

if (commissionOverlay) {
    commissionOverlay.addEventListener('click', closeCommissionModalFunc);
}

if (cancelCommissionBtn) {
    cancelCommissionBtn.addEventListener('click', closeCommissionModalFunc);
}

function closeCommissionModalFunc() {
    commissionModal.style.display = 'none';
    commissionForm.reset();
}

if (commissionForm) {
    commissionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const vendorId = parseInt(document.getElementById('commissionVendorId').value);
        const newRate = parseFloat(document.getElementById('newCommissionRate').value);
        
        const vendor = vendors.find(v => v.id === vendorId);
        
        if (vendor) {
            vendor.commissionRate = newRate;
            showToast('Commission rate updated successfully!', 'success');
            closeCommissionModalFunc();
            applyFilters();
        }
    });
}

// ============================================
// TOGGLE VENDOR STATUS
// ============================================
function toggleVendorStatus(vendorId, newStatus) {
    const vendor = vendors.find(v => v.id === vendorId);
    
    if (!vendor) return;
    
    const action = newStatus === 'active' ? 'activate' : 'suspend';
    const confirmMessage = `Are you sure you want to ${action} ${vendor.businessName}?`;
    
    if (confirm(confirmMessage)) {
        vendor.status = newStatus;
        showToast(`Vendor ${action}d successfully!`, 'success');
        loadStats();
        applyFilters();
    }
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
    // Ctrl/Cmd + K: Focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // ESC: Close modals
    if (e.key === 'Escape') {
        closeVendorModal();
        detailsModal.style.display = 'none';
        closeCommissionModalFunc();
        if (userDropdown) {
            userDropdown.style.display = 'none';
        }
    }
    
    // Ctrl/Cmd + N: Add new vendor
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        openAddModal();
    }
});

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c🏪 Vendor Management Loaded!', 'font-size: 16px; font-weight: bold; color: #667eea;');
console.log('%cKeyboard Shortcuts:', 'font-weight: bold;');
console.log('Ctrl/Cmd + K: Focus search');
console.log('Ctrl/Cmd + N: Add new vendor');
console.log('ESC: Close modal');
console.log(`%cTotal Vendors: ${vendors.length}`, 'color: #10b981; font-weight: bold;');
