function SidebarForm() {
  return (
    <div className="sidebar">
      <h3>Agregar producto</h3>

      <label>Nombre del producto</label>
      <input type="text" placeholder="Ej: Auriculares Bluetooth" />

      <div className="row">
        <div>
          <label>Precio (COP)</label>
          <input type="number" />
        </div>

        <div>
          <label>Stock</label>
          <input type="number" />
        </div>
      </div>

      <label>Categoría</label>
      <select>
        <option>Selecciona una categoría</option>
        <option>Audio</option>
        <option>Periféricos</option>
      </select>

      <label>URL de imagen</label>
      <input type="text" placeholder="https://..." />

      <button className="add-btn">Agregar</button>
    </div>
  );
}

export default SidebarForm;