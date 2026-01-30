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
    
    // Set default date filters (last 30 days)
    setDefaultDateFilters();
    
    // Load stats and orders
    loadStats();
    loadOrders();
});

// ============================================
// DUMMY DATA - Orders
// ============================================
let orders = [
    {
        id: 'ORD001234',
        customer: { name: 'Priya Sharma', phone: '+91 98765 43210', address: '123, MG Road, Chennai' },
        vendor: { name: 'Fresh Fruits Co.', phone: '+91 98765 00001' },
        items: [
            { name: 'Apple', quantity: 2, price: 60 },
            { name: 'Orange', quantity: 1, price: 50 }
        ],
        subtotal: 170,
        tax: 8.5,
        delivery: 40,
        total: 218.5,
        status: 'delivered',
        orderDate: '2026-01-25 10:30 AM',
        deliveryPartner: 'Suresh Reddy',
        paymentMethod: 'UPI',
        timeline: [
            { status: 'Ordered', date: '2026-01-25 10:30 AM' },
            { status: 'Processing', date: '2026-01-25 11:00 AM' },
            { status: 'Shipped', date: '2026-01-25 02:30 PM' },
            { status: 'Delivered', date: '2026-01-25 06:00 PM' }
        ]
    },
    {
        id: 'ORD001233',
        customer: { name: 'Amit Patel', phone: '+91 98765 43211', address: '456, Anna Nagar, Chennai' },
        vendor: { name: 'Green Groceries', phone: '+91 98765 00002' },
        items: [
            { name: 'Tomato', quantity: 3, price: 30 },
            { name: 'Potato', quantity: 5, price: 25 },
            { name: 'Onion', quantity: 2, price: 20 }
        ],
        subtotal: 255,
        tax: 12.75,
        delivery: 30,
        total: 297.75,
        status: 'shipped',
        orderDate: '2026-01-28 09:15 AM',
        deliveryPartner: 'Ramesh Kumar',
        paymentMethod: 'Card',
        timeline: [
            { status: 'Ordered', date: '2026-01-28 09:15 AM' },
            { status: 'Processing', date: '2026-01-28 10:00 AM' },
            { status: 'Shipped', date: '2026-01-28 03:00 PM' }
        ]
    },
    {
        id: 'ORD001232',
        customer: { name: 'Neha Singh', phone: '+91 98765 43212', address: '789, T Nagar, Chennai' },
        vendor: { name: 'Dairy Delights', phone: '+91 98765 00003' },
        items: [
            { name: 'Milk', quantity: 2, price: 60 },
            { name: 'Curd', quantity: 1, price: 40 },
            { name: 'Butter', quantity: 1, price: 55 }
        ],
        subtotal: 215,
        tax: 10.75,
        delivery: 25,
        total: 250.75,
        status: 'processing',
        orderDate: '2026-01-29 11:45 AM',
        deliveryPartner: 'Mohammed Ali',
        paymentMethod: 'COD',
        timeline: [
            { status: 'Ordered', date: '2026-01-29 11:45 AM' },
            { status: 'Processing', date: '2026-01-29 12:30 PM' }
        ]
    },
    {
        id: 'ORD001231',
        customer: { name: 'Rajesh Kumar', phone: '+91 98765 43213', address: '321, Velachery, Chennai' },
        vendor: { name: 'Spice World', phone: '+91 98765 00004' },
        items: [
            { name: 'Turmeric Powder', quantity: 1, price: 120 },
            { name: 'Chilli Powder', quantity: 2, price: 100 },
            { name: 'Coriander Powder', quantity: 1, price: 80 }
        ],
        subtotal: 400,
        tax: 20,
        delivery: 50,
        total: 470,
        status: 'pending',
        orderDate: '2026-01-29 02:20 PM',
        deliveryPartner: null,
        paymentMethod: 'UPI',
        timeline: [
            { status: 'Ordered', date: '2026-01-29 02:20 PM' }
        ]
    },
    {
        id: 'ORD001230',
        customer: { name: 'Kavita Reddy', phone: '+91 98765 43214', address: '654, Adyar, Chennai' },
        vendor: { name: 'Fresh Fruits Co.', phone: '+91 98765 00001' },
        items: [
            { name: 'Mango', quantity: 3, price: 80 },
            { name: 'Banana', quantity: 2, price: 40 }
        ],
        subtotal: 320,
        tax: 16,
        delivery: 35,
        total: 371,
        status: 'delivered',
        orderDate: '2026-01-24 08:00 AM',
        deliveryPartner: 'Suresh Reddy',
        paymentMethod: 'Card',
        timeline: [
            { status: 'Ordered', date: '2026-01-24 08:00 AM' },
            { status: 'Processing', date: '2026-01-24 09:00 AM' },
            { status: 'Shipped', date: '2026-01-24 01:00 PM' },
            { status: 'Delivered', date: '2026-01-24 05:30 PM' }
        ]
    },
    {
        id: 'ORD001229',
        customer: { name: 'Suresh Iyer', phone: '+91 98765 43215', address: '987, Besant Nagar, Chennai' },
        vendor: { name: 'Organic Foods', phone: '+91 98765 00005' },
        items: [
            { name: 'Brown Rice', quantity: 5, price: 100 },
            { name: 'Quinoa', quantity: 1, price: 200 }
        ],
        subtotal: 700,
        tax: 35,
        delivery: 60,
        total: 795,
        status: 'cancelled',
        orderDate: '2026-01-27 04:00 PM',
        deliveryPartner: null,
        paymentMethod: 'UPI',
        timeline: [
            { status: 'Ordered', date: '2026-01-27 04:00 PM' },
            { status: 'Processing', date: '2026-01-27 04:30 PM' },
            { status: 'Cancelled', date: '2026-01-27 05:00 PM' }
        ]
    },
    {
        id: 'ORD001228',
        customer: { name: 'Deepa Menon', phone: '+91 98765 43216', address: '159, Mylapore, Chennai' },
        vendor: { name: 'Green Groceries', phone: '+91 98765 00002' },
        items: [
            { name: 'Carrot', quantity: 2, price: 40 },
            { name: 'Beans', quantity: 1, price: 50 }
        ],
        subtotal: 130,
        tax: 6.5,
        delivery: 30,
        total: 166.5,
        status: 'delivered',
        orderDate: '2026-01-23 12:30 PM',
        deliveryPartner: 'Ramesh Kumar',
        paymentMethod: 'COD',
        timeline: [
            { status: 'Ordered', date: '2026-01-23 12:30 PM' },
            { status: 'Processing', date: '2026-01-23 01:00 PM' },
            { status: 'Shipped', date: '2026-01-23 03:30 PM' },
            { status: 'Delivered', date: '2026-01-23 07:00 PM' }
        ]
    },
    {
        id: 'ORD001227',
        customer: { name: 'Arjun Nair', phone: '+91 98765 43217', address: '753, Nungambakkam, Chennai' },
        vendor: { name: 'Dairy Delights', phone: '+91 98765 00003' },
        items: [
            { name: 'Cheese', quantity: 1, price: 120 },
            { name: 'Paneer', quantity: 2, price: 80 }
        ],
        subtotal: 280,
        tax: 14,
        delivery: 25,
        total: 319,
        status: 'shipped',
        orderDate: '2026-01-28 03:45 PM',
        deliveryPartner: 'Karthik Subramanian',
        paymentMethod: 'UPI',
        timeline: [
            { status: 'Ordered', date: '2026-01-28 03:45 PM' },
            { status: 'Processing', date: '2026-01-28 04:30 PM' },
            { status: 'Shipped', date: '2026-01-28 07:00 PM' }
        ]
    },
    {
        id: 'ORD001226',
        customer: { name: 'Meera Shah', phone: '+91 98765 43218', address: '852, Porur, Chennai' },
        vendor: { name: 'Tech Electronics', phone: '+91 98765 00006' },
        items: [
            { name: 'Mobile Phone', quantity: 1, price: 15000 }
        ],
        subtotal: 15000,
        tax: 750,
        delivery: 0,
        total: 15750,
        status: 'processing',
        orderDate: '2026-01-29 10:00 AM',
        deliveryPartner: 'Mohammed Ali',
        paymentMethod: 'Card',
        timeline: [
            { status: 'Ordered', date: '2026-01-29 10:00 AM' },
            { status: 'Processing', date: '2026-01-29 11:00 AM' }
        ]
    },
    {
        id: 'ORD001225',
        customer: { name: 'Vikram Desai', phone: '+91 98765 43219', address: '369, Tambaram, Chennai' },
        vendor: { name: 'Book Paradise', phone: '+91 98765 00007' },
        items: [
            { name: 'Fiction Book Set', quantity: 1, price: 500 },
            { name: 'Educational Books', quantity: 3, price: 300 }
        ],
        subtotal: 1400,
        tax: 70,
        delivery: 40,
        total: 1510,
        status: 'pending',
        orderDate: '2026-01-29 05:30 PM',
        deliveryPartner: null,
        paymentMethod: 'COD',
        timeline: [
            { status: 'Ordered', date: '2026-01-29 05:30 PM' }
        ]
    },
    {
        id: 'ORD001224',
        customer: { name: 'Sanjay Gupta', phone: '+91 98765 43220', address: '147, Guindy, Chennai' },
        vendor: { name: 'Fresh Fruits Co.', phone: '+91 98765 00001' },
        items: [
            { name: 'Grapes', quantity: 2, price: 100 },
            { name: 'Watermelon', quantity: 1, price: 150 }
        ],
        subtotal: 350,
        tax: 17.5,
        delivery: 35,
        total: 402.5,
        status: 'delivered',
        orderDate: '2026-01-26 07:00 AM',
        deliveryPartner: 'Manoj Kumar',
        paymentMethod: 'UPI',
        timeline: [
            { status: 'Ordered', date: '2026-01-26 07:00 AM' },
            { status: 'Processing', date: '2026-01-26 08:00 AM' },
            { status: 'Shipped', date: '2026-01-26 11:00 AM' },
            { status: 'Delivered', date: '2026-01-26 03:00 PM' }
        ]
    },
    {
        id: 'ORD001223',
        customer: { name: 'Lakshmi Rao', phone: '+91 98765 43221', address: '258, Perungudi, Chennai' },
        vendor: { name: 'Spice World', phone: '+91 98765 00004' },
        items: [
            { name: 'Garam Masala', quantity: 2, price: 90 },
            { name: 'Cumin Seeds', quantity: 1, price: 60 }
        ],
        subtotal: 240,
        tax: 12,
        delivery: 30,
        total: 282,
        status: 'cancelled',
        orderDate: '2026-01-28 01:00 PM',
        deliveryPartner: null,
        paymentMethod: 'Card',
        timeline: [
            { status: 'Ordered', date: '2026-01-28 01:00 PM' },
            { status: 'Cancelled', date: '2026-01-28 01:30 PM' }
        ]
    }
];

// Filtered orders and pagination
let filteredOrders = [...orders];
let currentPage = 1;
const ordersPerPage = 10;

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
// SET DEFAULT DATE FILTERS
// ============================================
function setDefaultDateFilters() {
    const today = new Date();
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 30);
    
    const dateFrom = document.getElementById('dateFrom');
    const dateTo = document.getElementById('dateTo');
    
    if (dateFrom) {
        dateFrom.value = thirtyDaysAgo.toISOString().split('T')[0];
    }
    
    if (dateTo) {
        dateTo.value = today.toISOString().split('T')[0];
    }
}

// ============================================
// LOAD STATS
// ============================================
function loadStats() {
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const deliveredOrders = orders.filter(o => o.status === 'delivered').length;
    const cancelledOrders = orders.filter(o => o.status === 'cancelled').length;
    
    // Animate counters
    animateValue('totalOrders', 0, totalOrders, 1000);
    animateValue('pendingOrders', 0, pendingOrders, 1000);
    animateValue('deliveredOrders', 0, deliveredOrders, 1000);
    animateValue('cancelledOrders', 0, cancelledOrders, 1000);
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
// LOAD ORDERS
// ============================================
function loadOrders() {
    const tableBody = document.getElementById('ordersTableBody');
    const resultsInfo = document.getElementById('resultsInfo');
    
    if (!tableBody) return;
    
    // Simulate loading delay
    setTimeout(() => {
        tableBody.innerHTML = '';
        
        // Update results info
        if (resultsInfo) {
            resultsInfo.textContent = `Showing ${filteredOrders.length} order${filteredOrders.length !== 1 ? 's' : ''}`;
        }
        
        if (filteredOrders.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="8" class="loading-cell">
                        <span>No orders found</span>
                    </td>
                </tr>
            `;
            updatePagination();
            return;
        }
        
        // Calculate pagination
        const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
        const startIndex = (currentPage - 1) * ordersPerPage;
        const endIndex = startIndex + ordersPerPage;
        const ordersToDisplay = filteredOrders.slice(startIndex, endIndex);
        
        ordersToDisplay.forEach(order => {
            const row = createOrderRow(order);
            tableBody.appendChild(row);
        });
        
        updatePagination();
    }, 500);
}

// ============================================
// CREATE ORDER ROW
// ============================================
function createOrderRow(order) {
    const tr = document.createElement('tr');
    
    const itemsCount = order.items.length;
    const itemsText = itemsCount === 1 ? '1 item' : `${itemsCount} items`;
    
    tr.innerHTML = `
        <td><span class="order-id">${order.id}</span></td>
        <td>
            <div><strong>${order.customer.name}</strong></div>
            <div style="color: #888; font-size: 12px;">${order.customer.phone}</div>
        </td>
        <td>${order.vendor.name}</td>
        <td>${itemsText}</td>
        <td><strong>₹${order.total.toFixed(2)}</strong></td>
        <td><span class="status-badge status-${order.status}">${order.status}</span></td>
        <td>${formatDate(order.orderDate)}</td>
        <td>
            <div class="action-buttons">
                <button class="action-btn view-btn" data-order-id="${order.id}">View</button>
                <button class="action-btn update-btn" data-order-id="${order.id}">Update</button>
            </div>
        </td>
    `;
    
    // Add event listeners
    const viewBtn = tr.querySelector('.view-btn');
    const updateBtn = tr.querySelector('.update-btn');
    
    viewBtn.addEventListener('click', () => openOrderModal(order.id));
    updateBtn.addEventListener('click', () => openStatusModal(order.id));
    
    return tr;
}

// ============================================
// FILTERS
// ============================================
const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');
const dateFrom = document.getElementById('dateFrom');
const dateTo = document.getElementById('dateTo');
const resetFilters = document.getElementById('resetFilters');

if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
}

if (statusFilter) {
    statusFilter.addEventListener('change', applyFilters);
}

if (dateFrom) {
    dateFrom.addEventListener('change', applyFilters);
}

if (dateTo) {
    dateTo.addEventListener('change', applyFilters);
}

if (resetFilters) {
    resetFilters.addEventListener('click', () => {
        searchInput.value = '';
        statusFilter.value = 'all';
        setDefaultDateFilters();
        applyFilters();
    });
}

// ============================================
// APPLY FILTERS
// ============================================
function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const statusValue = statusFilter.value;
    const dateFromValue = dateFrom.value;
    const dateToValue = dateTo.value;
    
    filteredOrders = orders.filter(order => {
        // Search filter
        const matchesSearch = !searchTerm || 
            order.id.toLowerCase().includes(searchTerm) ||
            order.customer.name.toLowerCase().includes(searchTerm) ||
            order.vendor.name.toLowerCase().includes(searchTerm);
        
        // Status filter
        const matchesStatus = statusValue === 'all' || order.status === statusValue;
        
        // Date filter
        let matchesDate = true;
        if (dateFromValue || dateToValue) {
            const orderDate = new Date(order.orderDate);
            
            if (dateFromValue) {
                const fromDate = new Date(dateFromValue);
                fromDate.setHours(0, 0, 0, 0);
                if (orderDate < fromDate) matchesDate = false;
            }
            
            if (dateToValue) {
                const toDate = new Date(dateToValue);
                toDate.setHours(23, 59, 59, 999);
                if (orderDate > toDate) matchesDate = false;
            }
        }
        
        return matchesSearch && matchesStatus && matchesDate;
    });
    
    currentPage = 1; // Reset to first page
    loadOrders();
}

// ============================================
// PAGINATION
// ============================================
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const pageInfo = document.getElementById('pageInfo');

if (prevPageBtn) {
    prevPageBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            loadOrders();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

if (nextPageBtn) {
    nextPageBtn.addEventListener('click', () => {
        const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            loadOrders();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

function updatePagination() {
    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
    
    if (pageInfo) {
        pageInfo.textContent = `Page ${currentPage} of ${totalPages || 1}`;
    }
    
    if (prevPageBtn) {
        prevPageBtn.disabled = currentPage === 1;
    }
    
    if (nextPageBtn) {
        nextPageBtn.disabled = currentPage >= totalPages || totalPages === 0;
    }
}

// ============================================
// ORDER DETAILS MODAL
// ============================================
const orderModal = document.getElementById('orderModal');
const orderOverlay = document.getElementById('orderOverlay');
const closeOrderModal = document.getElementById('closeOrderModal');
const orderModalBody = document.getElementById('orderModalBody');

function openOrderModal(orderId) {
    const order = orders.find(o => o.id === orderId);
    
    if (!order) return;
    
    const itemsHTML = order.items.map(item => `
        <tr>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>₹${item.price.toFixed(2)}</td>
            <td><strong>₹${(item.quantity * item.price).toFixed(2)}</strong></td>
        </tr>
    `).join('');
    
    const timelineHTML = order.timeline.map(event => `
        <div class="timeline-item">
            <div class="timeline-dot">✓</div>
            <div class="timeline-content">
                <div class="timeline-status">${event.status}</div>
                <div class="timeline-date">${event.date}</div>
            </div>
        </div>
    `).join('');
    
    orderModalBody.innerHTML = `
        <div class="detail-section">
            <h3>Order Information</h3>
            <div class="detail-item">
                <span class="detail-label">Order ID:</span>
                <span class="detail-value"><strong>${order.id}</strong></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Order Date:</span>
                <span class="detail-value">${order.orderDate}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Status:</span>
                <span class="detail-value"><span class="status-badge status-${order.status}">${order.status}</span></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Payment Method:</span>
                <span class="detail-value">${order.paymentMethod}</span>
            </div>
        </div>

        <div class="detail-section">
            <h3>Customer Details</h3>
            <div class="detail-item">
                <span class="detail-label">Name:</span>
                <span class="detail-value">${order.customer.name}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Phone:</span>
                <span class="detail-value">${order.customer.phone}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Delivery Address:</span>
                <span class="detail-value">${order.customer.address}</span>
            </div>
        </div>

        <div class="detail-section">
            <h3>Vendor Details</h3>
            <div class="detail-item">
                <span class="detail-label">Vendor Name:</span>
                <span class="detail-value">${order.vendor.name}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Vendor Phone:</span>
                <span class="detail-value">${order.vendor.phone}</span>
            </div>
            ${order.deliveryPartner ? `
            <div class="detail-item">
                <span class="detail-label">Delivery Partner:</span>
                <span class="detail-value">${order.deliveryPartner}</span>
            </div>
            ` : ''}
        </div>

        <div class="detail-section">
            <h3>Order Items</h3>
            <table class="items-table">
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Qty</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsHTML}
                </tbody>
            </table>
        </div>

        <div class="detail-section">
            <h3>Payment Summary</h3>
            <div class="detail-item">
                <span class="detail-label">Subtotal:</span>
                <span class="detail-value">₹${order.subtotal.toFixed(2)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Tax:</span>
                <span class="detail-value">₹${order.tax.toFixed(2)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Delivery Charges:</span>
                <span class="detail-value">₹${order.delivery.toFixed(2)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label"><strong>Total Amount:</strong></span>
                <span class="detail-value"><strong style="color: #10b981; font-size: 18px;">₹${order.total.toFixed(2)}</strong></span>
            </div>
        </div>

        <div class="detail-section">
            <h3>Order Timeline</h3>
            <div class="timeline">
                ${timelineHTML}
            </div>
        </div>
    `;
    
    orderModal.style.display = 'flex';
}

if (closeOrderModal) {
    closeOrderModal.addEventListener('click', () => {
        orderModal.style.display = 'none';
    });
}

if (orderOverlay) {
    orderOverlay.addEventListener('click', () => {
        orderModal.style.display = 'none';
    });
}

// ============================================
// UPDATE STATUS MODAL
// ============================================
const statusModal = document.getElementById('statusModal');
const statusOverlay = document.getElementById('statusOverlay');
const closeStatusModal = document.getElementById('closeStatusModal');
const cancelStatusBtn = document.getElementById('cancelStatusBtn');
const statusForm = document.getElementById('statusForm');

function openStatusModal(orderId) {
    const order = orders.find(o => o.id === orderId);
    
    if (!order) return;
    
    document.getElementById('statusOrderId').value = order.id;
    document.getElementById('statusOrderIdDisplay').value = order.id;
    document.getElementById('currentStatus').value = order.status;
    document.getElementById('newStatus').value = '';
    document.getElementById('statusNotes').value = '';
    
    statusModal.style.display = 'flex';
}

if (closeStatusModal) {
    closeStatusModal.addEventListener('click', closeStatusModalFunc);
}

if (statusOverlay) {
    statusOverlay.addEventListener('click', closeStatusModalFunc);
}

if (cancelStatusBtn) {
    cancelStatusBtn.addEventListener('click', closeStatusModalFunc);
}

function closeStatusModalFunc() {
    statusModal.style.display = 'none';
    statusForm.reset();
}

if (statusForm) {
    statusForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const orderId = document.getElementById('statusOrderId').value;
        const newStatus = document.getElementById('newStatus').value;
        const notes = document.getElementById('statusNotes').value;
        
        const order = orders.find(o => o.id === orderId);
        
        if (order && newStatus) {
            order.status = newStatus;
            
            // Add to timeline
            const now = new Date();
            const dateStr = now.toLocaleString('en-IN', { 
                day: '2-digit', 
                month: 'short', 
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });
            
            order.timeline.push({
                status: newStatus.charAt(0).toUpperCase() + newStatus.slice(1),
                date: dateStr
            });
            
            showToast(`Order ${orderId} status updated to ${newStatus}!`, 'success');
            closeStatusModalFunc();
            loadStats();
            applyFilters();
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
        orderModal.style.display = 'none';
        statusModal.style.display = 'none';
        if (userDropdown) {
            userDropdown.style.display = 'none';
        }
    }
    
    // Ctrl/Cmd + F: Focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        searchInput.focus();
    }
});

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c📦 Order Management Loaded!', 'font-size: 16px; font-weight: bold; color: #667eea;');
console.log('%cKeyboard Shortcuts:', 'font-weight: bold;');
console.log('Ctrl/Cmd + F: Focus search');
console.log('ESC: Close modal');
console.log(`%cTotal Orders: ${orders.length}`, 'color: #10b981; font-weight: bold;');
