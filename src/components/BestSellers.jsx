import "./BestSellers.css";

const bestSellers = [
  {
    id: 101,
    name: "Classic Beige Shirt",
    price: 2499,
    image: "/files/product-shirt.png",
  },
  {
    id: 102,
    name: "Elegant Midi Dress",
    price: 3999,
    image: "/files/product-dress.png",
  },
  {
    id: 103,
    name: "Classic Brown Blazer",
    price: 5499,
    image: "/files/product-blazer.png",
  },
  {
    id: 104,
    name: "Structured Mocha Handbag",
    price: 4499,
    image: "/files/product-handbag.png",
  },
];

function BestSellers({ addToCart }) {
  return (
    <section className="best-sellers" id="best-sellers">
      <p className="section-label">Most Loved</p>
      <h2 className="section-title">Best Selling Products</h2>
      <p className="section-description">
        The pieces our customers keep coming back for
      </p>

      <div className="best-seller-grid">
        {bestSellers.map((product) => (
          <article className="best-seller-card" key={product.id}>
            <div className="best-seller-image">
              <span className="best-seller-badge">Best Seller</span>
              <img src={product.image} alt={product.name} />
            </div>
            <h3>{product.name}</h3>
            <p>Rs. {product.price.toLocaleString("en-PK")}</p>
            <button type="button" onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BestSellers;
