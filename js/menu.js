/**
 * Load menu items from localStorage and render them.
 */
function loadMenu() {
    const menuList = document.getElementById('menu-list');
    const items = JSON.parse(localStorage.getItem('foodMenu')) || [];

    if (items.length === 0) {
        menuList.innerHTML = '<li>No items available.</li>';
        return;
    }

    menuList.innerHTML = '';
    items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - ₹${item.price.toFixed(2)}`;
        menuList.appendChild(li);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', loadMenu);