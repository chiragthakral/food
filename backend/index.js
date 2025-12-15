import express from 'express'
import cors from'cors'

const app = express();
app.use(express.json());
app.use(cors());
let data ={
    "products":[
        {
      id: 1,
      name: 'Cheesy Margherita Pizza',
      description: 'Classic thin-crust pizza topped with mozzarella, tomato sauce, and fresh basil leaves.',
      price: 10.99,
      quantity: 8,
      image: 'https://www.inspiredtaste.net/wp-content/uploads/2023/09/Margherita-Pizza-5-1200.jpg',
    },
    {
      id: 2,
      name: 'Spicy Chicken Burger',
      description: 'Juicy grilled chicken patty with spicy mayo, lettuce, and pickles on a toasted bun.',
      price: 9.49,
      quantity: 1,
      image: 'https://th.bing.com/th/id/OIP.DSQ6D7P9tf6GLRqarG7xnQHaHa?w=215&h=216&c=7&r=0&o=7&pid=1.7',
    },
    {
      id: 3,
      name: 'Veggie Delight Bowl',
      description: 'A wholesome mix of roasted vegetables, quinoa, and a lemon-tahini dressing.',
      price: 10.25,
      quantity: 1,
      image: 'https://tse1.mm.bing.net/th/id/OIP._ZeVKJZndCHwj-F7Sk2gGgHaFy?pid=ImgDetMain',
    },
    {
      id: 4,
      name: 'Chocolate Lava Cake',
      description: 'Warm chocolate cake with gooey molten center served with vanilla ice cream.',
      price: 6.50,
      quantity: '1 piece',
      image: 'https://simplyhomecooked.com/wp-content/uploads/2015/02/Chocolate-lava-cake-14.jpg',
    },
    {
      id: 5,
      name: 'Crispy French Fries',
      description: 'Golden and crispy potato fries sprinkled with sea salt and served with ketchup.',
      price: 4.99,
      quantity: 'Regular (150g)',
      image: 'https://th.bing.com/th/id/R.2e58881ad43bad8b6b9c5d70ab2d9ab4?rik=XfQM9Deo9WIyzg&riu=http%3a%2f%2flayersofhappiness.com%2fwp-content%2fuploads%2f2014%2f06%2fCrispy-Parmesan-French-Fries-678x1024.jpg&ehk=NOZYDQS%2f8R%2fvwyrZ16jSh%2bTj5T%2b7nmNVZ5eUvWbkYE0%3d&risl=&pid=ImgRaw&r=0',
    },
    {
      id: 6,
      name: 'Creamy Alfredo Pasta',
      description: 'Fettuccine pasta tossed in rich, creamy Alfredo sauce with parmesan cheese and herbs.',
      price: 11.75,
      quantity: '1 plate',
      image: 'https://th.bing.com/th/id/OIP.qyLsXW8LY0khpWaXJEWa6AHaK3?w=202&h=364&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1',
    },
    {
      id: 7,
      name: 'Tandoori Paneer Wrap',
      description: 'Soft tortilla stuffed with grilled paneer, onions, and spicy tandoori sauce.',
      price: 8.99,
      quantity: '1 wrap',
      image: 'https://img-global.cpcdn.com/recipes/f3c20b91328a003d/680x482cq70/tandoori-paneer-platter-recipe-main-photo.jpg',
    },
    {
      id: 8,
      name: 'Classic Caesar Salad',
      description: 'Fresh romaine lettuce, croutons, and parmesan tossed in creamy Caesar dressing.',
      price: 7.99,
      quantity: '1 bowl',
      image: 'https://th.bing.com/th/id/OIP.qE0ZTu5tlgLAXwp5dDHIrAHaLH?w=202&h=303&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1',
    },
    {
      id: 9,
      name: 'Grilled Fish Tacos',
      description: 'Soft tacos filled with seasoned grilled fish, slaw, and tangy lime sauce.',
      price: 13.20,
      quantity: '2 pieces',
      image: 'https://reciperunner.com/wp-content/uploads/2022/04/grilled-fish-tacos-2-1097x1536.jpg',
    },
    {
      id: 10,
      name: 'Fresh Mango Smoothie',
      description: 'Refreshing blend of ripe mangoes, yogurt, and a touch of honey.',
      price: 5.99,
      quantity: '350 ml glass',
      image: 'https://th.bing.com/th/id/OIP.D0T1aDtEQQgbBoFcO0w27AHaLH?w=202&h=303&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1',
    },
    ]

}

let cart = [];


// cart api

app.get('/cart',(req, res)=>{
    res.json(cart);
});


app.post('/cart',(req ,res)=>{
    const{id,name,description,image,price}=req.body;
    cart.push({id,name,description,quantity:1,image,price});
    res.json({msg:"data is successfully added"});
});

app.delete("/cart/delete/:id",(req, res)=>{
    cart = cart.filter((item)=>item.id!==Number(req.params.id));
    res.json({msg:"item removed from cart"});
});



// products api

app.get('/',(req, res)=>{
    res.json(data);
})


app.get('/:id',(req, res)=>{
    let product = data.products.find((item)=>item.id==Number(req.params.id));
    res.send(product);
});

app.post('/',(req ,res)=>{
    const{id,name,description,image,price}=req.body;
    const itemPrice = Number(price);
    data.products.push({id,name,description,price:itemPrice,image});
    res.send(data);

});

app.delete("/delete/:id",(req, res)=>{
    data = data.products.filter((item)=>item.id!==Number(req.params.id));
    res.send(data);
});


app.put("/update/:id",(req, res)=>{
    let product = data.products.find((item)=>item.id===Number(req.params.id));

    if(!product){
        res.send({msg : " user not found"})
    }
    else{
   
    product.name=req.body.name;
    product.description=req.body.description;
    product.quantity=req.body.quantity;
    product.price=Number(req.body.price);
 

    res.send(data);
    }

});





app.listen(3000,()=>console.log("serve is running on 3000 port"));