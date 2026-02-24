function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />

      <div className="card-body">
        <h3>{product.name}</h3>
        <p>Categoría: {product.category}</p>
        <h4>COP ${product.price}</h4>

        <div className="buttons">
          <button className="edit">Editar</button>
          <button className="delete">Eliminar</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;