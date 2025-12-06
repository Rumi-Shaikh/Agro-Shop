const product = [
    {
        id: 0,
        image: 'wheat.jpg',
        title: 'Wheat',
        price: 25,
    },
    {
        id: 1,
        image: 'jowar.jpg',
        title: 'Jowar',
        price: 30, 
    },
    {
        id: 2,
        image: 'bajra.jpg',
        title: 'Bajra',
        price: 28,
    },
    {
        id: 3,
        image: 'toordal.jpg',
        title: 'Toor dal',
        price: 90,
    },
    {
        id: 4,
        image: 'chanadal.jpeg',
        title: 'Chana dal',
        price: 80,
    },
    {
        id: 5,
        image: 'sugarcane.jpg',
        title: 'SugarCane',
        price: 20,
    },
    {
        id: 6,
        image: 'Corn.jpg',
        title: 'Corn',
        price: 40,
    },
    {
        id: 7,
        image: 'tractor1.jpg',
        title: 'Tractor',
        price: 5000,
    },
    {
        id: 8,
        image: 'plow.webp',
        title: 'Plow',
        price: 4500, 
    },
    {
        id: 9,
        image: 'seeder.jpeg',
        title: 'Seeder',
        price: 5000,
    },
    {
        id: 10,
        image: 'sprayer.jpg',
        title: 'Sprayer',
        price: 4500,
    },
    {
        id: 11,
        image: 'harrows.jpg',
        title: 'Harrows',
        price: 5000,
    },
    {
        id: 12,
        image: 'jcb.jpg',
        title: 'JCB',
        price: 4000,
    },
    {
        id: 13,
        image: 'tools.jpg',
        title: 'Tools',
        price: 4500,
    },
    {
        id: 14,
        image: 'Tomamto.jpeg',
        title: 'Tomato',
        price: 20,
    },
    {
        id: 15,
        image: 'onion.jpeg',
        title: 'Onion',
        price: 30, 
    },
    {
        id: 16,
        image: 'Coriander.jpg',
        title: 'Coriander',
        price: 15,
    },
    {
        id: 17,
        image: 'radish.jpg',
        title: 'Radish',
        price: 10,
    },
    {
        id: 18,
        image: 'cucumber.jpg',
        title: 'Cucumber',
        price: 15,
    },
    {
        id: 19,
        image: 'ladiesfinger.jpg',
        title: 'Ladies finger',
        price: 30,
    },
    {
        id: 20,
        image: 'garlic.jpeg',
        title: 'Garlic',
        price: 20,
    }
];
const categories = [...new Set(product.map((item)=>
    {return item}))]
    let i=0;
document.getElementById('root').innerHTML = categories.map((item)=>
{
    var {image,  title,  price} = item;
    return(
        `<div class='box'>
            <div class='img-box'>
                 <img class='images' src=${image}></img>
            </div>
        <div class='bottom'>
        <p>${title}</p>
        <h2>$ ${price}.00</h2>`+
        "<button onclick='addtocart("+(i++)+")'>Add to cart</button>"+
        `</div>
        </div>`
    )
}).join('')

var cart =[];

function addtocart(a){
    cart.push({...categories[a]});
    displaycart();
}
function delElement(a){
    cart.splice(a, 1);
    displaycart();
}

function displaycart() {
    let total = 0;
    document.getElementById("count").innerHTML = cart.length;

    if (cart.length === 0) {
        document.getElementById('cartItem').innerHTML = "Your cart is empty";
        document.getElementById("total").innerHTML = "$ 0.00";
    } else {
        document.getElementById('cartItem').innerHTML = cart.map((item, index) => {
            const { image, title, price } = item;
            total += price;

            return `
                <div class='cart-item'>
                    <div class='row-img'>
                        <img class='rowing' src=${image}>
                    </div>
                    <p style='font-size:12px;'>${title}</p>
                    <h2 style='font-size:15px;'>$ ${price}.00</h2>
                    <i class='fa-solid fa-trash' onclick='delElement(${index})'></i>
                </div>`;
        }).join('');

        document.getElementById("total").innerHTML = `$ ${total}.00`;
    }
}
