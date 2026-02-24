function Avatar({ name, image }) {
  return (
    <div className="avatar">
      <img src={image} alt={name} />
      <h3>{name}</h3>
    </div>
  );
}

function Props() {
  return (
    <div className="props">
      <h1>Props React</h1>
      <p>
        Este componente demuestra el uso de props en React.
      </p>

      <div className="avatars">
        <Avatar
          name="Katsuko Saruhashi"
          image="https://upload.wikimedia.org/wikipedia/commons/5/59/Katsuko_Saruhashi.jpg"
        />
        <Avatar
          name="Aklilu Lemma"
          image="https://upload.wikimedia.org/wikipedia/commons/4/4e/Aklilu_Lemma.jpg"
        />
        <Avatar
          name="Lin Lanying"
          image="https://upload.wikimedia.org/wikipedia/commons/3/34/Lin_Lanying.jpg"
        />
      </div>
    </div>
  );
}

export default Props;