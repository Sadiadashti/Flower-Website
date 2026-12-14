
import { useState } from "react";
import "./App.css";

const flowers = [
  {
    id: 1,
    name: "Pink Rose Bouquet",
    price: 1800,
    category: "Roses",
    image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=600"
  },
  {
    id: 2,
    name: "White Tulips",
    price: 2200,
    category: "Tulips",
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600"
  },
  {
    id: 3,
    name: "Beautiful Sunflowers",
    price: 1500,
    category: "Sunflowers",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600"
  },
  {
    id: 4,
    name: "Red Rose Bouquet",
    price: 2500,
    category: "Roses",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600"
  },
  {
    id: 5,
    name: "Pink Tulips",
    price: 2000,
    category: "Tulips",
    image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=600"
  },
  {
    id: 6,
    name: "Fresh Flower Bouquet",
    price: 2800,
    category: "Bouquets",
    image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=600"
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addToCart = (flower) => {
    setCart([...cart, flower]);
  };

  const filteredFlowers = flowers.filter((flower) => {
    const matchesSearch = flower.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || flower.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2>🌸 Bloomora</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="cart-btn">
          🛒 Cart ({cart.length})
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span>WELCOME TO BLOOMORA</span>

          <h1>
            Flowers Make <br />
            Life More <span>Beautiful</span>
          </h1>

          <p>
            Make every moment special with our beautiful
            and fresh flower collections.
          </p>

          <a href="#shop" className="shop-btn">
            Shop Now →
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900"
            alt="Beautiful flower bouquet"
          />
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div>🌷 <h3>Fresh Flowers</h3><p>Fresh and beautiful flowers</p></div>
        <div>🚚 <h3>Fast Delivery</h3><p>Delivery to your doorstep</p></div>
        <div>🎁 <h3>Special Gifts</h3><p>Perfect gifts for everyone</p></div>
      </section>

      {/* Shop */}
      <section className="shop" id="shop">
        <div className="section-heading">
          <span>OUR COLLECTION</span>
          <h2>Our Beautiful Flowers</h2>
          <p>Choose your favorite flowers</p>
        </div>

        <input
          className="search"
          type="text"
          placeholder="Search flowers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="categories">
          {["All", "Roses", "Tulips", "Sunflowers", "Bouquets"].map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredFlowers.map((flower) => (
            <div className="product-card" key={flower.id}>
              <img src={flower.image} alt={flower.name} />

              <div className="product-info">
                <h3>{flower.name}</h3>
                <p className="price">
                  Rs. {flower.price.toLocaleString("en-PK")}
                </p>

                <button onClick={() => addToCart(flower)}>
                  Add to Cart +
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredFlowers.length === 0 && (
          <p className="empty">No flowers found.</p>
        )}
      </section>

      {/* About */}
      <section className="about" id="about">
        <div>
          <span>ABOUT BLOOMORA</span>
          <h2>Say It With Flowers</h2>
          <p>
            At Bloomora, we believe every flower tells a story.
            We bring beautiful floral arrangements to make your
            special moments unforgettable.
          </p>
        </div>
      </section>

      {/* Contact */}
      <footer id="contact">
        <h2>🌸 Bloomora</h2>
        <p>Bringing happiness through flowers.</p>
        <p>Contact: bloomora@example.com</p>
        <p>© 2026 Bloomora. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
