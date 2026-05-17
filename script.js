let cart = [];

const products = [

    {
        name: "Золота каблучка",
        type: "ring",
        price: 2500,

        description: "Елегантна золота каблучка.",

        image:
        "img/ring1.jpg"
    },

    {
        name: "Каблучка з діамантом",
        type: "ring",
        price: 4200,

        description: "Розкішна каблучка з каменем.",

        image:
        "img/ring2.jpg"
    },

    {
        name: "Срібна каблучка",
        type: "ring",
        price: 1800,

        description: "Мінімалістична срібна каблучка з цирконієм.",

        image:
        "img/ring3.jpg"
    },

    {
        name: "Подвійна срібна каблучка",
        type: "ring",
        price: 3000,

        description: "Стильна сучасна каблучка зі срібла.",

        image:
        "img/ring4.jpg"
    },



    {
        name: "Срібні сережки",
        type: "earrings",
        price: 1200,

        description: "Стильні сережки для образу.",

        image:
        "img/ear1.jpg"
    },

    {
        name: "Золоті сережки",
        type: "earrings",
        price: 2600,

        description: "Вишукані сережки у золотому стилі.",

        image:
        "img/ear2.jpg"
    },

    {
        name: "Сережки з перлинами",
        type: "earrings",
        price: 2100,

        description: "Ніжні сережки з перлинами.",

        image:
        "img/ear3.jpg"
    },

    {
        name: "Мінімалістичні сережки",
        type: "earrings",
        price: 1100,

        description: "Легкі сережки на кожен день.",

        image:
        "img/ear4.jpg"
    },

    {
        name: "Срібний браслет",
        type: "bracelet",
        price: 1800,

        description: "Красивий срібний жіночий браслет.",

        image:
        "img/brac1.jpg"
    },

    {
        name: "Золотий браслет",
        type: "bracelet",
        price: 3500,

        description: "Класичний золотий браслет.",

        image:
        "img/brac2.jpg"
    },

    {
        name: "Срібний браслет з камінням",
        type: "bracelet",
        price: 2400,

        description: "Срібний браслет з декоративними камінцями.",

        image:
        "img/brac3.jpg"
    },

    {
        name: "Тонкий срібний браслет",
        type: "bracelet",
        price: 1500,

        description: "Акуратний мінімалістичний браслетз натурального срібла.",

        image:
        "img/brac4.jpg"
    }

];




const newCollection = [

    {
        name: "Каблучка Sakura",

        price: 4200,

        description:
        "Нова дизайнерська каблучка.",

        image:
        "img/ringnew.jpg"
    },

    {
        name: "Сережки Sakura",

        price: 3500,

        description:
        "Елегантні сережки нової колекції.",

        image:
        "img/earnew.jpg"
    },

    {
        name: "Браслет Sakura",

        price: 3900,

        description:
        "Вишуканий браслет із камінням.",

        image:
        "img/bracnew.jpg"
    }

];



function showNewCollection(){

    const container =
    document.querySelector(".new-collection");

    container.innerHTML = "";

    newCollection.forEach(product => {

        container.innerHTML += `

        <div class="card">

            <div class="new-label">
                NEW
            </div>

            <img src="${product.image}">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <div class="price">
                ${product.price} грн
            </div>

            <button onclick="addToCart('${product.name}', ${product.price}, '${product.image}', this)">
    Купити
</button>

        </div>

        `;
    });

}




const news = [

    {
        title: "Найпопулярніші прикраси тижня",
        date: "14.05.2026",
        time: "12:30",
        short: "Срібні сережки стали лідером продажів.",
        full: "За статистикою цього тижня найбільше покупці обирали срібні сережки, мінімалістичні сережки та срібні каблучки. Ці прикраси найчастіше додають у кошик."
    },

    {
        title: "Нова колекція Sakura Blossom",
        date: "14.05.2026",
        time: "10:15",
        short: "У магазині з’явилась нова весняна колекція.",
        full: "Колекція Sakura Blossom містить каблучку, сережки та браслет у ніжному стилі. Основна ідея колекції — легкість, весна та мінімалізм."
    },

    {
        title: "Знижка на срібні прикраси",
        date: "13.05.2026",
        time: "18:45",
        short: "На срібні прикраси діє знижка 20%.",
        full: "Акція поширюється на срібні каблучки, браслети та сережки. Знижка автоматично враховується в картці товару та у кошику."
    },

    {
        title: "Оновлено статистику покупок",
        date: "13.05.2026",
        time: "15:20",
        short: "Додано графіки популярності товарів.",
        full: "На сайті з’явилися кругова діаграма, гістограма та графік. Вони показують, які прикраси купують частіше, а які рідше."
    },

    {
        title: "Порада стиліста",
        date: "12.05.2026",
        time: "09:40",
        short: "Мінімалістичні прикраси підходять на кожен день.",
        full: "Для щоденного образу найкраще підходять тонкі каблучки, маленькі сережки та акуратні браслети. Вони легко поєднуються з різним одягом."
    }

];

let sorted = false;






function showProducts(list){

    const productList =
    document.getElementById("productList");

    productList.innerHTML = "";

    list.forEach(product => {

        let isSilver =
        product.name.toLowerCase().includes("сріб");

        let newPrice =
        product.price * 0.8;

        productList.innerHTML += `

        <div class="card">

            ${isSilver ? `<div class="sale-label">Акція</div>` : ""}

            <img src="${product.image}">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            ${
                isSilver
                ? `
                <div class="old-price">
                    ${product.price} грн
                </div>

                <div class="price">
                    ${newPrice} грн
                </div>
                `
                : `
                <div class="price">
                    ${product.price} грн
                </div>
                `
            }

            <button onclick="addToCart('${product.name}', ${isSilver ? newPrice : product.price}, '${product.image}', this)">
    Купити
</button>

        </div>

        `;
    });

}






showProducts(products);

function filterProducts(type){

    if(type === "all"){

        currentProducts = products;

        showProducts(products);
    }

    else{

        const filtered = products.filter(product =>
            product.type === type
        );

        currentProducts = filtered;

        showProducts(filtered);
    }

    updateCharts();
}





function sortByPrice(){

    let sortedProducts = [...products];

    if(!sorted){

        sortedProducts.sort((a,b) =>
        a.price - b.price);

        sorted = true;
    }

    else{

        sortedProducts.sort((a,b) =>
        b.price - a.price);

        sorted = false;
    }

    showProducts(sortedProducts);
}





document.getElementById("searchInput")
.addEventListener("input", function(){

    const text =
    this.value.toLowerCase();

    const result =
    products.filter(product =>

        product.name.toLowerCase().includes(text)

        ||

        product.description
        .toLowerCase()
        .includes(text)
    );

    showProducts(result);

});

function showNews(){

    const newsList = document.getElementById("newsList");

    newsList.innerHTML = "";

    news.forEach((item, index) => {

        newsList.innerHTML += `

        <div class="news-card" onclick="openNews(${index}, this)">

            <h3>${item.title}</h3>

            <span class="news-date">
                ${item.date} | ${item.time}
            </span>

            <p>${item.short}</p>

            <div class="news-full">
                ${item.full}
            </div>

        </div>

        `;
    });
}

function openNews(index, card){

    card.classList.toggle("active");
}

showNews();

function toggleNews(button){

    const text =
    button.previousElementSibling;

    if(text.style.display === "block"){

        text.style.display = "none";

        button.innerText = "Розгорнути";
    }

    else{

        text.style.display = "block";

        button.innerText = "Згорнути";
    }
}

setTimeout(() => {

    if(localStorage.getItem("subscribe")
    !== "accepted"){

        document.getElementById("subscribeBox")
        .style.display = "block";
    }

}, 3000);

function acceptSubscribe(){

    localStorage.setItem(
        "subscribe",
        "accepted"
    );

    document.getElementById("subscribeBox")
    .style.display = "none";

    alert("Дякуємо за підписку!");
}

function closeSubscribe(){

    document.getElementById("subscribeBox")
    .style.display = "none";
}

// setTimeout(() => {

//     document.getElementById("adModal")
//     .style.display = "flex";

//     let time = 5;

//     const timer = setInterval(() => {

//         time--;

//         document.getElementById("timer")
//         .innerText = time;

//         if(time === 0){

//             clearInterval(timer);

//             const btn =
//             document.getElementById("closeAd");

//             btn.disabled = false;

//             btn.style.background = "#b76e79";

//             btn.style.cursor = "pointer";
//         }

//     },1000);

// },5000);

function closeAd(){

    document.getElementById("adModal")
    .style.display = "none";
}

window.addEventListener("scroll", function(){

    const btn =
    document.getElementById("toTop");

    if(window.scrollY >
    window.innerHeight * 0.66){

        btn.style.display = "block";
    }

    else{

        btn.style.display = "none";
    }

});

function scrollToTop(){

    window.scrollTo({

        top: 0,

        behavior: "smooth"
    });
}

function scrollToProducts(){

    document.getElementById("products")
    .scrollIntoView({

        behavior: "smooth"
    });
}

showNewCollection();


function openRegister(){

    document.getElementById("registerModal")
    .style.display = "flex";
}

function closeRegister(){

    document.getElementById("registerModal")
    .style.display = "none";
}

function registerUser(){

    const firstName =
    document.getElementById("firstName").value;

    const lastName =
    document.getElementById("lastName").value;

    const phone =
    document.getElementById("phone").value;

    if(firstName === "" ||
       lastName === "" ||
       phone === ""){

        alert("Заповніть всі поля");

        return;
    }

    localStorage.setItem("firstName", firstName);
    localStorage.setItem("lastName", lastName);
    localStorage.setItem("phone", phone);
    localStorage.setItem("registered", "true");

    document.getElementById("registerModal")
    .style.display = "none";

    document.getElementById("thanksModal")
    .style.display = "flex";

    showProfile();
}

function closeThanks(){

    document.getElementById("thanksModal")
    .style.display = "none";
}

function showProfile(){

    const registered =
    localStorage.getItem("registered");

    if(registered === "true"){

        const firstName =
        localStorage.getItem("firstName");

        const lastName =
        localStorage.getItem("lastName");

        const phone =
        localStorage.getItem("phone");

        document.getElementById("profileName")
        .innerText = "Ім'я: " + firstName + " " + lastName;

        document.getElementById("profilePhone")
        .innerText = "Телефон: " + phone;

        document.getElementById("profileBox")
        .style.display = "block";

        document.getElementById("registerBtn")
        .style.display = "none";
    }
}

showProfile();

function addToCart(name, price, image, button){

    const existingItem = cart.find(item => item.name === name);

    if(existingItem){
        existingItem.quantity++;
    }
    else{
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    showCartCount();
    showCartItems();

    button.innerText = "Додано в кошик";
    button.style.background = "green";

    updateCharts();
}

function showCartCount(){

    let count = 0;

    cart.forEach(item => {
        count += item.quantity;
    });

    document.getElementById("cartCount").innerText = count;
}

function openCart(){

    document.getElementById("cartModal")
    .classList.add("open");

    showCartItems();
}

function closeCart(){

    document.getElementById("cartModal")
    .classList.remove("open");
}

function showCartItems(){

    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;

    if(cart.length === 0){
        cartItems.innerHTML = "<p>Кошик порожній</p>";
    }

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}">

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>Ціна: ${item.price} грн</p>

                <p>Кількість: ${item.quantity}</p>

                <p>Вартість: ${itemTotal} грн</p>

                <div class="quantity-buttons">
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>

            </div>

            <button class="remove-btn" onclick="removeFromCart(${index})">
                Видалити
            </button>

        </div>

        `;
    });

    cartTotal.innerText = "Разом: " + total + " грн";
}

function changeQuantity(index, value){

    cart[index].quantity += value;

    if(cart[index].quantity <= 0){
        cart.splice(index, 1);
    }

    showCartCount();
    showCartItems();
    updateCharts();
}

function removeFromCart(index){

    cart.splice(index, 1);

    showCartCount();
    showCartItems();
    updateCharts();
}

function submitOrder(){

    if(cart.length === 0){
        alert("Кошик порожній");
        return;
    }

    alert("Замовлення відправлено!");

    cart = [];

    showCartCount();
    showCartItems();
    updateCharts();

    document.getElementById("cartModal").style.display = "none";
}

let currentChart = null;

const statistics = {

    names: [

        "Золота каблучка",
        "Каблучка з діамантом",
        "Срібна каблучка",
        "Подвійна срібна каблучка",
        "Срібні сережки",
        "Золоті сережки",
        "Сережки з перлинами",
        "Мінімалістичні сережки"

    ],

    values: [85, 40, 120, 65, 150, 70, 95, 130]

};

function showChart(type){

    const ctx =
    document.getElementById("productsChart");

    if(currentChart !== null){

        currentChart.destroy();
    }

    currentChart = new Chart(ctx, {

        type: type,

        data: {

            labels: statistics.names,

            datasets: [{

                label: "Кількість продажів",

                data: statistics.values,

                backgroundColor: [

                    "#36A2EB",
                    "#FF6384",
                    "#FF9F40",
                    "#FFCD56",
                    "#4BC0C0",
                    "#9966FF",
                    "#C9CBCF",
                    "#3F9AE5"

                ],

                borderWidth: 2

            }]
        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    labels: {

                        font: {
                            size: 16
                        }
                    }
                }
            },

            scales:

            type === "pie"

            ? {}

            :

            {

                y: {

                    beginAtZero: true
                }
            }
        }
    });
}

showChart("pie");

function toggleNewsPanel(){

    const panel =
    document.querySelector(".news-sidebar");

    const button =
    document.querySelector(".news-toggle");

    panel.classList.toggle("open");

    if(panel.classList.contains("open")){

        button.innerHTML = "❮";
    }

    else{

        button.innerHTML = "❯";
    }
}