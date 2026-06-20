const API_URL = 'http://localhost:3001/cartoons';
let isEditing = false;
let cartoons = [];

function showMessage(text, type = 'success') {
    const messageEl = document.getElementById('message');
    messageEl.textContent = text;
    messageEl.className = `message ${type} show`;
    setTimeout(() => {
        messageEl.classList.remove('show');
    }, 3000);
}

function generateNumericId() {
    if (cartoons.length === 0) return 1;

    const numericIds = cartoons
        .map(c => parseInt(c.id))
        .filter(n => !isNaN(n));
    const maxId = Math.max(...numericIds);
    return String(maxId + 1); ;
}

async function fetchCartoons() {
    const container = document.getElementById('cartoons-container');

    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('API error');

        cartoons = await response.json();
        displayCartoons();
    } catch (error) {
        showMessage('Cannot connect to API', 'error');
        container.innerHTML = '<div class="empty-state"><p>Error loading cartoons</p></div>';
    }
}

function displayCartoons() {
    const container = document.getElementById('cartoons-container');

    if (cartoons.length > 0) {
        container.innerHTML = cartoons.map(cartoon => `
            <div class="cartoon-item">
                <img src="${cartoon.image}" alt="${cartoon.title}">
                <div class="cartoon-info">
                    <h4>${cartoon.title}</h4>
                    <p>${cartoon.description || 'No description'}</p>
                    <div class="cartoon-meta">
                        ${cartoon.rating ? `<span>⭐ ${cartoon.rating}</span>` : ''}
                        ${cartoon.genre ? `<span>${cartoon.genre}</span>` : ''}
                    </div>
                </div>
                <div class="cartoon-actions">
                    <button class="btn btn-secondary btn-small" onclick="editCartoon('${cartoon.id}')">
                        Edit
                    </button>
                    <button class="btn btn-danger btn-small" onclick="deleteCartoon('${cartoon.id}')">
                        Delete
                    </button>
                </div>
            </div>
        `).join('');
    } else {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-film"></i>
                <p>No cartoons found</p>
            </div>
        `;
    }
}


document.getElementById('cartoon-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('cartoon-id').value;

    const cartoon = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        genre: document.getElementById('genre').value,
        rating: parseFloat(document.getElementById('rating').value) || 0,
        image: document.getElementById('image').value
    };

    try {
        let response;
        if (isEditing && id) {
          
            response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cartoon)
            });
        } else {
           
            cartoon.id = generateNumericId();

            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cartoon)
            });
        }

        if (response.ok) {
            showMessage(isEditing ? 'Cartoon updated!' : 'Cartoon added!');
            resetForm();
            fetchCartoons();
        } else {
            throw new Error('Failed to save');
        }
    } catch (error) {
        showMessage('Error saving cartoon', 'error');
    }
});


async function editCartoon(id) {
    try {
        id = encodeURIComponent(id);
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) throw new Error('Failed to fetch');

        const cartoon = await response.json();

        document.getElementById('cartoon-id').value = cartoon.id;
        document.getElementById('title').value = cartoon.title;
        document.getElementById('description').value = cartoon.description || '';
        document.getElementById('genre').value = cartoon.genre || '';
        document.getElementById('rating').value = cartoon.rating || '';
        document.getElementById('image').value = cartoon.image || '';

        document.getElementById('form-title').textContent = 'Edit Cartoon';
        document.getElementById('submit-btn-text').textContent = 'Update Cartoon';
        document.getElementById('cancel-btn').style.display = 'block';
        isEditing = true;

    } catch (error) {
        showMessage('Error loading cartoon', 'error');
    }
}


async function deleteCartoon(id) {
    if (!confirm('Delete this cartoon?')) return;

    try {
        id = encodeURIComponent(id);

        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            showMessage('Cartoon deleted!');
            fetchCartoons();
        } else {
            throw new Error('Failed to delete');
        }
    } catch (error) {
        showMessage('Error deleting cartoon', 'error');
    }
}

function resetForm() {
    document.getElementById('cartoon-form').reset();
    document.getElementById('cartoon-id').value = '';
    document.getElementById('form-title').textContent = 'Add New Cartoon';
    document.getElementById('submit-btn-text').textContent = 'Add Cartoon';
    document.getElementById('cancel-btn').style.display = 'none';
    isEditing = false;
}

document.getElementById('cancel-btn').addEventListener('click', resetForm);

fetchCartoons();
