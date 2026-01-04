const dataContainer = document.getElementById('dataContainer');
const fetchButton = document.getElementById('fetchButton');

// Utility function to display tables inside a styled container
function displayTable(title, data, keys) {
    const container = document.createElement('div');
    container.classList.add('table-container');

    const table = document.createElement('table');
    const caption = document.createElement('caption');
    caption.textContent = title;
    table.appendChild(caption);

    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    keys.forEach(key => {
        const th = document.createElement('th');
        th.textContent = key;
        headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    data.forEach(item => {
        const row = document.createElement('tr');
        keys.forEach(key => {
            const td = document.createElement('td');
            td.textContent = item[key] !== undefined ? item[key] : '';
            row.appendChild(td);
        });
        tbody.appendChild(row);
    });
    table.appendChild(tbody);

    container.appendChild(table);
    dataContainer.appendChild(container);
}

// ------------------------------
// Promise functions for APIs
// ------------------------------

function promiseAPI1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            fetch('https://dummyjson.com/posts')
                .then(res => res.json())
                .then(data => {
                    displayTable('Posts', data.posts.slice(0, 5), ['id', 'title', 'body']);
                    resolve(true);
                })
                .catch(err => reject(err));
        }, 1000);
    });
}

function promiseAPI2(previousResolved) {
    return new Promise((resolve, reject) => {
        if (previousResolved) {
            setTimeout(() => {
                fetch('https://dummyjson.com/products')
                    .then(res => res.json())
                    .then(data => {
                        displayTable('Products', data.products.slice(0, 5), ['id', 'title', 'price']);
                        resolve(true);
                    })
                    .catch(err => reject(err));
            }, 2000);
        } else resolve(false);
    });
}

function promiseAPI3(previousResolved) {
    return new Promise((resolve, reject) => {
        if (previousResolved) {
            setTimeout(() => {
                fetch('https://dummyjson.com/todos')
                    .then(res => res.json())
                    .then(data => {
                        displayTable('Todos', data.todos.slice(0, 5), ['id', 'todo', 'completed']);
                        resolve(true);
                    })
                    .catch(err => reject(err));
            }, 3000);
        } else resolve(false);
    });
}

// Event listener for button
fetchButton.addEventListener('click', () => {
    // Clear previous tables
    dataContainer.innerHTML = '';

    // Start promise chain
    promiseAPI1()
        .then(res1 => promiseAPI2(res1))
        .then(res2 => promiseAPI3(res2))
        .catch(err => console.error('Error fetching data:', err));
});
