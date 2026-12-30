import { useEffect, useState } from "react";

import "./Product.css";

function Product({ addToCart, searchTerm = "" }) {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quantities, setQuantities] = useState({});

  function getQuantity(product) {
    return quantities[product.id] ?? 1;
  }

  function updateQuantity(product, change) {
    setQuantities((currentQuantities) => ({
      ...currentQuantities,
      [product.id]: Math.max(1, (currentQuantities[product.id] ?? 1) + change),
    }));
  }

  const products = [
    {
      id: 1,
      name: "Classic Beige Shirt",
      price: 2499,
      image: "/files/product-shirt.png",
    },
    {
      id: 2,
      name: "Tailored Wide-Leg Trousers",
      price: 3299,
      image: "/files/product-trousers.png",
    },
    {
      id: 3,
      name: "Elegant Midi Dress",
      price: 3999,
      image: "/files/product-dress.png",
    },
    {
      id: 4,
      name: "Classic Brown Blazer",
      price: 5499,
      image: "/files/product-blazer.png",
    },
    {
      id: 5,
      name: "Structured Mocha Handbag",
      price: 4499,
      image: "/files/product-handbag.png",
    },
    {
      id: 6,
      name: "Floral Silk-Look Scarf",
      price: 1499,
      image: "/files/product-scarf.png",
    },
    {
      id: 7,
      name: "Flowy Taupe Maxi Skirt",
      price: 2999,
      image: "/files/product-skirt.png",
    },
    {
      id: 8,
      name: "Cream Knit Sweater",
      price: 3499,
      image: "/files/product-sweater.png",
    },
    {
      id: 9,
      name: "Cream Bow-Collar Blouse",
      price: 2799,
      image: "/files/Cream Bow-Collar Blouse Display.png",
    },
    {
      id: 10,
      name: "Ivory Bow-Embroidered Cardigan",
      price: 3699,
      image: "/files/Ivory Bow-Embroidered Knit Cardigan.png",
    },
    {
      id: 11,
      name: "Chocolate Brown Belted Wool Coat",
      price: 6999,
      image: "/files/Chocolate Brown Belted Wool Coat.png",
    },
    {
      id: 12,
      name: "Chocolate Brown Pleated Skirt",
      price: 3199,
      image: "/files/Chocolate Brown Pleated Skirt.png",
    },
    {
      id: 13,
      name: "Asymmetric Chocolate Wool Jacket",
      price: 2499,
      image: "/files/Asymmetric Chocolate Wool Jacket.png",
    },
    {
      id: 14,
      name: "Chocolate Brown Wide-Leg Trousers",
      price: 3999,
      image: "/files/Chocolate Brown Wide-Leg Trousers.png",
    },
    {
      id: 15,
      name: "Cream Wide-Leg Trousers",
      price: 2999,
      image: "/files/Cream Wide-Leg Trousers on Hanger.png",
    },
    {
      id: 16,
      name: "Elegant Vine Crystal Bracelet",
      price: 1999,
      image: "/files/Elegant Vine Crystal Bracelet on Beige Velvet.png",
    },
    {
      id: 17,
      name: "Chocolate Quatrefoil Pendant Necklace",
      price: 2499,
      image: "/files/Chocolate Quatrefoil Pendant Necklace.png",
    },
    {
      id: 18,
      name: "Celestial Gold Ring",
      price: 1799,
      image: "/files/Celestial Gold Ring on Cream Fabric.png",
    },
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    if (!quickViewProduct) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setQuickViewProduct(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [quickViewProduct]);

  return (
    <section className="products" id="shop">
      <h2 className="section-title">Featured Products</h2>
      <p className="section-description">Timeless pieces. Everyday style.</p>

      <div className="product-container">
        {filteredProducts.length === 0 ? (
          <p className="no-products-found" aria-live="polite">
            No products found.
          </p>
        ) : (
          filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <button
                  className="quick-view-button"
                  type="button"
                  onClick={() => setQuickViewProduct(product)}
                >
                  Quick view
                </button>
              </div>
              <h3>{product.name}</h3>
              <p>Rs. {product.price.toLocaleString("en-PK")}</p>
              <div className="product-card-actions">
                <div className="product-quantity-controls">
                  <button
                    type="button"
                    aria-label={`Decrease ${product.name} quantity`}
                    disabled={getQuantity(product) === 1}
                    onClick={() => updateQuantity(product, -1)}
                  >
                    -
                  </button>
                  <span aria-live="polite">{getQuantity(product)}</span>
                  <button
                    type="button"
                    aria-label={`Increase ${product.name} quantity`}
                    onClick={() => updateQuantity(product, 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(product, getQuantity(product))}
                >
                Add to Cart
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      {quickViewProduct && (
        <div
          className="quick-view-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setQuickViewProduct(null);
            }
          }}
        >
          <div
            className="quick-view-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`quick-view-title-${quickViewProduct.id}`}
          >
            <button
              className="quick-view-close"
              type="button"
              aria-label="Close product details"
              autoFocus
              onClick={() => setQuickViewProduct(null)}
            >
              &times;
            </button>
            <img src={quickViewProduct.image} alt={quickViewProduct.name} />
            <div className="quick-view-details">
              <span>DS BOUTIQUE</span>
              <h2 id={`quick-view-title-${quickViewProduct.id}`}>
                {quickViewProduct.name}
              </h2>
              <p className="quick-view-price">
                Rs. {quickViewProduct.price.toLocaleString("en-PK")}
              </p>
              <p>
                A timeless piece chosen to bring effortless style to your
                everyday wardrobe.
              </p>
              <div className="product-quantity-controls quick-view-quantity-controls">
                <button
                  type="button"
                  aria-label={`Decrease ${quickViewProduct.name} quantity`}
                  disabled={getQuantity(quickViewProduct) === 1}
                  onClick={() => updateQuantity(quickViewProduct, -1)}
                >
                  -
                </button>
                <span aria-live="polite">{getQuantity(quickViewProduct)}</span>
                <button
                  type="button"
                  aria-label={`Increase ${quickViewProduct.name} quantity`}
                  onClick={() => updateQuantity(quickViewProduct, 1)}
                >
                  +
                </button>
              </div>
              <button
                className="quick-view-add"
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, getQuantity(quickViewProduct));
                  setQuickViewProduct(null);
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Product;
