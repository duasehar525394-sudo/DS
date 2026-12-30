import { useEffect, useState } from "react";

import "./Cart.css";

function Cart({
  isOpen,
  onClose,
  cartItems,
  increaseQuantity,
  decreaseQuantity,
}) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState("");

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsCheckingOut(false);
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  function closeDrawer() {
    setIsCheckingOut(false);
    setCheckoutNotice("");
    onClose();
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    setCheckoutNotice(
      "Demo only: your details were not sent and no order was placed.",
    );
  }

  return (
    <div
      className="cart-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeDrawer();
        }
      }}
    >
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="cart-header">
          <h2 id="cart-title">{isCheckingOut ? "Checkout" : "Your bag"}</h2>
          <button
            className="cart-close"
            type="button"
            aria-label="Close shopping bag"
            onClick={closeDrawer}
          >
            &times;
          </button>
        </div>

        {isCheckingOut ? (
          <div className="checkout-content">
            <button
              className="cart-back"
              type="button"
              onClick={() => {
                setIsCheckingOut(false);
                setCheckoutNotice("");
              }}
            >
              Back to bag
            </button>
            <div className="checkout-summary">
              <span>Order total</span>
              <strong>Rs. {total.toLocaleString("en-PK")}</strong>
            </div>
            <p className="checkout-disclaimer">
              Checkout is a demo only. Payment and order processing are not
              connected, and these details will not be sent or stored.
            </p>
            <form className="checkout-form" onSubmit={handleCheckoutSubmit}>
              <label>
                Full name
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                Delivery address
                <textarea
                  name="address"
                  autoComplete="street-address"
                  rows="3"
                  required
                />
              </label>
              <button className="checkout-button" type="submit">
                Review order
              </button>
            </form>
            {checkoutNotice && (
              <p className="checkout-notice" role="status">
                {checkoutNotice}
              </p>
            )}
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.length === 0 ? (
                <p className="cart-empty">
                  Your bag is waiting for something timeless.
                </p>
              ) : (
                cartItems.map((item) => (
                  <article className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-details">
                      <h3>{item.name}</h3>
                      <p>Rs. {item.price.toLocaleString("en-PK")}</p>
                      <div className="quantity-controls">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => decreaseQuantity(item.id)}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => increaseQuantity(item.id)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>

            <div className="cart-footer">
              <div className="cart-subtotal">
                <span>Subtotal</span>
                <strong>Rs. {total.toLocaleString("en-PK")}</strong>
              </div>
              <button
                className="checkout-button"
                type="button"
                disabled={cartItems.length === 0}
                onClick={() => {
                  setCheckoutNotice("");
                  setIsCheckingOut(true);
                }}
              >
                Continue to checkout
              </button>
              <p>Shipping and tax details are not configured in this demo.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default Cart;
