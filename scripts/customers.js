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
    
    // Load stats and data
    loadStats();
    loadCustomers();
    loadDeliveryPartners();
});

// ============================================
// DUMMY DATA - Customers
// ============================================
let customers = [
    {
        id: 1,
        name: 'Priya Sharma',
        email: 'priya@email.com',
        phone: '+91 98765 43210',
        address: '123, MG Road, T Nagar, Chennai - 600017',
        totalOrders: 24,
        totalSpent: 12500,
        joinDate: '2025-03-15',
        lastOrder: '2026-01-28'
    },
    {
        id: 2,
        name: 'Amit Patel',
        email: 'amit@email.com',
        phone: '+91 98765 43211',
        address: '456, Anna Salai, Anna Nagar, Chennai - 600040',
        totalOrders: 18,
        totalSpent: 9800,
        joinDate: '2025-05-20',
        lastOrder: '2026-01-27'
    },
    {
        id: 3,
        name: 'Neha Singh',
        email: 'neha@email.com',
        phone: '+91 98765 43212',
        address: '789, Mount Road, Nungambakkam, Chennai - 600034',
        totalOrders: 32,
        totalSpent: 18900,
        joinDate: '2024-11-10',
        lastOrder: '2026-01-29'
    },
    {
        id: 4,
        name: 'Rajesh Kumar',
        email: 'rajesh@email.com',
        phone: '+91 98765 43213',
        address: '321, Pondy Bazaar, T Nagar, Chennai - 600017',
        totalOrders: 15,
        totalSpent: 7600,
        joinDate: '2025-07-08',
        lastOrder: '2026-01-25'
    },
    {
        id: 5,
        name: 'Kavita Reddy',
        email: 'kavita@email.com',
        phone: '+91 98765 43214',
        address: '654, Cathedral Road, Gopalapuram, Chennai - 600086',
        totalOrders: 41,
        totalSpent: 24300,
        joinDate: '2024-08-22',
        lastOrder: '2026-01-29'
    },
    {
        id: 6,
        name: 'Suresh Iyer',
        email: 'suresh@email.com',
        phone: '+91 98765 43215',
        address: '987, ECR Road, Neelankarai, Chennai - 600041',
        totalOrders: 8,
        totalSpent: 4200,
        joinDate: '2025-10-12',
        lastOrder: '2026-01-20'
    },
    {
        id: 7,
        name: 'Deepa Menon',
        email: 'deepa@email.com',
        phone: '+91 98765 43216',
        address: '159, Harrington Road, Chetpet, Chennai - 600031',
        totalOrders: 27,
        totalSpent: 15700,
        joinDate: '2025-02-18',
        lastOrder: '2026-01-26'
    },
    {
        id: 8,
        name: 'Arjun Nair',
        email: 'arjun@email.com',
        phone: '+91 98765 43217',
        address: '753, TTK Road, Alwarpet, Chennai - 600018',
        totalOrders: 19,
        totalSpent: 11200,
        joinDate: '2025-04-25',
        lastOrder: '2026-01-28'
    }
];

// ============================================
// DUMMY DATA - Delivery Partners
// ============================================
let deliveryPartners = [
    {
        id: 1,
        name: 'Suresh Reddy',
        email: 'suresh.delivery@email.com',
        phone: '+91 98765 00001',
        address: '12, Park Street, Adyar, Chennai - 600020',
        vehicleType: 'Bike',
        vehicleNumber: 'TN01AB1234',
        totalDeliveries: 234,
        status: 'active',
        verification: 'verified',
        documents: {
            license: { status: 'verified', url: '#' },
            aadhar: { status: 'verified', url: '#' },
            vehicleRC: { status: 'verified', url: '#' }
        },
        joinDate: '2025-01-10'
    },
    {
        id: 2,
        name: 'Ramesh Kumar',
        email: 'ramesh.delivery@email.com',
        phone: '+91 98765 00002',
        address: '45, Gandhi Street, Mylapore, Chennai - 600004',
        vehicleType: 'Scooter',
        vehicleNumber: 'TN09XY5678',
        totalDeliveries: 189,
        status: 'active',
        verification: 'verified',
        documents: {
            license: { status: 'verified', url: '#' },
            aadhar: { status: 'verified', url: '#' },
            vehicleRC: { status: 'verified', url: '#' }
        },
        joinDate: '2025-03-15'
    },
    {
        id: 3,
        name: 'Mohammed Ali',
        email: 'ali.delivery@email.com',
        phone: '+91 98765 00003',
        address: '78, NSC Bose Road, Triplicane, Chennai - 600005',
        vehicleType: 'Bike',
        vehicleNumber: 'TN22CD9012',
        totalDeliveries: 156,
        status: 'active',
        verification: 'verified',
        documents: {
            license: { status: 'verified', url: '#' },
            aadhar: { status: 'verified', url: '#' },
            vehicleRC: { status: 'verified', url: '#' }
        },
        joinDate: '2025-05-20'
    },
    {
        id: 4,
        name: 'Vinay Prakash',
        email: 'vinay.delivery@email.com',
        phone: '+91 98765 00004',
        address: '23, Luz Church Road, Mylapore, Chennai - 600004',
        vehicleType: 'Bike',
        vehicleNumber: 'TN07EF3456',
        totalDeliveries: 0,
        status: 'inactive',
        verification: 'pending',
        documents: {
            license: { status: 'pending', url: '#' },
            aadhar: { status: 'verified', url: '#' },
            vehicleRC: { status: 'pending', url: '#' }
        },
        joinDate: '2026-01-25'
    },
    {
        id: 5,
        name: 'Karthik Subramanian',
        email: 'karthik.delivery@email.com',
        phone: '+91 98765 00005',
        address: '56, Besant Nagar, Chennai - 600090',
        vehicleType: 'Scooter',
        vehicleNumber: 'TN03GH7890',
        totalDeliveries: 298,
        status: 'active',
        verification: 'verified',
        documents: {
            license: { status: 'verified', url: '#' },
            aadhar: { status: 'verified', url: '#' },
            vehicleRC: { status: 'verified', url: '#' }
        },
        joinDate: '2024-11-08'
    },
    {
        id: 6,
        name: 'Sanjay Gupta',
        email: 'sanjay.delivery@email.com',
        phone: '+91 98765 00006',
        address: '89, Kotturpuram, Chennai - 600085',
        vehicleType: 'Bike',
        vehicleNumber: 'TN10IJ2345',
        totalDeliveries: 0,
        status: 'inactive',
        verification: 'rejected',
        documents: {
            license: { status: 'rejected', url: '#' },
            aadhar: { status: 'verified', url: '#' },
            vehicleRC: { status: 'verified', url: '#' }
        },
        joinDate: '2026-01-20'
    },
    {
        id: 7,
        name: 'Manoj Kumar',
        email: 'manoj.delivery@email.com',
        phone: '+91 98765 00007',
        address: '34, Velachery Main Road, Chennai - 600042',
        vehicleType: 'Bike',
        vehicleNumber: 'TN12KL6789',
        totalDeliveries: 145,
        status: 'active',
        verification: 'verified',
        documents: {
            license: { status: 'verified', url: '#' },
            aadhar: { status: 'verified', url: '#' },
            vehicleRC: { status: 'verified', url: '#' }
        },
        joinDate: '2025-06-12'
    }
];

// Store filtered data
let filteredCustomers = [...customers];
let filteredPartners = [...deliveryPartners];

// Current document being viewed
let currentDocument = null;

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
    const totalCustomers = customers.length;
    const totalPartners = deliveryPartners.length;
    const verifiedPartners = deliveryPartners.filter(p => p.verification === 'verified').length;
    const pendingVerification = deliveryPartners.filter(p => p.verification === 'pending').length;
    
    // Animate counters
    animateValue('totalCustomers', 0, totalCustomers, 1000);
    animateValue('totalPartners', 0, totalPartners, 1000);
    animateValue('verifiedPartners', 0, verifiedPartners, 1000);
    animateValue('pendingVerification', 0, pendingVerification, 1000);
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
// TAB SWITCHING
// ============================================
const customersTab = document.getElementById('customersTab');
const partnersTab = document.getElementById('partnersTab');
const customersContent = document.getElementById('customersContent');
const partnersContent = document.getElementById('partnersContent');

if (customersTab) {
    customersTab.addEventListener('click', () => {
        customersTab.classList.add('active');
        partnersTab.classList.remove('active');
        customersContent.classList.add('active');
        partnersContent.classList.remove('active');
    });
}

if (partnersTab) {
    partnersTab.addEventListener('click', () => {
        partnersTab.classList.add('active');
        customersTab.classList.remove('active');
        partnersContent.classList.add('active');
        customersContent.classList.remove('active');
    });
}

// ============================================
// LOAD CUSTOMERS
// ============================================
function loadCustomers() {
    const tableBody = document.getElementById('customersTableBody');
    
    if (!tableBody) return;
    
    // Simulate loading delay
    setTimeout(() => {
        tableBody.innerHTML = '';
        
        if (filteredCustomers.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="loading-cell">
                        <span>No customers found</span>
                    </td>
                </tr>
            `;
            return;
        }
        
        filteredCustomers.forEach(customer => {
            const row = createCustomerRow(customer);
            tableBody.appendChild(row);
        });
    }, 500);
}

// ============================================
// CREATE CUSTOMER ROW
// ============================================
function createCustomerRow(customer) {
    const tr = document.createElement('tr');
    
    // Get initials for avatar
    const initials = customer.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    
    tr.innerHTML = `
        <td>
            <div class="customer-info">
                <div class="customer-avatar">${initials}</div>
                <div class="customer-details">
                    <h4>${customer.name}</h4>
                    <p>ID: ${customer.id}</p>
                </div>
            </div>
        </td>
        <td>
            <div>${customer.email}</div>
            <div style="color: #888; font-size: 12px;">${customer.phone}</div>
        </td>
        <td><strong>${customer.totalOrders}</strong></td>
        <td><strong style="color: #10b981;">₹${customer.totalSpent.toLocaleString('en-IN')}</strong></td>
        <td>${formatDate(customer.joinDate)}</td>
        <td>
            <button class="action-btn view-btn view-customer-btn" data-customer-id="${customer.id}">View Details</button>
        </td>
    `;
    
    // Add event listener
    const viewBtn = tr.querySelector('.view-customer-btn');
    viewBtn.addEventListener('click', () => openCustomerModal(customer.id));
    
    return tr;
}

// ============================================
// LOAD DELIVERY PARTNERS
// ============================================
function loadDeliveryPartners() {
    const tableBody = document.getElementById('partnersTableBody');
    
    if (!tableBody) return;
    
    // Simulate loading delay
    setTimeout(() => {
        tableBody.innerHTML = '';
        
        if (filteredPartners.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="7" class="loading-cell">
                        <span>No delivery partners found</span>
                    </td>
                </tr>
            `;
            return;
        }
        
        filteredPartners.forEach(partner => {
            const row = createPartnerRow(partner);
            tableBody.appendChild(row);
        });
    }, 500);
}

// ============================================
// CREATE PARTNER ROW
// ============================================
function createPartnerRow(partner) {
    const tr = document.createElement('tr');
    
    // Get initials for avatar
    const initials = partner.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    
    tr.innerHTML = `
        <td>
            <div class="partner-info">
                <div class="partner-avatar">${initials}</div>
                <div class="partner-details">
                    <h4>${partner.name}</h4>
                    <p>${partner.vehicleNumber}</p>
                </div>
            </div>
        </td>
        <td>
            <div>${partner.email}</div>
            <div style="color: #888; font-size: 12px;">${partner.phone}</div>
        </td>
        <td>${partner.vehicleType}</td>
        <td><strong>${partner.totalDeliveries}</strong></td>
        <td><span class="status-badge verification-${partner.verification}">${partner.verification}</span></td>
        <td><span class="status-badge status-${partner.status}">${partner.status}</span></td>
        <td>
            <div class="action-buttons">
                <button class="action-btn view-btn" data-partner-id="${partner.id}">View</button>
                <button class="action-btn documents-btn" data-partner-id="${partner.id}">Documents</button>
            </div>
        </td>
    `;
    
    // Add event listeners
    const viewBtn = tr.querySelector('.view-btn');
    const documentsBtn = tr.querySelector('.documents-btn');
    
    viewBtn.addEventListener('click', () => openPartnerModal(partner.id));
    documentsBtn.addEventListener('click', () => openPartnerModal(partner.id, true));
    
    return tr;
}

// ============================================
// SEARCH CUSTOMERS
// ============================================
const customerSearchInput = document.getElementById('customerSearchInput');

if (customerSearchInput) {
    customerSearchInput.addEventListener('input', () => {
        const searchTerm = customerSearchInput.value.toLowerCase().trim();
        
        filteredCustomers = customers.filter(customer => {
            return customer.name.toLowerCase().includes(searchTerm) ||
                   customer.email.toLowerCase().includes(searchTerm) ||
                   customer.phone.includes(searchTerm);
        });
        
        loadCustomers();
    });
}

// ============================================
// SEARCH & FILTER PARTNERS
// ============================================
const partnerSearchInput = document.getElementById('partnerSearchInput');
const verificationFilter = document.getElementById('verificationFilter');

if (partnerSearchInput) {
    partnerSearchInput.addEventListener('input', applyPartnerFilters);
}

if (verificationFilter) {
    verificationFilter.addEventListener('change', applyPartnerFilters);
}

function applyPartnerFilters() {
    const searchTerm = partnerSearchInput.value.toLowerCase().trim();
    const verificationValue = verificationFilter.value;
    
    filteredPartners = deliveryPartners.filter(partner => {
        const matchesSearch = partner.name.toLowerCase().includes(searchTerm) ||
                            partner.email.toLowerCase().includes(searchTerm) ||
                            partner.phone.includes(searchTerm);
        
        const matchesVerification = verificationValue === 'all' || partner.verification === verificationValue;
        
        return matchesSearch && matchesVerification;
    });
    
    loadDeliveryPartners();
}

// ============================================
// OPEN CUSTOMER MODAL
// ============================================
const customerModal = document.getElementById('customerModal');
const customerOverlay = document.getElementById('customerOverlay');
const closeCustomerModal = document.getElementById('closeCustomerModal');
const customerModalBody = document.getElementById('customerModalBody');

function openCustomerModal(customerId) {
    const customer = customers.find(c => c.id === customerId);
    
    if (!customer) return;
    
    customerModalBody.innerHTML = `
        <div class="detail-section">
            <h3>Customer Information</h3>
            <div class="detail-item">
                <span class="detail-label">Name:</span>
                <span class="detail-value">${customer.name}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Customer ID:</span>
                <span class="detail-value">#${customer.id}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Email:</span>
                <span class="detail-value">${customer.email}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Phone:</span>
                <span class="detail-value">${customer.phone}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Address:</span>
                <span class="detail-value">${customer.address}</span>
            </div>
        </div>

        <div class="detail-section">
            <h3>Order Statistics</h3>
            <div class="detail-item">
                <span class="detail-label">Total Orders:</span>
                <span class="detail-value"><strong>${customer.totalOrders}</strong></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Total Spent:</span>
                <span class="detail-value"><strong style="color: #10b981;">₹${customer.totalSpent.toLocaleString('en-IN')}</strong></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Average Order Value:</span>
                <span class="detail-value"><strong>₹${Math.round(customer.totalSpent / customer.totalOrders).toLocaleString('en-IN')}</strong></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Join Date:</span>
                <span class="detail-value">${formatDate(customer.joinDate)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Last Order:</span>
                <span class="detail-value">${formatDate(customer.lastOrder)}</span>
            </div>
        </div>
    `;
    
    customerModal.style.display = 'flex';
}

if (closeCustomerModal) {
    closeCustomerModal.addEventListener('click', () => {
        customerModal.style.display = 'none';
    });
}

if (customerOverlay) {
    customerOverlay.addEventListener('click', () => {
        customerModal.style.display = 'none';
    });
}

// ============================================
// OPEN PARTNER MODAL
// ============================================
const partnerModal = document.getElementById('partnerModal');
const partnerOverlay = document.getElementById('partnerOverlay');
const closePartnerModal = document.getElementById('closePartnerModal');
const partnerModalBody = document.getElementById('partnerModalBody');

function openPartnerModal(partnerId, showDocuments = false) {
    const partner = deliveryPartners.find(p => p.id === partnerId);
    
    if (!partner) return;
    
    partnerModalBody.innerHTML = `
        <div class="detail-section">
            <h3>Partner Information</h3>
            <div class="detail-item">
                <span class="detail-label">Name:</span>
                <span class="detail-value">${partner.name}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Email:</span>
                <span class="detail-value">${partner.email}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Phone:</span>
                <span class="detail-value">${partner.phone}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Address:</span>
                <span class="detail-value">${partner.address}</span>
            </div>
        </div>

        <div class="detail-section">
            <h3>Vehicle Information</h3>
            <div class="detail-item">
                <span class="detail-label">Vehicle Type:</span>
                <span class="detail-value">${partner.vehicleType}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Vehicle Number:</span>
                <span class="detail-value"><strong>${partner.vehicleNumber}</strong></span>
            </div>
        </div>

        <div class="detail-section">
            <h3>Performance</h3>
            <div class="detail-item">
                <span class="detail-label">Total Deliveries:</span>
                <span class="detail-value"><strong>${partner.totalDeliveries}</strong></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Status:</span>
                <span class="detail-value"><span class="status-badge status-${partner.status}">${partner.status}</span></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Verification:</span>
                <span class="detail-value"><span class="status-badge verification-${partner.verification}">${partner.verification}</span></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Join Date:</span>
                <span class="detail-value">${formatDate(partner.joinDate)}</span>
            </div>
        </div>

        <div class="document-section">
            <h4>📄 Documents</h4>
            <div class="document-item">
                <span class="document-name">Driving License</span>
                <span class="status-badge verification-${partner.documents.license.status}">${partner.documents.license.status}</span>
                <button class="view-doc-btn" data-partner-id="${partner.id}" data-doc-type="license">View</button>
            </div>
            <div class="document-item">
                <span class="document-name">Aadhar Card</span>
                <span class="status-badge verification-${partner.documents.aadhar.status}">${partner.documents.aadhar.status}</span>
                <button class="view-doc-btn" data-partner-id="${partner.id}" data-doc-type="aadhar">View</button>
            </div>
            <div class="document-item">
                <span class="document-name">Vehicle RC</span>
                <span class="status-badge verification-${partner.documents.vehicleRC.status}">${partner.documents.vehicleRC.status}</span>
                <button class="view-doc-btn" data-partner-id="${partner.id}" data-doc-type="vehicleRC">View</button>
            </div>
        </div>
    `;
    
    // Add event listeners to view document buttons
    const viewDocBtns = partnerModalBody.querySelectorAll('.view-doc-btn');
    viewDocBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const partnerId = parseInt(btn.dataset.partnerId);
            const docType = btn.dataset.docType;
            openDocumentModal(partnerId, docType);
        });
    });
    
    partnerModal.style.display = 'flex';
}

if (closePartnerModal) {
    closePartnerModal.addEventListener('click', () => {
        partnerModal.style.display = 'none';
    });
}

if (partnerOverlay) {
    partnerOverlay.addEventListener('click', () => {
        partnerModal.style.display = 'none';
    });
}

// ============================================
// DOCUMENT VIEWER MODAL
// ============================================
const documentModal = document.getElementById('documentModal');
const documentOverlay = document.getElementById('documentOverlay');
const closeDocumentModal = document.getElementById('closeDocumentModal');
const documentTitle = document.getElementById('documentTitle');
const verifyDocBtn = document.getElementById('verifyDocBtn');
const rejectDocBtn = document.getElementById('rejectDocBtn');

function openDocumentModal(partnerId, docType) {
    const partner = deliveryPartners.find(p => p.id === partnerId);
    
    if (!partner) return;
    
    currentDocument = { partnerId, docType };
    
    const docNames = {
        license: 'Driving License',
        aadhar: 'Aadhar Card',
        vehicleRC: 'Vehicle RC'
    };
    
    documentTitle.textContent = docNames[docType];
    documentModal.style.display = 'flex';
}

if (closeDocumentModal) {
    closeDocumentModal.addEventListener('click', () => {
        documentModal.style.display = 'none';
        currentDocument = null;
    });
}

if (documentOverlay) {
    documentOverlay.addEventListener('click', () => {
        documentModal.style.display = 'none';
        currentDocument = null;
    });
}

// Verify Document
if (verifyDocBtn) {
    verifyDocBtn.addEventListener('click', () => {
        if (!currentDocument) return;
        
        const partner = deliveryPartners.find(p => p.id === currentDocument.partnerId);
        if (partner) {
            partner.documents[currentDocument.docType].status = 'verified';
            
            // Check if all documents are verified
            const allVerified = Object.values(partner.documents).every(doc => doc.status === 'verified');
            if (allVerified) {
                partner.verification = 'verified';
                partner.status = 'active';
            }
            
            showToast('Document verified successfully!', 'success');
            documentModal.style.display = 'none';
            
            // Refresh data
            loadStats();
            applyPartnerFilters();
        }
    });
}

// Reject Document
if (rejectDocBtn) {
    rejectDocBtn.addEventListener('click', () => {
        if (!currentDocument) return;
        
        const partner = deliveryPartners.find(p => p.id === currentDocument.partnerId);
        if (partner) {
            partner.documents[currentDocument.docType].status = 'rejected';
            partner.verification = 'rejected';
            partner.status = 'inactive';
            
            showToast('Document rejected!', 'error');
            documentModal.style.display = 'none';
            
            // Refresh data
            loadStats();
            applyPartnerFilters();
        }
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
    // ESC: Close modals
    if (e.key === 'Escape') {
        customerModal.style.display = 'none';
        partnerModal.style.display = 'none';
        documentModal.style.display = 'none';
        if (userDropdown) {
            userDropdown.style.display = 'none';
        }
    }
    
    // Ctrl/Cmd + 1: Customers tab
    if ((e.ctrlKey || e.metaKey) && e.key === '1') {
        e.preventDefault();
        customersTab.click();
    }
    
    // Ctrl/Cmd + 2: Partners tab
    if ((e.ctrlKey || e.metaKey) && e.key === '2') {
        e.preventDefault();
        partnersTab.click();
    }
});

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c👥 Customer & Delivery Management Loaded!', 'font-size: 16px; font-weight: bold; color: #667eea;');
console.log('%cKeyboard Shortcuts:', 'font-weight: bold;');
console.log('Ctrl/Cmd + 1: Customers tab');
console.log('Ctrl/Cmd + 2: Partners tab');
console.log('ESC: Close modal');
console.log(`%cTotal Customers: ${customers.length}`, 'color: #10b981; font-weight: bold;');
console.log(`%cTotal Partners: ${deliveryPartners.length}`, 'color: #10b981; font-weight: bold;');
