import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <img src="/hero.img.png" alt="DS Fashion Collection" />
      <a className="hero-shop-link" href="#shop">
        Shop now
      </a>
    </section>
  );
}

export default Hero;