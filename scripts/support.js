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
    
    // Load stats and tickets
    loadStats();
    loadTickets();
    
    // Setup tabs
    setupTabs();
});

// ============================================
// DUMMY DATA - Support Tickets
// ============================================
let tickets = [
    {
        id: 'TKT001234',
        subject: 'Order not delivered yet',
        customer: { name: 'Priya Sharma', email: 'priya@email.com', phone: '+91 98765 43210' },
        category: 'delivery',
        priority: 'high',
        status: 'open',
        orderId: 'ORD001234',
        createdDate: '2026-01-29 10:30 AM',
        updatedDate: '2026-01-29 10:30 AM',
        description: 'I ordered groceries 3 days ago but still haven\'t received them. Order ID: ORD001234. Please help!',
        conversation: [
            {
                sender: 'Priya Sharma',
                type: 'customer',
                message: 'I ordered groceries 3 days ago but still haven\'t received them. Order ID: ORD001234. Please help!',
                date: '2026-01-29 10:30 AM'
            }
        ]
    },
    {
        id: 'TKT001233',
        subject: 'Payment deducted but order not confirmed',
        customer: { name: 'Amit Patel', email: 'amit@email.com', phone: '+91 98765 43211' },
        category: 'payment',
        priority: 'urgent',
        status: 'in-progress',
        orderId: 'ORD001230',
        createdDate: '2026-01-29 09:15 AM',
        updatedDate: '2026-01-29 02:45 PM',
        description: 'Amount was deducted from my account but order is not showing in my orders list.',
        conversation: [
            {
                sender: 'Amit Patel',
                type: 'customer',
                message: 'Amount was deducted from my account but order is not showing in my orders list.',
                date: '2026-01-29 09:15 AM'
            },
            {
                sender: 'Support Admin',
                type: 'admin',
                message: 'We are looking into this issue. Can you please share your transaction ID?',
                date: '2026-01-29 11:30 AM'
            },
            {
                sender: 'Amit Patel',
                type: 'customer',
                message: 'Transaction ID: TXN789456123',
                date: '2026-01-29 02:15 PM'
            },
            {
                sender: 'Support Admin',
                type: 'admin',
                message: 'Thank you. We are processing your refund. It will be credited within 3-5 business days.',
                date: '2026-01-29 02:45 PM'
            }
        ]
    },
    {
        id: 'TKT001232',
        subject: 'Received damaged product',
        customer: { name: 'Neha Singh', email: 'neha@email.com', phone: '+91 98765 43212' },
        category: 'product',
        priority: 'medium',
        status: 'resolved',
        orderId: 'ORD001228',
        createdDate: '2026-01-28 03:20 PM',
        updatedDate: '2026-01-29 11:00 AM',
        description: 'The milk bottles I received are damaged and leaking.',
        conversation: [
            {
                sender: 'Neha Singh',
                type: 'customer',
                message: 'The milk bottles I received are damaged and leaking.',
                date: '2026-01-28 03:20 PM'
            },
            {
                sender: 'Support Admin',
                type: 'admin',
                message: 'We apologize for the inconvenience. We will arrange a replacement immediately.',
                date: '2026-01-28 04:00 PM'
            },
            {
                sender: 'Neha Singh',
                type: 'customer',
                message: 'Thank you! Received the replacement. All good now.',
                date: '2026-01-29 11:00 AM'
            }
        ]
    },
    {
        id: 'TKT001231',
        subject: 'Unable to login to my account',
        customer: { name: 'Rajesh Kumar', email: 'rajesh@email.com', phone: '+91 98765 43213' },
        category: 'account',
        priority: 'high',
        status: 'open',
        orderId: null,
        createdDate: '2026-01-29 08:45 AM',
        updatedDate: '2026-01-29 08:45 AM',
        description: 'I forgot my password and the reset link is not working.',
        conversation: [
            {
                sender: 'Rajesh Kumar',
                type: 'customer',
                message: 'I forgot my password and the reset link is not working.',
                date: '2026-01-29 08:45 AM'
            }
        ]
    },
    {
        id: 'TKT001230',
        subject: 'App keeps crashing',
        customer: { name: 'Kavita Reddy', email: 'kavita@email.com', phone: '+91 98765 43214' },
        category: 'technical',
        priority: 'medium',
        status: 'in-progress',
        orderId: null,
        createdDate: '2026-01-28 05:30 PM',
        updatedDate: '2026-01-29 10:15 AM',
        description: 'The mobile app crashes whenever I try to add items to cart.',
        conversation: [
            {
                sender: 'Kavita Reddy',
                type: 'customer',
                message: 'The mobile app crashes whenever I try to add items to cart.',
                date: '2026-01-28 05:30 PM'
            },
            {
                sender: 'Support Admin',
                type: 'admin',
                message: 'Please try clearing app cache and updating to the latest version. Let us know if the issue persists.',
                date: '2026-01-29 10:15 AM'
            }
        ]
    },
    {
        id: 'TKT001229',
        subject: 'Wrong items delivered',
        customer: { name: 'Suresh Iyer', email: 'suresh@email.com', phone: '+91 98765 43215' },
        category: 'order',
        priority: 'high',
        status: 'resolved',
        orderId: 'ORD001225',
        createdDate: '2026-01-27 11:00 AM',
        updatedDate: '2026-01-28 04:00 PM',
        description: 'I ordered apples but received oranges instead.',
        conversation: [
            {
                sender: 'Suresh Iyer',
                type: 'customer',
                message: 'I ordered apples but received oranges instead.',
                date: '2026-01-27 11:00 AM'
            },
            {
                sender: 'Support Admin',
                type: 'admin',
                message: 'We sincerely apologize. We will send the correct items today itself.',
                date: '2026-01-27 02:00 PM'
            },
            {
                sender: 'Suresh Iyer',
                type: 'customer',
                message: 'Received the correct items. Thank you!',
                date: '2026-01-28 04:00 PM'
            }
        ]
    },
    {
        id: 'TKT001228',
        subject: 'Refund not received',
        customer: { name: 'Deepa Menon', email: 'deepa@email.com', phone: '+91 98765 43216' },
        category: 'payment',
        priority: 'urgent',
        status: 'open',
        orderId: 'ORD001220',
        createdDate: '2026-01-29 01:20 PM',
        updatedDate: '2026-01-29 01:20 PM',
        description: 'My order was cancelled 10 days ago but refund is still pending.',
        conversation: [
            {
                sender: 'Deepa Menon',
                type: 'customer',
                message: 'My order was cancelled 10 days ago but refund is still pending.',
                date: '2026-01-29 01:20 PM'
            }
        ]
    },
    {
        id: 'TKT001227',
        subject: 'Delivery partner was rude',
        customer: { name: 'Arjun Nair', email: 'arjun@email.com', phone: '+91 98765 43217' },
        category: 'delivery',
        priority: 'low',
        status: 'closed',
        orderId: 'ORD001227',
        createdDate: '2026-01-26 03:45 PM',
        updatedDate: '2026-01-27 11:00 AM',
        description: 'The delivery partner who delivered my order was very rude and unprofessional.',
        conversation: [
            {
                sender: 'Arjun Nair',
                type: 'customer',
                message: 'The delivery partner who delivered my order was very rude and unprofessional.',
                date: '2026-01-26 03:45 PM'
            },
            {
                sender: 'Support Admin',
                type: 'admin',
                message: 'We apologize for this experience. We have taken necessary action against the delivery partner.',
                date: '2026-01-27 11:00 AM'
            }
        ]
    },
    {
        id: 'TKT001226',
        subject: 'Promo code not working',
        customer: { name: 'Meera Shah', email: 'meera@email.com', phone: '+91 98765 43218' },
        category: 'other',
        priority: 'low',
        status: 'resolved',
        orderId: null,
        createdDate: '2026-01-28 10:00 AM',
        updatedDate: '2026-01-28 02:30 PM',
        description: 'I tried using promo code FIRST100 but it says invalid code.',
        conversation: [
            {
                sender: 'Meera Shah',
                type: 'customer',
                message: 'I tried using promo code FIRST100 but it says invalid code.',
                date: '2026-01-28 10:00 AM'
            },
            {
                sender: 'Support Admin',
                type: 'admin',
                message: 'The promo code FIRST100 is only valid for first-time users. Since you have already placed an order, please use code SAVE50 instead.',
                date: '2026-01-28 02:30 PM'
            }
        ]
    },
    {
        id: 'TKT001225',
        subject: 'Product quality issue',
        customer: { name: 'Vikram Desai', email: 'vikram@email.com', phone: '+91 98765 43219' },
        category: 'product',
        priority: 'medium',
        status: 'in-progress',
        orderId: 'ORD001223',
        createdDate: '2026-01-29 11:30 AM',
        updatedDate: '2026-01-29 03:00 PM',
        description: 'The vegetables I received are not fresh.',
        conversation: [
            {
                sender: 'Vikram Desai',
                type: 'customer',
                message: 'The vegetables I received are not fresh.',
                date: '2026-01-29 11:30 AM'
            },
            {
                sender: 'Support Admin',
                type: 'admin',
                message: 'We apologize for the poor quality. We will arrange fresh vegetables for you right away.',
                date: '2026-01-29 03:00 PM'
            }
        ]
    }
];

// Filtered tickets
let filteredTickets = [...tickets];
let currentStatusTab = 'all';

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
    const totalTickets = tickets.length;
    const openTickets = tickets.filter(t => t.status === 'open').length;
    const resolvedTickets = tickets.filter(t => t.status === 'resolved').length;
    const urgentTickets = tickets.filter(t => t.priority === 'urgent').length;
    
    // Animate counters
    animateValue('totalTickets', 0, totalTickets, 1000);
    animateValue('openTickets', 0, openTickets, 1000);
    animateValue('resolvedTickets', 0, resolvedTickets, 1000);
    animateValue('urgentTickets', 0, urgentTickets, 1000);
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
// SETUP TABS
// ============================================
function setupTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all tabs
            tabBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked tab
            btn.classList.add('active');
            
            // Update current status tab
            currentStatusTab = btn.dataset.tab;
            
            // Apply filters
            applyFilters();
        });
    });
}

// ============================================
// LOAD TICKETS
// ============================================
function loadTickets() {
    const tableBody = document.getElementById('ticketsTableBody');
    const resultsInfo = document.getElementById('resultsInfo');
    
    if (!tableBody) return;
    
    // Simulate loading delay
    setTimeout(() => {
        tableBody.innerHTML = '';
        
        // Update results info
        if (resultsInfo) {
            resultsInfo.textContent = `Showing ${filteredTickets.length} ticket${filteredTickets.length !== 1 ? 's' : ''}`;
        }
        
        if (filteredTickets.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="8" class="loading-cell">
                        <span>No tickets found</span>
                    </td>
                </tr>
            `;
            return;
        }
        
        filteredTickets.forEach(ticket => {
            const row = createTicketRow(ticket);
            tableBody.appendChild(row);
        });
    }, 500);
}

// ============================================
// CREATE TICKET ROW
// ============================================
function createTicketRow(ticket) {
    const tr = document.createElement('tr');
    
    tr.innerHTML = `
        <td><span class="ticket-id">${ticket.id}</span></td>
        <td>
            <div><strong>${ticket.subject}</strong></div>
            <div style="color: #888; font-size: 12px;">${ticket.orderId ? 'Order: ' + ticket.orderId : 'General Query'}</div>
        </td>
        <td>
            <div><strong>${ticket.customer.name}</strong></div>
            <div style="color: #888; font-size: 12px;">${ticket.customer.phone}</div>
        </td>
        <td>${formatCategory(ticket.category)}</td>
        <td><span class="priority-badge priority-${ticket.priority}">${ticket.priority}</span></td>
        <td><span class="status-badge status-${ticket.status}">${formatStatus(ticket.status)}</span></td>
        <td>${formatDate(ticket.createdDate)}</td>
        <td>
            <div class="action-buttons">
                <button class="action-btn view-btn" data-ticket-id="${ticket.id}">View</button>
                <button class="action-btn reply-btn" data-ticket-id="${ticket.id}">Reply</button>
                <button class="action-btn update-btn" data-ticket-id="${ticket.id}">Update</button>
            </div>
        </td>
    `;
    
    // Add event listeners
    const viewBtn = tr.querySelector('.view-btn');
    const replyBtn = tr.querySelector('.reply-btn');
    const updateBtn = tr.querySelector('.update-btn');
    
    viewBtn.addEventListener('click', () => openTicketModal(ticket.id));
    replyBtn.addEventListener('click', () => openReplyModal(ticket.id));
    updateBtn.addEventListener('click', () => openStatusModal(ticket.id));
    
    return tr;
}

// ============================================
// FILTERS
// ============================================
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priorityFilter = document.getElementById('priorityFilter');
const resetFilters = document.getElementById('resetFilters');

if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
}

if (categoryFilter) {
    categoryFilter.addEventListener('change', applyFilters);
}

if (priorityFilter) {
    priorityFilter.addEventListener('change', applyFilters);
}

if (resetFilters) {
    resetFilters.addEventListener('click', () => {
        searchInput.value = '';
        categoryFilter.value = 'all';
        priorityFilter.value = 'all';
        applyFilters();
    });
}

// ============================================
// APPLY FILTERS
// ============================================
function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const categoryValue = categoryFilter.value;
    const priorityValue = priorityFilter.value;
    
    filteredTickets = tickets.filter(ticket => {
        // Search filter
        const matchesSearch = !searchTerm || 
            ticket.id.toLowerCase().includes(searchTerm) ||
            ticket.subject.toLowerCase().includes(searchTerm) ||
            ticket.customer.name.toLowerCase().includes(searchTerm);
        
        // Status tab filter
        const matchesStatus = currentStatusTab === 'all' || ticket.status === currentStatusTab;
        
        // Category filter
        const matchesCategory = categoryValue === 'all' || ticket.category === categoryValue;
        
        // Priority filter
        const matchesPriority = priorityValue === 'all' || ticket.priority === priorityValue;
        
        return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
    });
    
    loadTickets();
}

// ============================================
// TICKET DETAILS MODAL
// ============================================
const ticketModal = document.getElementById('ticketModal');
const ticketOverlay = document.getElementById('ticketOverlay');
const closeTicketModal = document.getElementById('closeTicketModal');
const ticketModalBody = document.getElementById('ticketModalBody');

function openTicketModal(ticketId) {
    const ticket = tickets.find(t => t.id === ticketId);
    
    if (!ticket) return;
    
    const conversationHTML = ticket.conversation.map(msg => `
        <div class="message-item ${msg.type === 'admin' ? 'admin-message' : ''}">
            <div class="message-header">
                <span class="message-sender">${msg.sender}</span>
                <span class="message-date">${msg.date}</span>
            </div>
            <div class="message-text">${msg.message}</div>
        </div>
    `).join('');
    
    ticketModalBody.innerHTML = `
        <div class="detail-section">
            <h3>Ticket Information</h3>
            <div class="detail-item">
                <span class="detail-label">Ticket ID:</span>
                <span class="detail-value"><strong>${ticket.id}</strong></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Subject:</span>
                <span class="detail-value">${ticket.subject}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Category:</span>
                <span class="detail-value">${formatCategory(ticket.category)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Priority:</span>
                <span class="detail-value"><span class="priority-badge priority-${ticket.priority}">${ticket.priority}</span></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Status:</span>
                <span class="detail-value"><span class="status-badge status-${ticket.status}">${formatStatus(ticket.status)}</span></span>
            </div>
            ${ticket.orderId ? `
            <div class="detail-item">
                <span class="detail-label">Related Order:</span>
                <span class="detail-value"><strong>${ticket.orderId}</strong></span>
            </div>
            ` : ''}
            <div class="detail-item">
                <span class="detail-label">Created Date:</span>
                <span class="detail-value">${ticket.createdDate}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Last Updated:</span>
                <span class="detail-value">${ticket.updatedDate}</span>
            </div>
        </div>

        <div class="detail-section">
            <h3>Customer Details</h3>
            <div class="detail-item">
                <span class="detail-label">Name:</span>
                <span class="detail-value">${ticket.customer.name}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Email:</span>
                <span class="detail-value">${ticket.customer.email}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Phone:</span>
                <span class="detail-value">${ticket.customer.phone}</span>
            </div>
        </div>

        <div class="detail-section">
            <h3>Conversation</h3>
            <div class="conversation-thread">
                ${conversationHTML}
            </div>
        </div>
    `;
    
    ticketModal.style.display = 'flex';
}

if (closeTicketModal) {
    closeTicketModal.addEventListener('click', () => {
        ticketModal.style.display = 'none';
    });
}

if (ticketOverlay) {
    ticketOverlay.addEventListener('click', () => {
        ticketModal.style.display = 'none';
    });
}

// ============================================
// REPLY MODAL
// ============================================
const replyModal = document.getElementById('replyModal');
const replyOverlay = document.getElementById('replyOverlay');
const closeReplyModal = document.getElementById('closeReplyModal');
const cancelReplyBtn = document.getElementById('cancelReplyBtn');
const replyForm = document.getElementById('replyForm');

function openReplyModal(ticketId) {
    const ticket = tickets.find(t => t.id === ticketId);
    
    if (!ticket) return;
    
    document.getElementById('replyTicketId').value = ticket.id;
    document.getElementById('replyTicketIdDisplay').value = ticket.id;
    document.getElementById('replyMessage').value = '';
    document.getElementById('replyStatus').value = '';
    
    replyModal.style.display = 'flex';
}

if (closeReplyModal) {
    closeReplyModal.addEventListener('click', closeReplyModalFunc);
}

if (replyOverlay) {
    replyOverlay.addEventListener('click', closeReplyModalFunc);
}

if (cancelReplyBtn) {
    cancelReplyBtn.addEventListener('click', closeReplyModalFunc);
}

function closeReplyModalFunc() {
    replyModal.style.display = 'none';
    replyForm.reset();
}

if (replyForm) {
    replyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const ticketId = document.getElementById('replyTicketId').value;
        const message = document.getElementById('replyMessage').value.trim();
        const newStatus = document.getElementById('replyStatus').value;
        
        const ticket = tickets.find(t => t.id === ticketId);
        
        if (ticket && message) {
            // Add reply to conversation
            const now = new Date();
            const dateStr = now.toLocaleString('en-IN', { 
                day: '2-digit', 
                month: 'short', 
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });
            
            ticket.conversation.push({
                sender: 'Support Admin',
                type: 'admin',
                message: message,
                date: dateStr
            });
            
            ticket.updatedDate = dateStr;
            
            // Update status if selected
            if (newStatus) {
                ticket.status = newStatus;
            }
            
            showToast('Reply sent successfully!', 'success');
            closeReplyModalFunc();
            loadStats();
            applyFilters();
        }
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

function openStatusModal(ticketId) {
    const ticket = tickets.find(t => t.id === ticketId);
    
    if (!ticket) return;
    
    document.getElementById('statusTicketId').value = ticket.id;
    document.getElementById('statusTicketIdDisplay').value = ticket.id;
    document.getElementById('currentStatus').value = formatStatus(ticket.status);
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
        
        const ticketId = document.getElementById('statusTicketId').value;
        const newStatus = document.getElementById('newStatus').value;
        const notes = document.getElementById('statusNotes').value;
        
        const ticket = tickets.find(t => t.id === ticketId);
        
        if (ticket && newStatus) {
            ticket.status = newStatus;
            
            const now = new Date();
            ticket.updatedDate = now.toLocaleString('en-IN', { 
                day: '2-digit', 
                month: 'short', 
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });
            
            showToast(`Ticket ${ticketId} status updated to ${formatStatus(newStatus)}!`, 'success');
            closeStatusModalFunc();
            loadStats();
            applyFilters();
        }
    });
}

// ============================================
// FORMAT FUNCTIONS
// ============================================
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
}

function formatCategory(category) {
    const categories = {
        'order': 'Order Issue',
        'payment': 'Payment Issue',
        'delivery': 'Delivery Issue',
        'product': 'Product Issue',
        'account': 'Account Issue',
        'technical': 'Technical Issue',
        'other': 'Other'
    };
    return categories[category] || category;
}

function formatStatus(status) {
    return status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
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
        ticketModal.style.display = 'none';
        replyModal.style.display = 'none';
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
console.log('%c🎫 Support & Tickets Loaded!', 'font-size: 16px; font-weight: bold; color: #667eea;');
console.log('%cKeyboard Shortcuts:', 'font-weight: bold;');
console.log('Ctrl/Cmd + F: Focus search');
console.log('ESC: Close modal');
console.log(`%cTotal Tickets: ${tickets.length}`, 'color: #10b981; font-weight: bold;');
