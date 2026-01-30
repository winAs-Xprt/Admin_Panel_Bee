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
    
    // Load categories
    loadCategories();
});

// ============================================
// DUMMY DATA - Categories with Sub-Categories
// ============================================
let categories = [
    {
        id: 1,
        name: 'Electronics',
        icon: '📱',
        status: 'active',
        subCategories: ['Mobile Phones', 'Laptops', 'Tablets', 'Headphones', 'Cameras']
    },
    {
        id: 2,
        name: 'Clothing',
        icon: '👕',
        status: 'active',
        subCategories: ['Men\'s Wear', 'Women\'s Wear', 'Kids Wear', 'Accessories']
    },
    {
        id: 3,
        name: 'Groceries',
        icon: '🛒',
        status: 'active',
        subCategories: ['Fruits', 'Vegetables', 'Dairy Products', 'Snacks', 'Beverages']
    },
    {
        id: 4,
        name: 'Home & Kitchen',
        icon: '🏠',
        status: 'active',
        subCategories: ['Furniture', 'Appliances', 'Utensils', 'Decor']
    },
    {
        id: 5,
        name: 'Books',
        icon: '📚',
        status: 'active',
        subCategories: ['Fiction', 'Non-Fiction', 'Educational', 'Comics']
    },
    {
        id: 6,
        name: 'Sports',
        icon: '⚽',
        status: 'active',
        subCategories: ['Cricket', 'Football', 'Badminton', 'Gym Equipment']
    },
    {
        id: 7,
        name: 'Beauty',
        icon: '💄',
        status: 'inactive',
        subCategories: ['Makeup', 'Skincare', 'Haircare', 'Fragrances']
    },
    {
        id: 8,
        name: 'Toys',
        icon: '🧸',
        status: 'active',
        subCategories: ['Action Figures', 'Dolls', 'Board Games', 'Educational Toys']
    },
    {
        id: 9,
        name: 'Automotive',
        icon: '🚗',
        status: 'inactive',
        subCategories: ['Car Accessories', 'Bike Accessories', 'Tools']
    },
    {
        id: 10,
        name: 'Pet Supplies',
        icon: '🐾',
        status: 'active',
        subCategories: ['Dog Food', 'Cat Food', 'Toys', 'Grooming']
    }
];

// Store original categories for filtering
let filteredCategories = [...categories];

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
// LOAD CATEGORIES
// ============================================
function loadCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    
    if (!categoriesGrid) return;
    
    // Simulate loading delay
    setTimeout(() => {
        categoriesGrid.innerHTML = '';
        
        if (filteredCategories.length === 0) {
            categoriesGrid.innerHTML = `
                <div class="loading-container">
                    <p>No categories found</p>
                </div>
            `;
            return;
        }
        
        filteredCategories.forEach(category => {
            const card = createCategoryCard(category);
            categoriesGrid.appendChild(card);
        });
    }, 500);
}

// ============================================
// CREATE CATEGORY CARD
// ============================================
function createCategoryCard(category) {
    const card = document.createElement('div');
    card.className = 'category-card';
    card.dataset.categoryId = category.id;
    
    const subCategoriesHTML = category.subCategories.length > 0
        ? category.subCategories.map(sub => `
            <span class="subcategory-tag">
                ${sub}
                <button class="remove-sub-btn" data-subcategory="${sub}">✕</button>
            </span>
        `).join('')
        : '<p class="no-subcategories">No sub-categories yet</p>';
    
    card.innerHTML = `
        <div class="category-header">
            <div class="category-info">
                <div class="category-icon">${category.icon}</div>
                <div class="category-details">
                    <h3>${category.name}</h3>
                    <span class="category-status status-${category.status}">${category.status}</span>
                </div>
            </div>
            <div class="category-actions">
                <button class="icon-btn edit-btn" title="Edit Category">✏️</button>
                <button class="icon-btn delete-btn" title="Delete Category">🗑️</button>
            </div>
        </div>
        
        <div class="subcategories-section">
            <div class="subcategories-header">
                <h4>Sub-Categories (${category.subCategories.length})</h4>
                <button class="add-sub-btn" title="Add Sub-Category">➕</button>
            </div>
            <div class="subcategories-list">
                ${subCategoriesHTML}
            </div>
        </div>
    `;
    
    // Add event listeners
    const editBtn = card.querySelector('.edit-btn');
    const deleteBtn = card.querySelector('.delete-btn');
    const addSubBtn = card.querySelector('.add-sub-btn');
    const removeSubBtns = card.querySelectorAll('.remove-sub-btn');
    
    editBtn.addEventListener('click', () => openEditModal(category.id));
    deleteBtn.addEventListener('click', () => openDeleteModal(category.id));
    addSubBtn.addEventListener('click', () => openSubCategoryModal(category.id));
    
    removeSubBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const subCategory = btn.dataset.subcategory;
            removeSubCategory(category.id, subCategory);
        });
    });
    
    return card;
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================
const searchInput = document.getElementById('searchInput');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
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
    
    filteredCategories = categories.filter(category => {
        const matchesSearch = category.name.toLowerCase().includes(searchTerm) ||
                            category.subCategories.some(sub => sub.toLowerCase().includes(searchTerm));
        
        const matchesStatus = statusValue === 'all' || category.status === statusValue;
        
        return matchesSearch && matchesStatus;
    });
    
    loadCategories();
}

// ============================================
// ADD CATEGORY BUTTON
// ============================================
const addCategoryBtn = document.getElementById('addCategoryBtn');
const categoryModal = document.getElementById('categoryModal');
const modalOverlay = document.getElementById('modalOverlay');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const categoryForm = document.getElementById('categoryForm');
const modalTitle = document.getElementById('modalTitle');

if (addCategoryBtn) {
    addCategoryBtn.addEventListener('click', () => {
        openAddModal();
    });
}

// ============================================
// OPEN ADD MODAL
// ============================================
function openAddModal() {
    modalTitle.textContent = 'Add New Category';
    document.getElementById('categoryId').value = '';
    document.getElementById('categoryName').value = '';
    document.getElementById('categoryIcon').value = '';
    document.getElementById('categoryStatus').value = 'active';
    document.getElementById('submitText').textContent = 'Save Category';
    
    categoryModal.style.display = 'flex';
}

// ============================================
// OPEN EDIT MODAL
// ============================================
function openEditModal(categoryId) {
    const category = categories.find(c => c.id === categoryId);
    
    if (!category) return;
    
    modalTitle.textContent = 'Edit Category';
    document.getElementById('categoryId').value = category.id;
    document.getElementById('categoryName').value = category.name;
    document.getElementById('categoryIcon').value = category.icon;
    document.getElementById('categoryStatus').value = category.status;
    document.getElementById('submitText').textContent = 'Update Category';
    
    categoryModal.style.display = 'flex';
}

// ============================================
// CLOSE CATEGORY MODAL
// ============================================
if (closeModal) {
    closeModal.addEventListener('click', closeCategoryModal);
}

if (modalOverlay) {
    modalOverlay.addEventListener('click', closeCategoryModal);
}

if (cancelBtn) {
    cancelBtn.addEventListener('click', closeCategoryModal);
}

function closeCategoryModal() {
    categoryModal.style.display = 'none';
    categoryForm.reset();
}

// ============================================
// SUBMIT CATEGORY FORM
// ============================================
if (categoryForm) {
    categoryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const categoryId = document.getElementById('categoryId').value;
        const categoryName = document.getElementById('categoryName').value.trim();
        const categoryIcon = document.getElementById('categoryIcon').value.trim() || '📦';
        const categoryStatus = document.getElementById('categoryStatus').value;
        
        if (!categoryName) {
            showToast('Please enter category name', 'error');
            return;
        }
        
        if (categoryId) {
            // Update existing category
            const category = categories.find(c => c.id === parseInt(categoryId));
            if (category) {
                category.name = categoryName;
                category.icon = categoryIcon;
                category.status = categoryStatus;
                showToast('Category updated successfully!', 'success');
            }
        } else {
            // Add new category
            const newCategory = {
                id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
                name: categoryName,
                icon: categoryIcon,
                status: categoryStatus,
                subCategories: []
            };
            categories.push(newCategory);
            showToast('Category added successfully!', 'success');
        }
        
        closeCategoryModal();
        applyFilters();
    });
}

// ============================================
// SUB-CATEGORY MODAL
// ============================================
const subCategoryModal = document.getElementById('subCategoryModal');
const subModalOverlay = document.getElementById('subModalOverlay');
const closeSubModal = document.getElementById('closeSubModal');
const cancelSubBtn = document.getElementById('cancelSubBtn');
const subCategoryForm = document.getElementById('subCategoryForm');

function openSubCategoryModal(categoryId) {
    const category = categories.find(c => c.id === categoryId);
    
    if (!category) return;
    
    document.getElementById('parentCategoryId').value = category.id;
    document.getElementById('parentCategoryName').value = category.name;
    document.getElementById('subCategoryName').value = '';
    
    subCategoryModal.style.display = 'flex';
}

// Close sub-category modal
if (closeSubModal) {
    closeSubModal.addEventListener('click', closeSubCategoryModal);
}

if (subModalOverlay) {
    subModalOverlay.addEventListener('click', closeSubCategoryModal);
}

if (cancelSubBtn) {
    cancelSubBtn.addEventListener('click', closeSubCategoryModal);
}

function closeSubCategoryModal() {
    subCategoryModal.style.display = 'none';
    subCategoryForm.reset();
}

// Submit sub-category form
if (subCategoryForm) {
    subCategoryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const parentCategoryId = parseInt(document.getElementById('parentCategoryId').value);
        const subCategoryName = document.getElementById('subCategoryName').value.trim();
        
        if (!subCategoryName) {
            showToast('Please enter sub-category name', 'error');
            return;
        }
        
        const category = categories.find(c => c.id === parentCategoryId);
        
        if (category) {
            // Check if sub-category already exists
            if (category.subCategories.includes(subCategoryName)) {
                showToast('Sub-category already exists!', 'error');
                return;
            }
            
            category.subCategories.push(subCategoryName);
            showToast('Sub-category added successfully!', 'success');
            closeSubCategoryModal();
            applyFilters();
        }
    });
}

// ============================================
// REMOVE SUB-CATEGORY
// ============================================
function removeSubCategory(categoryId, subCategoryName) {
    if (!confirm(`Remove "${subCategoryName}" from this category?`)) {
        return;
    }
    
    const category = categories.find(c => c.id === categoryId);
    
    if (category) {
        category.subCategories = category.subCategories.filter(sub => sub !== subCategoryName);
        showToast('Sub-category removed successfully!', 'success');
        applyFilters();
    }
}

// ============================================
// DELETE CATEGORY MODAL
// ============================================
const deleteModal = document.getElementById('deleteModal');
const deleteModalOverlay = document.getElementById('deleteModalOverlay');
const closeDeleteModal = document.getElementById('closeDeleteModal');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
const deleteMessage = document.getElementById('deleteMessage');

let categoryToDelete = null;

function openDeleteModal(categoryId) {
    const category = categories.find(c => c.id === categoryId);
    
    if (!category) return;
    
    categoryToDelete = categoryId;
    deleteMessage.textContent = `Are you sure you want to delete "${category.name}" category?`;
    deleteModal.style.display = 'flex';
}

// Close delete modal
if (closeDeleteModal) {
    closeDeleteModal.addEventListener('click', closeDeleteModalFunc);
}

if (deleteModalOverlay) {
    deleteModalOverlay.addEventListener('click', closeDeleteModalFunc);
}

if (cancelDeleteBtn) {
    cancelDeleteBtn.addEventListener('click', closeDeleteModalFunc);
}

function closeDeleteModalFunc() {
    deleteModal.style.display = 'none';
    categoryToDelete = null;
}

// Confirm delete
if (confirmDeleteBtn) {
    confirmDeleteBtn.addEventListener('click', () => {
        if (categoryToDelete) {
            categories = categories.filter(c => c.id !== categoryToDelete);
            showToast('Category deleted successfully!', 'success');
            closeDeleteModalFunc();
            applyFilters();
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
    
    // Set message
    toastMessage.textContent = message;
    
    // Set icon based on type
    if (type === 'success') {
        toastIcon.textContent = '✓';
        toast.className = 'toast success';
    } else {
        toastIcon.textContent = '⚠️';
        toast.className = 'toast error';
    }
    
    // Show toast
    toast.style.display = 'flex';
    
    // Hide after 3 seconds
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
        closeCategoryModal();
        closeSubCategoryModal();
        closeDeleteModalFunc();
        if (userDropdown) {
            userDropdown.style.display = 'none';
        }
    }
    
    // Ctrl/Cmd + N: Add new category
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        openAddModal();
    }
});

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c📁 Category Management Loaded!', 'font-size: 16px; font-weight: bold; color: #667eea;');
console.log('%cKeyboard Shortcuts:', 'font-weight: bold;');
console.log('Ctrl/Cmd + K: Focus search');
console.log('Ctrl/Cmd + N: Add new category');
console.log('ESC: Close modal');
console.log(`%cTotal Categories: ${categories.length}`, 'color: #10b981; font-weight: bold;');
