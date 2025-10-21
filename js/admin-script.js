// =======================================================
// js/admin-script.js
// Xử lý logic Admin (Products, Users, Orders) - Dùng Local Storage mô phỏng
// =======================================================

// --- KHỞI TẠO DỮ LIỆU MẪU ---
let products = JSON.parse(localStorage.getItem('admin_products')) || [
    { id: 'SP001', name: 'Nhà Giả Kim', category: 'Văn Học', price: 120000, stock: 150, profit_margin: 0.5 },
    { id: 'SP002', name: 'Cha Giàu Cha Nghèo', category: 'Kinh Tế', price: 155000, stock: 80, profit_margin: 0.5 }
];

let users = JSON.parse(localStorage.getItem('admin_users')) || [
    { id: 'KH001', name: 'Nguyễn Văn A', email: 'a@example.com', phone: '0901234567', status: 'active' },
    { id: 'KH002', name: 'Trần Thị B', email: 'b@example.com', phone: '0919876543', status: 'locked' }
];

let orders = JSON.parse(localStorage.getItem('admin_orders')) || [
    { id: 'DH1007', customer: 'Lê Thị C', date: '2025-10-20', total: 850000, status: 'Mới đặt' },
    { id: 'DH1006', customer: 'Nguyễn Văn D', date: '2025-10-19', total: 300000, status: 'Đã xử lý' }
];

function saveProducts() { localStorage.setItem('admin_products', JSON.stringify(products)); }
function saveUsers() { localStorage.setItem('admin_users', JSON.stringify(users)); }
function saveOrders() { localStorage.setItem('admin_orders', JSON.stringify(orders)); }

function formatCurrency(price) { return price.toLocaleString('vi-VN') + 'đ'; }
function getBadgeClass(status) {
    if (status === 'active') return 'bg-success';
    if (status === 'locked') return 'bg-danger';
    if (status === 'Mới đặt') return 'bg-danger';
    if (status === 'Đã xử lý') return 'bg-warning text-dark';
    if (status === 'Đã giao') return 'bg-success';
    return 'bg-secondary';
}

// --- LOGIC CHUNG KHI TẢI TRANG ---
document.addEventListener('DOMContentLoaded', () => {
    // Chỉ render các bảng nếu đang ở trang tương ứng
    if (document.getElementById('products-table-body')) renderProducts();
    if (document.getElementById('users-table-body')) renderUsers();
    if (document.getElementById('orders-table-body')) renderOrders();

    // Thiết lập lắng nghe sự kiện cho các form
    setupProductForm();
    setupUserForm();
    setupOrderUpdate();
});

// =======================================================
// --- LOGIC SẢN PHẨM ---
// =======================================================

function renderProducts() {
    const tableBody = document.getElementById('products-table-body');
    if (!tableBody) return; 
    tableBody.innerHTML = ''; 

    products.forEach(product => {
        const row = tableBody.insertRow();
        const statusClass = product.stock < 50 ? 'text-danger fw-bold' : ''; 
        
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${formatCurrency(product.price)}</td>
            <td class="${statusClass}">${product.stock}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editProduct('${product.id}')">Sửa</button>
                <button class="btn btn-sm btn-danger" onclick="deleteProduct('${product.id}')">Ẩn</button>
            </td>
        `;
    });
}

function setupProductForm() {
    const addForm = document.getElementById('add-product-form');
    if (addForm) {
        addForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('product-name').value;
            const category = document.getElementById('product-category').value;
            const priceImport = parseInt(document.getElementById('product-price-import').value);
            const stockInitial = parseInt(document.getElementById('product-stock-initial').value);
            
            // Giả sử Tỉ lệ lợi nhuận mặc định là 50%
            const profitMargin = 0.5;
            const sellingPrice = priceImport * (1 + profitMargin);

            const newId = 'SP' + (products.length + 1).toString().padStart(3, '0');

            const newProduct = {
                id: newId,
                name: name,
                category: category,
                price: sellingPrice,
                stock: stockInitial,
                profit_margin: profitMargin
            };

            products.push(newProduct);
            saveProducts();
            renderProducts();

            // Đóng Modal
            const modalElement = document.getElementById('addProductModal');
            if (modalElement) {
                const modal = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
                modal.hide();
            }
            addForm.reset();
            alert('Thêm sản phẩm thành công!');
        });
    }
}

function deleteProduct(productId) {
    if (confirm(`Bạn có chắc chắn muốn xóa/ẩn sản phẩm ${productId} này không? (Mô phỏng)`)) {
        products = products.filter(p => p.id !== productId);
        saveProducts(); 
        renderProducts(); 
    }
}

function editProduct(productId) {
    alert(`Mô phỏng: Mở form chỉnh sửa cho sản phẩm ${productId}.`);
}

// =======================================================
// --- LOGIC NGƯỜI DÙNG ---
// =======================================================

function renderUsers() {
    const tableBody = document.getElementById('users-table-body');
    if (!tableBody) return; 
    tableBody.innerHTML = ''; 

    users.forEach(user => {
        const statusText = user.status === 'active' ? 'Hoạt động' : 'Đã khóa';
        const statusBadge = getBadgeClass(user.status);
        
        row = tableBody.insertRow();
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td><span class="badge ${statusBadge}">${statusText}</span></td>
            <td>
                <button class="btn btn-sm btn-info" onclick="resetPassword('${user.id}')">Reset Mật khẩu</button>
                <button class="btn btn-sm btn-${user.status === 'active' ? 'danger' : 'success'}" onclick="toggleUserStatus('${user.id}')">
                    ${user.status === 'active' ? 'Khóa' : 'Mở khóa'}
                </button>
            </td>
        `;
    });
}

function setupUserForm() {
    // Hiện tại không có form thêm, chỉ có chức năng thao tác
}

function resetPassword(userId) {
    alert(`Mô phỏng: Đã reset mật khẩu cho khách hàng ${userId}.`);
}

function toggleUserStatus(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
        user.status = user.status === 'active' ? 'locked' : 'active';
        saveUsers();
        renderUsers();
        alert(`Trạng thái của khách hàng ${userId} đã được cập nhật.`);
    }
}

// =======================================================
// --- LOGIC ĐƠN HÀNG ---
// =======================================================

function renderOrders() {
    const tableBody = document.getElementById('orders-table-body');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    orders.forEach(order => {
        const statusBadge = getBadgeClass(order.status);
        
        row = tableBody.insertRow();
        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.date}</td>
            <td>${formatCurrency(order.total)}</td>
            <td><span class="badge ${statusBadge}">${order.status}</span></td>
            <td>
                <button class="btn btn-sm btn-info" onclick="viewOrder('${order.id}')" data-bs-toggle="modal" data-bs-target="#orderDetailModal">Xem</button>
                <button class="btn btn-sm btn-primary" onclick="updateOrderStatus('${order.id}')">Cập nhật</button>
            </td>
        `;
    });
}

function setupOrderUpdate() {
    // Không có form submit, chỉ xử lý qua hàm
}

function viewOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        document.getElementById('order-detail-title').textContent = `Chi tiết Đơn hàng: ${orderId}`;
        document.getElementById('detail-customer').textContent = order.customer;
        document.getElementById('detail-total').textContent = formatCurrency(order.total);
        
        const statusSelect = document.getElementById('detail-status-update');
        statusSelect.value = order.status;
        statusSelect.onchange = () => {
            document.getElementById('save-order-status').onclick = () => {
                order.status = statusSelect.value;
                saveOrders();
                renderOrders();
                // Đóng modal sau khi lưu
                const modalElement = document.getElementById('orderDetailModal');
                const modal = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
                modal.hide();
                alert(`Đã cập nhật trạng thái đơn hàng ${orderId} thành ${order.status}`);
            };
        };
    }
}

function updateOrderStatus(orderId) {
    viewOrder(orderId); // Tái sử dụng hàm xem chi tiết để mở modal cập nhật
}