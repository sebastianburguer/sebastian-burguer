const menu = document.getElementById("menu")
const cartbtn = document.getElementById("cart-btn")
const cartmodal = document.getElementById("cart-modal")
const cartItemsContainer = document.getElementById("cart-items")
const cartTotal = document.getElementById("cart-total")
const checkoutBtn = document.getElementById("checkout-btn")
const closeModalBtn = document.getElementById("close-modal-btn")
const cartCounter = document.getElementById("cart-count")
const addressInput = document.getElementById("address")
const addressWarn = document.getElementById("address-warn")

let cart = [];

//ABRIR O MODAL DO CARRINHO
cartbtn.addEventListener("click", function(){
cartmodal.style.display = "flex"
updateCartModal();
})

//FECHAR O MODAL]
cartmodal.addEventListener("click", function(event){
if(event.target===cartmodal){
    cartmodal.style.display ="none"
}
})

closeModalBtn.addEventListener("click", function(){
    cartmodal.style.display ="none"
})

menu.addEventListener("click", function(event){
   // console.log(event.target)

let parentButton = event.target.closest(".add-to-cart-btn")

if(parentButton){
    const name = parentButton.getAttribute("data-name")
    const price = parseFloat(parentButton.getAttribute("data-price"))
   
    addToCart(name, price)
   
}

})
//Função para adicionar no carrinho
function addToCart(name, price){
    const existingItem = cart.find(item => item.name === name)
    if(existingItem){
        existingItem.quantity +=1;
    }else{
        cart.push({
        name,
        price,
        quantity: 1,
    })
    }
updateCartModal()    
}

//ATUALIZAR CARRINHO
function updateCartModal(){
    cartItemsContainer.innerHTML ="";
    let total =0;

cart.forEach(item =>{
    const cartItemsElement = document.createElement("div");
    cartItemsElement.classList.add("flex", "justify-between", "mb-4","flex-col")

    cartItemsElement.innerHTML = `
    <div class="flex items-center justify-between">
    <div>
    <p class="font-bold">${item.name}</p>
    <p>Qtd: ${item.quantity}</p>
    <p class="font-medium mt-2">${item.price.toFixed(2)}</p>
    </div> 
    
<button class="remove-from-cart-btn" data-name="${item.name}">
    Remover
    </button>
   

    </div>
    `
total += item.price * item.quantity;

cartItemsContainer.appendChild(cartItemsElement)   
})
cartTotal.textContent = total.toLocaleString("pt-BR", {
    style: "currency", 
    currency: "BRL"
});
cartCounter.innerHTML = cart.length;
}
//REMOVER ITEM DO CARRINHO
cartItemsContainer.addEventListener("click", function(event){
    if(event.target.classList.contains("remove-from-cart-btn")){
        const name = event.target.getAttribute("data-name")

       removeItemCart(name);
    }

})
function removeItemCart(name){
    const index = cart.findIndex(item => item.name === name)
    if(index !== -1){
        const item = cart[index];

        if(item.quantity > 1){
            item.quantity -= 1;
            updateCartModal();
            return;
        }     
    cart.splice(index, 1);
    updateCartModal();   
    }
}

addressInput.addEventListener("input", function(event){
    let inputValue = event.target.value;
    
    if(inputValue !== ""){
        addressInput.classList.remove("border-red-500")
        addressWarn.classList.add("hidden")
    }
})

//Finalizar Pedido
    checkoutBtn.addEventListener("click", function(){
        const isOpen = checkRestaurantHours();
        if(!isOpen){
            Toastify({
                text: "O restaurante está fechado. Horário de funcionamento: 18h às 22h.",
                duration: 3000,
                close: true,    
                gravity: "top",//top or 'bottom
                position: "right", //left, center or right
                stopOnFocus: true,// Prevents dismissing of toast on hover  
                style: {
                    background: "#ef4444",
                },            
        }).showToast();
            return;
        }

        if(cart.length === 0) return;
        if(addressInput.value === ""){
            addressWarn.classList.remove("hidden")
        addressInput.classList.add("border-red-500")
        return;
        }

//Enviar pedido para o WhatsApp
    const cartItems = cart.map(item => {
        return(
        `${item.name} Quantidade: ${item.quantity} Preço: R$ ${item.price}|`
    )
}).join("")
const message = encodeURIComponent(cartItems)
const phone = "85987657150"

window.open(`https://wa.me/${phone}?text=${message}Endereço: ${addressInput.value}`, "_blank")

cart = [];
updateCartModal();

})

   

     //Verificar a hora e manipular o card horário
    function checkRestaurantHours(){
        const data = new Date();
        const hora = data.getHours();
        return hora >= 18 && hora < 22;
    }

    const spanItem = document.getElementById("date-span")
    const isOpen = checkRestaurantHours();

    if(isOpen){
        spanItem.classList.remove("bg-red-500");
        spanItem.classList.add("bg-green-500")
    }else{
        spanItem.classList.remove("bg-green-500");
        spanItem.classList.add("bg-red-500")
    }
