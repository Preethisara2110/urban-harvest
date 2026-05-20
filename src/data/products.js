import pizzaImg from "../assets/pizza.png";
import burgerImg from "../assets/burger.png"
import friesImg from "../assets/fries.png";
import momoImg from "../assets/momo.png";
import icecreamImg from "../assets/icecream.png";

const products = [

  {
    id: 1,
    name: "Cheese Pizza",
    price: 299,
    status: "Available",
    image:pizzaImg,
  },

  {
    id: 2,
    name: "Chicken Burger",
    price: 199,
    status: "Available",
    image:burgerImg,
      
  },

  {
    id: 3,
    name: "French Fries",
    price: 149,
    status: "Available",
    image: friesImg,
      
  },

  {
    id: 4,
    name: "Veg Momos",
    price: 129,
    status: "Available",
    image:momoImg
      
  },

  {
    id: 5,
    name: "Ice Cream",
    price: 99,
    status: "Out of Stock",
    image: icecreamImg,
  },

  {
    id: 6,
    name: "Pepperoni Pizza",
    price: 349,
    status: "Available",
    image:pizzaImg,
     
  },

  {
    id: 7,
    name: "Double Burger",
    price: 249,
    status: "Available",
    image:burgerImg 
  },

  {
    id: 8,
    name: "Chocolate Ice Cream",
    price: 149,
    status: "Available",
    image:icecreamImg,
  },

];

export default products;