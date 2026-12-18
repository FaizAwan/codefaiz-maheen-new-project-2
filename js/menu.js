/**
 * Load menu items from localStorage and render them grouped by category.
 */
function loadMenu() {
    const menuList = document.getElementById('menu-list');
    const items = JSON.parse(localStorage.getItem('foodMenu')) || [];

    if (items.length === 0) {
        menuList.innerHTML = '<li>No items available.</li>';
        return;
    }

    // Group items by category
    const groups = {};
    items.forEach(item => {
        const cat = item.category || 'Other';
        if (!groups[cat]) groups[cat] = [];
        groups[cat].push(item);
    });

    // Build HTML
    menuList.innerHTML = '';
    Object.keys(groups).sort().forEach(category => {
        const headerLi = document.createElement('li');
        headerLi.style.fontWeight = 'bold';
        headerLi.textContent = category;
        menuList.appendChild(headerLi);

        groups[category].forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${item.name} - ₹${item.price.toFixed(2)}`;
            li.style.paddingLeft = '1rem';
            menuList.appendChild(li);
        });
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', loadMenu);