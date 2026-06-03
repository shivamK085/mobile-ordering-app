import { menuArray } from "./data.js"

document.querySelector('form').addEventListener('submit', function(e){
    e.preventDefault()
    document.getElementById('payment-modal').style.display = 'none'
    document.getElementById('order').style.display = 'none'
    document.getElementById('order-status').style.display = 'block'
    orderedItems.length = 0
})



document.addEventListener('click', function (e) {
    // console.log(e)
    if (e.target.dataset.addbtn) {
        handleAddBtnClick(e.target.dataset.addbtn)
    }
    else if (e.target.dataset.removebtn) {
        handleRemoveBtnClick(e.target.dataset.removebtn)
    }
})

let orderedItems = []

function handleAddBtnClick(itemId) {
    const targetItemObj = menuArray.filter(function (item) {
        return item.id == itemId
    })[0]

    orderedItems.push(targetItemObj)
    renderItems()
}



function renderItems() {
    const element = document.getElementById('order')


    element.innerHTML = getOrderHtml()
    const completeOrderBtn = document.getElementById('order-btn')

    completeOrderBtn.addEventListener('click', function () {
        document.getElementById('payment-modal').style.display = 'flex'
    })

    if (orderedItems.length > 0)
        element.style.display = 'inline'
    else {
        element.style.display = 'none'
    }

    document.getElementById('order-status').style.display = 'none'

}

function handleRemoveBtnClick(itemInd) {
    orderedItems.splice(itemInd, 1)
    renderItems()
}


function getItemsHtml() {
    let itemsHtml = ``

    orderedItems.forEach(function (item, ind) {
        itemsHtml += `
            <div class="item-list">
                <div>
                    <span class="item-name">${item.name}</span>
                    <button class="remove-btn" data-removebtn = "${ind}">remove</button>
                </div>
                <span class="price">$${item.price}</span>
            </div>
        `
    })

    return itemsHtml
}

function getTotalPrice() {
    let totalPrice = 0

    orderedItems.forEach(function (item) {
        totalPrice += item.price
    })

    return totalPrice
}


function getOrderHtml() {

    let orderHtml = ``



    orderHtml = `
                <div class="order-inner">
                    <h4>Your Order</h4>
                    <div class="orderListAndPrice">
                        <div class="order-details">
                            ${getItemsHtml()}
                        </div>

                        

                        <div class="price-div">
                            <span>Total Price:</span>
                            <span class="price">$${getTotalPrice()}</span>
                        </div>
                    </div>

                    <button class="order-btn" id="order-btn">Complete Order</button>
                </div>
    `



    return orderHtml
}

function getMenuHtml() {
    let menuHtml = ``

    menuArray.forEach(function (item) {

        menuHtml += `
            <div class="item">
                <div class="item-inner">
                    <div class="item-details">
                        <img src="${item.logoImg}" class="item-img">
                        <div>
                            <p class="item-name">${item.name}</p>
                            <p class="item-ingredients">${item.ingredients}</p>
                            <p>$${item.price}</p>
                        </div>
                    </div>
                    <span data-addbtn="${item.id}" class="item-add">+</span>
                </div>
            </div>
    
        `
    })
    return menuHtml
}

function render() {
    document.getElementById('menu').innerHTML = getMenuHtml()
}

render()