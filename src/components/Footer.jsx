import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>DS.</h2>
          <p>Timeless style, made for everyday.</p>
        </div>

        <div className="footer-links">
          <div className="footer-link-group">
            <h3>Explore</h3>
            <a href="#home">Home</a>
            <a href="#shop">Shop</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-link-group">
            <h3>Customer care</h3>
            <a href="#shipping">Shipping</a>
            <a href="#returns">Returns</a>
            <a href="#privacy">Privacy</a>
          </div>

          <div className="footer-link-group">
            <h3>Follow DS</h3>
            <a href="https://www.instagram.com/dsfashion" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://www.facebook.com/dsfashion" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="footer-policies" aria-label="Policy information">
        <p id="shipping">
          <strong>Shipping</strong> Shipping details will be shared before
          launch.
        </p>
        <p id="returns">
          <strong>Returns</strong> Return information will be shared before
          launch.
        </p>
        <p id="privacy">
          <strong>Privacy</strong> Privacy details will be shared before
          launch.
        </p>
      </div>

      <div className="footer-bottom">
        <p>© 2026 DS. All rights reserved.</p>
        <p>Designed with simplicity.</p>
      </div>
    </footer>
  );
}

export default Footer;