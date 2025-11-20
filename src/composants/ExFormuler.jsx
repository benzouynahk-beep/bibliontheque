import React, { useState } from "react";

function ExFormuler() {
  const [matricule, setmatricule] = useState("");
  const [marque, setmarque] = useState("");
  const [dateCirculation, setdateCirculation] = useState("");
  const [couleur, setcouleur] = useState("");
  const [res, setres] = useState(false);

  function Ajouter(event) {
    event.preventDefault();
    setres(true);
  }

  return (
    <div>
      <h1>Gestion de Voitures :</h1>

      <form onSubmit={Ajouter}>
        <label>Matricule :</label>
        <input
          type="text"
          value={matricule}
          onChange={(e) => setmatricule(e.target.value)}
        />
        <br /><br />

        <label>Marque :</label>
        <select onChange={(e) => setmarque(e.target.value)}>
          <option value="BMW">BMW</option>
          <option value="PORSCHE">PORSCHE</option>
          <option value="FERRARI">FERRARI</option>
        </select>

        <br /><br />

        <label>Couleur :</label>
        <input
          type="text"
          value={couleur}
          onChange={(e) => setcouleur(e.target.value)}
        />

        <br /><br />

        <label>Date de Circulation :</label>
        <input
          type="date"
          value={dateCirculation}
          onChange={(e) => setdateCirculation(e.target.value)}
        />

        <br /><br />

        <input type="submit" />
      </form>

      {res && (
        <div>
          <h1>Recapitulatif des informations :</h1>

          <table
            style={{
              borderCollapse: "collapse",
              width: "60%",
              marginTop: "20px",
              textAlign: "center",
              fontSize: "18px",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#333", color: "white" }}>
                <th style={{ border: "1px solid black", padding: "10px" }}>
                  Matricule
                </th>
                <th style={{ border: "1px solid black", padding: "10px" }}>
                  Marque
                </th>
                <th style={{ border: "1px solid black", padding: "10px" }}>
                  Date de Circulation
                </th>
                <th style={{ border: "1px solid black", padding: "10px" }}>
                  Couleur
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td style={{ border: "1px solid black", padding: "10px" }}>
                  {matricule}
                </td>
                <td style={{ border: "1px solid black", padding: "10px" }}>
                  {marque}
                </td>
                <td style={{ border: "1px solid black", padding: "10px" }}>
                  {dateCirculation}
                </td>
                <td style={{ border: "1px solid black", padding: "10px" }}>
                  {couleur}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ExFormuler;