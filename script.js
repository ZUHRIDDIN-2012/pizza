const menuData = {
    pizza: [
        { id: 1, name: "Маргарита", price: 10, img: "p1.jpg" }, // СЮДА КАРТИНКУ ПЕРВОЙ ПИЦЦЫ
        { id: 2, name: "Пепперони", price: 12, img: "p2.jpg" },
        { id: 3, name: "4 сыра ", price: 15, img: "p3.jpg" },
        { id: 4, name: "Грибная", price: 11, img: "image.png" },
        { id: 5, name: "Мясная", price: 16, img: "image copy.png" },
        { id: 6, name: "Диабло (Острая)", price: 14, img: "image copy 2.png" },
        { id: 7, name: "Гавайская", price: 13, img: "image copy 53.png" },
        { id: 8, name: "Барбекю Курица", price: 15, img: "image copy 52.png" },
        { id: 9, name: "Чизбургер Пицца", price: 14, img: "image copy 51.png" },
        { id: 10, name: "Мексиканская", price: 15, img: "image copy 50.png" },
        { id: 11, name: "Вегетарианская", price: 10, img: "image copy 49.png" },
        { id: 12, name: "Морская", price: 18, img: "image copy 48.png" },
        { id: 13, name: "Карбонара", price: 14, img: "image copy 47.png" },
        { id: 14, name: "Стейк-пицца", price: 17, img: "image copy 46.png" },
        { id: 15, name: "Цезарь Пицца", price: 16, img: "image copy 45.png" }
    ],
    combo: [
        { id: 101, name: "Комбо Лайт", price: 20, img: "image copy 44.png" },
        { id: 102, name: "На двоих", price: 25, img: "image copy 43.png" },
        { id: 103, name: "Семейный сет", price: 45, img: "image copy 42.png" },
        { id: 104, name: "Вечеринка", price: 80, img: "image copy 41.png" },
        { id: 105, name: "Офисный микс", price: 60, img: "image copy 40.png" },
        { id: 106, name: "Сет Праздник", price: 90, img: "image copy 39.png" },
        { id: 107, name: "Пикник", price: 30, img: "image copy 38.png" },
        { id: 108, name: "Мега Сет", price: 120, img: "image copy 37.png" }
    ],
    drinks: [
        { id: 201, name: "Pepsi", price: 2, img: "image copy 36.png" },
        { id: 202, name: "Coca-Cola", price: 2, img: "image copy 35.png" },
        { id: 203, name: "Fanta", price: 2, img: "image copy 34.png" },
        { id: 204, name: "Sprite", price: 2, img: "image copy 33.png" },
        { id: 205, name: "Яблочный сок", price: 3, img: "image copy 32.png" },
        { id: 206, name: "Вишневый сок", price: 3, img: "image copy 31.png" },
        { id: 207, name: "Гранатовый сок", price: 4, img: "image copy 30.png" },
        { id: 208, name: "Мультифрукт", price: 3, img: "image copy 29.png" },
        { id: 209, name: "Коктейль", price: 5, img: "image copy 28.png" }
    ],
    salads: [
        { id: 301, name: "Цезарь", price: 7, img: "image copy 27.png" },
        { id: 302, name: "Греческий", price: 6, img: "image copy 26.png" },
        { id: 303, name: "Нисуаз", price: 9, img: "image copy 25.png" },
        { id: 304, name: "Винегрет", price: 5, img: "image copy 24.png" },
        { id: 305, name: "Капрезе", price: 8, img: "image copy 23.png" },
        { id: 306, name: "Оливье", price: 7, img: "image copy 22.png" },
        { id: 307, name: "С тунцом", price: 9, img: "image copy 21.png" },
        { id: 308, name: "Весенний", price: 5, img: "image copy 20.png" }
    ],
    desserts: [
        { id: 401, name: "Тирамису", price: 6, img: "image copy 19.png" },
        { id: 402, name: "Чизкейк", price: 5, img: "image copy 18.png" },
        { id: 403, name: "Брауни", price: 5, img: "image copy 17.png" },
        { id: 404, name: "Панна-котта", price: 6, img: "image copy 16.png" },
        { id: 405, name: "Мороженое", price: 4, img: "image copy 15.png" },
        { id: 406, name: "Маффин", price: 3, img: "image copy 14.png" },
        { id: 407, name: "Эклер", price: 4, img: "image copy 13.png" },
        { id: 408, name: "Фруктовый микс", price: 5, img: "image copy 12.png" }
    ],
    sauces: [
        { id: 501, name: "Сырный", price: 1, img: "image copy 11.png" },
        { id: 502, name: "Чесночный", price: 1, img: "image copy 10.png" },
        { id: 503, name: "BBQ", price: 1, img: "image copy 9.png" },
        { id: 504, name: "Острый", price: 1, img: "image copy 8.png" },
        { id: 505, name: "Кетчуп", price: 1, img: "image copy 7.png" },
        { id: 506, name: "Тар-тар", price: 1, img: "image copy 6.png" },
        { id: 507, name: "Горчичный", price: 1, img: "image copy 5.png" },
        { id: 508, name: "Кисло-сладкий", price: 1, img: "image copy 4.png" }
    ]
};

let cart = [];
let currentCategory = 'pizza';
let totalDiscount = 0;

// Инициализация сайта
function init() {
    renderCategories();
    renderProducts();
    setupCart();
    setupSearch();
}

function renderCategories() {
    const cats = { pizza: 'Пицца', combo: 'Комбо', drinks: 'Напитки', salads: 'Салаты', desserts: 'Десерты', sauces: 'Соусы' };
    const bar = document.getElementById('catBar');
    for (let key in cats) {
        const btn = document.createElement('button');
        btn.className = `cat-item ${key === 'pizza' ? 'active' : ''}`;
        btn.innerText = cats[key];
        btn.onclick = () => {
            document.querySelectorAll('.cat-item').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = key;
            document.getElementById('currentCategoryTitle').innerText = cats[key];
            renderProducts();
        };
        bar.appendChild(btn);
    }
}

function renderProducts(searchQuery = "") {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = "";
    
    let filtered = menuData[currentCategory].filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    filtered.forEach(p => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <div class="card-footer">
                    <span class="price">${p.price} $</span>
                    <button class="add-btn" onclick="addToCart(${p.id})">+</button>
                </div>
            </div>
        `;
    });
}

function addToCart(id) {
    const item = menuData[currentCategory].find(x => x.id === id);
    cart.push(item);
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById('cartCount').innerText = cart.length;
    const list = document.getElementById('cartItemsList');
    list.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        list.innerHTML += `
            <div style="display:flex; justify-content:space-between; margin-bottom:10px; background: rgba(255,255,255,0.05); padding: 10px; border-radius: 10px;">
                <span>${item.name}</span>
                <b>${item.price} $ <i class="fas fa-trash" onclick="removeFromCart(${index})" style="cursor:pointer; color:red; margin-left:10px;"></i></b>
            </div>
        `;
    });

    const finalTotal = Math.max(0, total - totalDiscount);
    document.getElementById('totalDisplay').innerText = finalTotal + " $";
}

function applyPromo() {
    const code = document.getElementById('promoInput').value.toUpperCase();
    if (code === "SALOM30") {
        totalDiscount = 5;
        alert("Промокод применен! Скидка $5");
        updateCartUI();
    } else {
        alert("Неверный код");
    }
}

function setupSearch() {
    document.getElementById('searchInput').oninput = (e) => {
        renderProducts(e.target.value);
    };
}

function setupCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    document.getElementById('cartOpenBtn').onclick = () => {
        sidebar.classList.add('open');
        overlay.classList.add('open');
    };
    
    document.getElementById('cartCloseBtn').onclick = () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('open');
    };
    
    overlay.onclick = () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('open');
    };
}

init();