/* Admin panel script – manages menu items stored in localStorage */
function getMenu() {
    const data = localStorage.getItem('foodMenu');
    return data ? JSON.parse(data) : [];
}

function setMenu(menu) {
    localStorage.setItem('foodMenu', JSON.stringify(menu));
}

/* Render the list of items in the admin view */
function renderList() {
    const list = document.getElementById('admin-list');
    list.innerHTML = '';
    const menu = getMenu();

    menu.forEach(item => {
        const li = document.createElement('li');
        li.className = 'admin-item';
        li.dataset.id = item.id;

        const img = document.createElement('img');
        img.src = item.image || 'https://via.placeholder.com/80';
        img.alt = item.name;
        img.className = 'admin-thumb';

        const info = document.createElement('span');
        info.textContent = `${item.name} – $${item.price.toFixed(2)} [${item.category}]`;

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.onclick = () => editItem(item.id);

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.onclick = () => deleteItem(item.id);

        li.appendChild(img);
        li.appendChild(info);
        li.appendChild(editBtn);
        li.appendChild(delBtn);
        list.appendChild(li);
    });
}

/* Reset the form to empty state */
function resetForm() {
    document.getElementById('item-id').value = '';
    document.getElementById('item-name').value = '';
    document.getElementById('item-price').value = '';
    document.getElementById('item-category').value = 'fast';
    document.getElementById('item-image').value = '';
}

/* Edit an existing item */
function editItem(id) {
    const menu = getMenu();
    const item = menu.find(i => i.id === id);
    if (!item) return;

    document.getElementById('item-id').value = item.id;
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-price').value = item.price;
    document.getElementById('item-category').value = item.category;
    document.getElementById('item-image').value = item.image || '';
}

/* Delete an item */
function deleteItem(id) {
    let menu = getMenu();
    menu = menu.filter(i => i.id !== id);
    setMenu(menu);
    renderList();
}

/* Handle form submission */
document.getElementById('item-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const idField = document.getElementById('item-id').value;
    const name = document.getElementById('item-name').value.trim();
    const price = parseFloat(document.getElementById('item-price').value);
    const category = document.getElementById('item-category').value;
    const image = document.getElementById('item-image').value.trim();

    if (!name || isNaN(price)) return;

    const menu = getMenu();

    if (idField) {
        // Update existing
        const idx = menu.findIndex(i => i.id === idField);
        if (idx > -1) {
            menu[idx] = { id: idField, name, price, category, image };
        }
    } else {
        // Add new
        const newItem = {
            id: Date.now().toString(),
            name,
            price,
            category,
            image
        };
        menu.push(newItem);
    }

    setMenu(menu);
    renderList();
    resetForm();
});

/* Reset button */
document.getElementById('reset-btn').addEventListener('click', resetForm);

/* Initial render */
renderList();