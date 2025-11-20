import React, { useState } from "react";
import HeaderEx from "./composants/HeaderEx";
import Lunette from "./composants/Lunette";
import Texte from "./composants/Texte";

// ✔ التصحيح هنا: خاص تكون بحرف كبير
// import Formuler from "./composants/Formuler";
import { categories } from "./composants/Data";
import ExFormuler from "./composants/ExFormuler";
import TestAPI from "./composants/TesteApi";



function App() {

  // const lunettes = [
  //   { titre: "ORIA", categorie: "FEMME", prix: "790 DHS", photo: "logo192.png", conceptrice: "Asmae YOUALA" },
  //   { titre: "FELIZ", categorie: "ENFANT", prix: "590 DHS", photo: "logo192.png" },
  //   { titre: "GALILEA", categorie: "FEMME", prix: "790 DHS", photo: "logo192.png" },
  //   { titre: "AUSTIN POLARIZED", categorie: "HOMME", prix: "790 DHS", photo: "logo192.png" },
  //   { titre: "MASON", categorie: "HOMME", prix: "796 DHS", photo: "logo192.png" },
  //   { titre: "MAGIC MOANA", categorie: "FEMME", prix: "1198 DHS", photo: "logo192.png" }
  // ];

  // const lunettesListStyle = {
  //   display: 'grid',
  //   gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  //   gap: '20px',
  //   padding: '20px'
  // };

  // const lunetteCardStyle = {
  //   border: '1px solid #ccc',
  //   borderRadius: '8px',
  //   padding: '10px',
  //   textAlign: 'center',
  //   backgroundColor: '#f9f9f9',
  //   transition: 'transform 0.2s'
  // };

  // const imgStyle = {
  //   maxWidth: '100%',
  //   height: 'auto',
  //   borderRadius: '4px'
  // };

  // const [selectedCategory, setSelectedCategory] = useState(""); 

  // const filteredLunettes = selectedCategory
  //   ? lunettes.filter((lnt) => lnt.categorie === selectedCategory)
  //   : lunettes;

  return (
    <div>
      {/* <Texte/>

      <HeaderEx title="Lunettes de Luxe">
        {categories.map((a, i) => (
          <button key={i} onClick={() => setSelectedCategory(a)}>{a}</button>
        ))}
      </HeaderEx> */}

      {/* <div style={lunettesListStyle}>
        {filteredLunettes.map((a, i) => (
          <div
            key={i}
            style={lunetteCardStyle}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <img src={a.photo} alt={a.titre} style={imgStyle} />
            <h3>Titre : {a.titre}</h3>
            <h3>Categorie : {a.categorie}</h3>
            <h3>Prix : {a.prix}</h3>
          </div>
        ))}
      </div> */}
      {/* <Formuler /> */}
      {/* <ExFormuler /> */}
      <TestAPI />
      
    </div>
  );
}

export default App;