/* Load menu items from localStorage and display them */
function loadMenu() {
    const list = document.getElementById('menu-list');
    list.innerHTML = '';
    const menu = JSON.parse(localStorage.getItem('foodMenu')) || [];

    if (menu.length === 0) {
        list.innerHTML = '<li>No items available. Please check back later.</li>';
        return;
    }

    menu.forEach(item => {
        const li = document.createElement('li');
        li.className = 'menu-item';

        const img = document.createElement('img');
        img.src = item.image || 'https://via.placeholder.com/150';
        img.alt = item.name;
        img.className = 'menu-thumb';

        const name = document.createElement('h3');
        name.textContent = item.name;

        const price = document.createElement('p');
        price.textContent = `$${item.price.toFixed(2)}`;

        const cat = document.createElement('p');
        cat.className = 'category';
        cat.textContent = item.category;

        li.appendChild(img);
        li.appendChild(name);
        li.appendChild(price);
        li.appendChild(cat);
        list.appendChild(li);
    });
}

/* Run on page load */
document.addEventListener('DOMContentLoaded', loadMenu);