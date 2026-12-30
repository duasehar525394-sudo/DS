import { useEffect, useRef, useState } from "react";

import "./Header.css";

function Header({ cartCount, searchTerm, setSearchTerm, onCartClick }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(
    () => window.location.hash || "#home",
  );
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    function updateActiveSection() {
      setActiveSection(window.location.hash || "#home");
    }

    window.addEventListener("hashchange", updateActiveSection);
    return () => window.removeEventListener("hashchange", updateActiveSection);
  }, []);

  function toggleSearch() {
    if (isSearchOpen) {
      setSearchTerm("");
    } else {
      setIsMenuOpen(false);
    }
    setIsSearchOpen((isOpen) => !isOpen);
  }

  function toggleMenu() {
    setIsSearchOpen(false);
    setSearchTerm("");
    setIsMenuOpen((isOpen) => !isOpen);
  }

  function navLinkProps(section) {
    return {
      className: activeSection === `#${section}` ? "is-active" : undefined,
      "aria-current": activeSection === `#${section}` ? "page" : undefined,
      onClick: () => setIsMenuOpen(false),
    };
  }

  return (
    <header className="header">
      <a href="/">
        <img src="/logo.png" alt="DS Logo" className="logo" />
      </a>

      <nav
        id="main-navigation"
        className={isMenuOpen ? "nav-open" : ""}
        aria-label="Main navigation"
      >
        <ul className="nav-links">
          <li><a href="#home" {...navLinkProps("home")}>Home</a></li>
          <li><a href="#shop" {...navLinkProps("shop")}>Shop</a></li>
          <li><a href="#categories" {...navLinkProps("categories")}>Categories</a></li>
          <li><a href="#contact" {...navLinkProps("contact")}>Contact</a></li>
        </ul>
      </nav>

      <div className="header-actions">
        {isSearchOpen && (
          <input
            ref={searchInputRef}
            className="header-search"
            type="search"
            aria-label="Search products"
            placeholder="Search products"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        )}
        <button
          className="icon-button search-button"
          type="button"
          aria-label={isSearchOpen ? "Close product search" : "Search products"}
          aria-expanded={isSearchOpen}
          onClick={toggleSearch}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
        </button>
        <button
          className="cart-button"
          type="button"
          aria-label={`Shopping bag, ${cartCount} items`}
          onClick={onCartClick}
        >
          <img src="/cart.svg" alt="" />
          <span>{cartCount}</span>
        </button>
        <button
          className="icon-button menu-button"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={toggleMenu}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path d="m5 5 14 14M19 5 5 19" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Header;