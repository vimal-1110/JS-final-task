// Task 1: Product Search (Easy)


let API = "https://fakestoreapi.com/products";

let allProducts = []

fetch(API)
    .then((data) => data.json())
    .then((jsdata) => {
        allProducts = jsdata
        displayProducts(jsdata)
    })

function displayProducts(products) {
    let api = document.querySelector(".api")

    api.innerHTML = ""

    if (products.length === 0) {
        api.innerHTML = "<h2>No Products Found</h2>"
        return
    }

    products.forEach((c) => {
        let apicart = document.createElement("div")

        apicart.innerHTML = `
      <h1>${c.title.slice(0, 40)}...</h1>
      <img src="${c.image}" 
      width="150" 
      class="product-image"
      data-id="${c.id}">
      <p >${c.description.slice(0, 60)}...</p>
      <h4>₹ ${(c.price * 83).toFixed(2)}</h4>
      <button onclick="addToCart(${c.id})">
        Add To Cart </button>`
        api.append(apicart)
    })
}

let searchInput = document.getElementById("search")

searchInput.addEventListener("input", () => {
    let searchText = searchInput.value.toLowerCase()

    let filteredProducts = allProducts.filter((product) =>
        product.title.toLowerCase().includes(searchText)
    )

    displayProducts(filteredProducts)
})

// Task 2: Category Filter (Medium)

let categoryButtons = document.querySelectorAll(".category-btn")

categoryButtons.forEach((button) => {

    button.addEventListener("click", () => {

        categoryButtons.forEach((btn) => {
            btn.classList.remove("active")
        })

        button.classList.add("active")

        let category = button.dataset.category

        if (category === "all") {
            displayProducts(allProducts)
            return
        }

        let filteredProducts = allProducts.filter((product) => {
            return product.category === category
        })

        displayProducts(filteredProducts);

    })

});

// Task 3: Price Sorting (Medium)

let lowToHighBtn = document.getElementById("lowToHigh")
lowToHighBtn.addEventListener("click", () => {
    let sortedProducts = [...allProducts].sort((a, b) =>
        a.price - b.price
    )
    displayProducts(sortedProducts)
})
let highToLowBtn = document.getElementById("highToLow")
highToLowBtn.addEventListener("click", () => {
    let sortedProducts = [...allProducts].sort((a, b) =>
        b.price - a.price
    )
    displayProducts(sortedProducts)
})

//Task 4: Product Details Popup (Medium-Hard)

let modal = document.getElementById("modal")
let apiContainer = document.querySelector(".api")
apiContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("product-image")) {
        let productId = Number(e.target.dataset.id)
        let product = allProducts.find((item) => {
            return item.id === productId
        })

        document.getElementById("modalImage").src = product.image
        document.getElementById("modaltitle").textContent = product.title
        document.getElementById("modalDescription").textContent = product.description
        document.getElementById("modalPrice").textContent = "Price:  ₹ " + (product.price * 83).toFixed(2)
        document.getElementById("modalRating").textContent = "Rating: " + product.rating.rate
        document.getElementById("modalCategory").textContent = "Category: " + product.category
        modal.style.display = "block"
    }

})

//Task 5: Shopping Cart (Company-Level)

let cart = []

function addToCart(id) {
    let product = allProducts.find((item) => {
        return item.id === id
    })
    let existingItem = cart.find((item) => {
        return item.id === id
    })
    if (existingItem) {
        existingItem.quantity++

    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            quantity: 1
        })
    }
    renderCart()
}
function renderCart() {

    document.getElementById("cartCount").textContent =
        cart.length

    let cartItems = document.getElementById("cartItems")

    cartItems.innerHTML = ""

    cart.forEach((item) => {

        cartItems.innerHTML += `
            <div class="product_item">

                <h4>${item.title}</h4>

                <p>
                    Quantity: ${item.quantity}
                </p>

                <p>
                    Total:
                    ₹${((item.price * 83) * item.quantity).toFixed(2)}
                </p>
                ------------------------------------------------
                

            </div>
        `

    })

    let grandTotal = cart.reduce((total, item) => {

        return total + (item.price * item.quantity);

    }, 0)

    document.getElementById("grandTotal").textContent =
        "Grand Total: ₹" + (grandTotal * 83).toFixed(2)
}