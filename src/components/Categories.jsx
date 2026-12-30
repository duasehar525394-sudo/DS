import "./Categories.css";

const categories = [
  {
    name: "Tops & Shirts",
    image: "/files/noarrow_tops_and_shirts.png",
  },
  {
    name: "Bottoms",
    image: "/files/noarrow_bottoms.png",
  },
  {
    name: "Dresses",
    image: "/files/noarrow_dresses.png",
  },
  {
    name: "Outerwear",
    image: "/files/noarrow_outerwear.png",
  },
  {
    name: "Bags",
    image: "/files/noarrow_bags.png",
  },
  {
    name: "Accessories",
    image: "/files/noarrow_accessories.png",
  },
];

function Categories() {
  return (
    <section className="categories" id="categories">
      <h2 className="section-title">Shop by Category</h2>
      <p className="section-description">Explore our latest collections</p>
      <div className="category-container">
        {categories.map((category) => (
          <article className="category-card" key={category.name}>
            <img src={category.image} alt={category.name} />
          </article>
        ))}
      </div>
    </section>
  );
}

export default Categories;
