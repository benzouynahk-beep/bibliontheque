
function LivreImg() {
  return (
    <img 
      src="book.webp" 
      alt="Livre" 
      style={{ width: "120px", height: "160px", objectFit: "cover", marginBottom: "10px" }}
    />
  );
}
function LivreTitle({ title, author }) {
  return <h3>{title} - {author}</h3>;
}

function LivrePrice({ prix }) {
  return <p>Prix : {prix} DH</p>;
}

function Livre({ livre }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      margin: "10px",
      width: "200px",
      textAlign: "center"
    }}>
      <LivreImg />
      <LivreTitle title={livre.title} author={livre.author} />
      <LivrePrice prix={livre.prix} />
    </div>
  );
}

export default Livre;