/**
 * Admin panel script.
 * Allows adding, editing, and deleting menu items.
 * Data is persisted in localStorage under the key 'foodMenu'.
 */

const form = document.getElementById('item-form');
const nameInput = document.getElementById('item-name');
const priceInput = document.getElementById('item-price');
const categorySelect = document.getElementById('item-category');
const hiddenId = document.getElementById('item-id');
const listEl = document.getElementById('admin-list');

/**
 * Retrieve menu array from storage (or empty array).
 */
function getMenu() {
    return JSON.parse(localStorage.getItem('foodMenu')) || [];
}

/**
 * Save menu array to storage.
 */
function setMenu(menu) {
    localStorage.setItem('foodMenu', JSON.stringify(menu));
}

/**
 * Render the list of items with Edit/Delete buttons.
 */
function renderList() {
    const menu = getMenu();
    listEl.innerHTML = '';

    if (menu.length === 0) {
        listEl.innerHTML = '<li>No items added yet.</li>';
        return;
    }

    menu.forEach(item => {
        const li = document.createElement('li');

        const text = document.createElement('span');
        text.textContent = `${item.name} - ₹${item.price.toFixed(2)} (${item.category})`;
        li.appendChild(text);

        const btnEdit = document.createElement('button');
        btnEdit.textContent = 'Edit';
        btnEdit.style.marginLeft = '0.8rem';
        btnEdit.addEventListener('click', () => editItem(item.id));
        li.appendChild(btnEdit);

        const btnDel = document.createElement('button');
        btnDel.textContent = 'Delete';
        btnDel.style.marginLeft = '0.5rem';
        btnDel.addEventListener('click', () => deleteItem(item.id));
        li.appendChild(btnDel);

        listEl.appendChild(li);
    });
}

/**
 * Reset form fields.
 */
function resetForm() {
    hiddenId.value = '';
    nameInput.value = '';
    priceInput.value = '';
    categorySelect.value = '';
}

/**
 * Add a new item or update existing one.
 */
form.addEventListener('submit', e => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const price = parseFloat(priceInput.value);
    const category = categorySelect.value;
    if (!name || isNaN(price) || !category) return;

    const menu = getMenu();

    if (hiddenId.value) {
        // Update existing
        const idx = menu.findIndex(i => i.id === hiddenId.value);
        if (idx !== -1) {
            menu[idx].name = name;
            menu[idx].price = price;
            menu[idx].category = category;
        }
    } else {
        // Add new
        const newItem = {
            id: Date.now().toString(),
            name,
            price,
            category
        };
        menu.push(newItem);
    }

    setMenu(menu);
    renderList();
    resetForm();
});

/**
 * Populate form for editing.
 */
function editItem(id) {
    const menu = getMenu();
    const item = menu.find(i => i.id === id);
    if (!item) return;

    hiddenId.value = item.id;
    nameInput.value = item.name;
    priceInput.value = item.price;
    categorySelect.value = item.category;
}

/**
 * Delete an item.
 */
function deleteItem(id) {
    let menu = getMenu();
    menu = menu.filter(i => i.id !== id);
    setMenu(menu);
    renderList();
}

// Initial render
document.addEventListener('DOMContentLoaded', renderList);