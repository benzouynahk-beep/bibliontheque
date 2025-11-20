import React, { useState } from "react";

function AjouterLivre({ addLivre }) {

  const [titre, setTitre] = useState("");
  const [auteur, setAuteur] = useState("");
  const [annee, setAnnee] = useState("");
  const [genre, setGenre] = useState("");
  const [note, setNote] = useState("");

  const [erreur, setErreur] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

 
    if (!titre || !auteur || !annee || !genre || !note) {
      setErreur("Tous les champs sont obligatoires !");
      return;
    }

    if (annee < 1500) {
      setErreur("L'année doit être supérieure à 1500 !");
      return;
    }

    if (note < 1 || note > 5) {
      setErreur("La note doit être entre 1 et 5 !");
      return;
    }

    addLivre({
      title: titre,
      author: auteur,
      publicationYear: Number(annee),
      genre: genre,
      rating: Number(note)
    });

    setTitre("");
    setAuteur("");
    setAnnee("");
    setGenre("");
    setNote("");

    setErreur(""); 
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: "20px", padding: "20px", border: "1px solid black" }}>

      <h3>Ajouter un livre</h3>

      {erreur && <p style={{ color: "red" }}>{erreur}</p>}

      <input
        type="text"
        placeholder="Titre"
        value={titre}
        onChange={(e) => setTitre(e.target.value)}
      /><br/>

      <input
        type="text"
        placeholder="Auteur"
        value={auteur}
        onChange={(e) => setAuteur(e.target.value)}
      /><br/>

      <input
        type="number"
        placeholder="Année de publication"
        value={annee}
        onChange={(e) => setAnnee(e.target.value)}
      /><br/>

      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option value="">-- Choisir un genre --</option>
        <option value="Fantasy">Fantasy</option>
        <option value="Dystopian">Dystopian</option>
        <option value="Classic">Classic</option>
        <option value="Romance">Romance</option>
        <option value="Adventure">Adventure</option>
      </select><br/>

      <input
        type="number"
        placeholder="Note (1 - 5)"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      /><br/>

      <button type="submit">Ajouter</button>

     
      <button
        type="button"
        onClick={() => {
          setTitre("");
          setAuteur("");
          setAnnee("");
          setGenre("");
          setNote("");
          setErreur("");
        }}
        style={{ marginLeft: "10px" }}
      >
        Reset
      </button>

    </form>
  );
}

export default AjouterLivre;