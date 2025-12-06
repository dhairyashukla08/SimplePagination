const data = [
    { id: 1, name: "Apple iPhone 15 Pro", category: "Electronics" },
    { id: 2, name: "Samsung Galaxy S24 Ultra", category: "Electronics" },
    { id: 3, name: "MacBook Pro M3", category: "Electronics" },
    { id: 4, name: "Dell XPS 13", category: "Electronics" },
    { id: 5, name: "Sony WH-1000XM5", category: "Electronics" },
    { id: 6, name: "Nike Air Force 1", category: "Footwear" },
    { id: 7, name: "Adidas Ultraboost", category: "Footwear" },
    { id: 8, name: "Levi's 501 Jeans", category: "Clothing" },
    { id: 9, name: "Ray-Ban Wayfarer", category: "Accessories" },
    { id: 10, name: "Apple Watch Series 9", category: "Electronics" },
    { id: 11, name: "Google Pixel 8 Pro", category: "Electronics" },
    { id: 12, name: "Surface Laptop 5", category: "Electronics" },
    { id: 13, name: "Converse Chuck 70", category: "Footwear" },
    { id: 14, name: "Uniqlo Airism Shirt", category: "Clothing" },
    { id: 15, name: "Bose QuietComfort 45", category: "Electronics" },
    { id: 16, name: "Oakley Holbrook", category: "Accessories" },
    { id: 17, name: "Puma RS-X", category: "Footwear" },
    { id: 18, name: "Patagonia Nano Puff", category: "Clothing" },
    { id: 19, name: "Fitbit Charge 5", category: "Electronics" },
    { id: 20, name: "Garmin Venu 3", category: "Electronics" }
];

const itemsPerPage = 5;
let currentPage = 1;
let filteredData = [...data];

const searchInput = document.getElementById('searchInput');
const itemList = document.getElementById('itemList');
const pagination = document.getElementById('pagination');

searchInput.addEventListener('input', handleSearch);

function renderList(start, end) {
    const filteredSlice = filteredData.slice(start, end);
    itemList.innerHTML = '';
    
    filteredSlice.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${item.name}</strong> 
            <span style="color: #666; float: right;">${item.category}</span>
        `;
        itemList.appendChild(li);
    });
}

function renderPagination() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    pagination.innerHTML = '';
    
    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.classList.toggle('active', i === currentPage);
        btn.addEventListener('click', () => {
            currentPage = i;
            render();
        });
        pagination.appendChild(btn);
    }
}

function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredData = [...data];
    } else {
        filteredData = data.filter(item => 
            item.name.toLowerCase().includes(searchTerm) ||
            item.category.toLowerCase().includes(searchTerm)
        );
    }
    
    currentPage = 1; 
    render();
}

function render() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    
    renderList(start, end);
    renderPagination();
}

render();
