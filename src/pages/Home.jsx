import ProductCard from "../products/ProductCard";
import SidebarForm from "../products/SidebarForm";

const products = [
  {
    id: 1,
    name: "Auriculares Bluetooth",
    category: "Audio",
    price: "159.900",
    image:
      "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd"
  },
  {
    id: 2,
    name: "Teclado Mecánico",
    category: "Periféricos",
    price: "249.000",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  }
];

function Home() {
  return (
    <div className="container">
      <div className="products">
        <h2>Productos</h2>

        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      <SidebarForm />
    </div>
  );
}

export default Home;