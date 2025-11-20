import React, { useState } from "react";

function Formuler() {
  const [nom, setnom] = useState("");
  const [age, setage] = useState(0);
  const [ville, setville] = useState("");
  const [res, setres] = useState(false);
  const [gener, setgener] = useState("");
  const villes = ["Tanger", "Fes", "Rabat"];

  function Ajouter(event) {
    event.preventDefault();
    setres(true);
  }

  return (
    <div>
      <form onSubmit={Ajouter}>
        <label>Nom complet:</label>
        <input type="text" value={nom} onChange={(e) => setnom(e.target.value)} />
        <br />

        <label>Age:</label>
        <input type="text" value={age} onChange={(e) => setage(e.target.value)} />
        <br />

        <label>Ville:</label>
        <select value={ville} onChange={(e) => setville(e.target.value)}>
          {villes.map((a, i) => (
            <option key={i} value={a}>{a}</option>
          ))}
        </select>
        <br />

        <input type="radio" name="gener" value="Homme" onChange={(e) => setgener(e.target.value)} /> Homme
        <input type="radio" name="gener" value="Femme" onChange={(e) => setgener(e.target.value)} /> Femme
        <br />

        <input type="submit" value="Ajouter" />
      </form>

      {res && (
        <div>
          <p>{nom}</p>
          <p>{age}</p>
          <p>{ville}</p>
          <p>{gener}</p>
        </div>
      )}
    </div>
  );
}

export default Formuler;