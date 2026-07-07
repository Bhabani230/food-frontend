import "./OurMenu.css";

import FriedEggImg from "../assets/Fried egg.jpg";
import HawaiianPizzaImg from "../assets/Hawaiian Pizza.jpg";
import MartinezCocktailImg from "../assets/Martinez Cocktail.jpg";
import ButterscotchCakeImg from "../assets/Butterscotch Cake.jpg";
import MintLemonadeImg from "../assets/Mint Lemonade.jpg";
import ChocolateIceCreamImg from "../assets/Chocolate Ice Cream.jpg";
import CheeseBurgerImg from "../assets/Cheese Burger.jpg";
import ClassicWafflesImg from "../assets/Classic Waffles.jpg";

const menuItems = [
  {
    id: 1,
    name: "Fried Egg",
    price: "$9.99",
    image: FriedEggImg,
  },
  {
    id: 2,
    name: "Hawaiian Pizza",
    price: "$15.99",
    image: HawaiianPizzaImg,
  },
  {
    id: 3,
    name: "Martinez Cocktail",
    price: "$7.25",
    image: MartinezCocktailImg,
  },
  {
    id: 4,
    name: "Butterscotch Cake",
    price: "$20.99",
    image: ButterscotchCakeImg,
  },
  {
    id: 5,
    name: "Mint Lemonade",
    price: "$5.89",
    image: MintLemonadeImg,
  },
  {
    id: 6,
    name: "Chocolate Ice Cream",
    price: "$18.05",
    image: ChocolateIceCreamImg,
  },
  {
    id: 7,
    name: "Cheese Burger",
    price: "$12.55",
    image: CheeseBurgerImg,
  },
  {
    id: 8,
    name: "Classic Waffles",
    price: "$12.99",
    image: ClassicWafflesImg,
  },
];

const OurMenu = () => {
  return (
    <section className="our-menu">
      <div className="menu-container">
        <h1>Our Menu</h1>

        <p className="menu-description">
          We consider all the drivers of change gives you the components
          needed to create a truly unique experience.
        </p>

        <div className="menu-buttons">
          <button className="active">All</button>
          <button>Breakfast</button>
          <button>Main Dishes</button>
          <button>Drinks</button>
          <button>Desserts</button>
        </div>

        <div className="menu-grid">
          {menuItems.map((item) => (
            <div className="menu-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="card-content">
                <h3>{item.price}</h3>
                <h4>{item.name}</h4>

                <p>
                  Made with fresh ingredients and carefully prepared by our
                  chefs.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="order-apps">
        <div className="order-container">
          <div className="order-left">
            <h2>You can order through apps</h2>

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Reiciendis officiis quaerat distinctio harum.
            </p>
          </div>

          <div className="order-right">
            <div className="app-card">Uber Eats</div>
            <div className="app-card">GRUBHUB</div>
            <div className="app-card">Postmates</div>

            <div className="app-card">DOORDASH</div>
            <div className="app-card">foodpanda</div>
            <div className="app-card">deliveroo</div>

            <div className="app-card">instacart</div>
            <div className="app-card">JUST EAT</div>
            <div className="app-card">DiDi Food</div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default OurMenu;

