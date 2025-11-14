import React, { useState } from "react";
import Livre from "./Livre";

function ListLivre({ livres }) {
  const [genreFilter, setGenreFilter] = useState("All");
  const [searchTitle, setSearchTitle] = useState("");

  // 1️⃣ فلترة حسب genre
  let filteredLivres = livres.filter(livre =>
    genreFilter === "All" ? true : livre.genre === genreFilter
  );

  // 3️⃣ بحث حسب العنوان
  filteredLivres = filteredLivres.filter(livre =>
    livre.title.toLowerCase().includes(searchTitle.toLowerCase())
  );

  return (
    <div style={{ textAlign: "center" }}>
      {/* Dropdown للفلترة و input للبحث */}
      <div style={{ margin: "20px 0" }}>
        <select
          value={genreFilter}
          onChange={e => setGenreFilter(e.target.value)}
        >
          <option value="All">Tous les genres</option>
          <option value="Dystopian">Dystopian</option>
          <option value="Classic">Classic</option>
          <option value="Romance">Romance</option>
          <option value="Adventure">Adventure</option>
          <option value="Historical Fiction">Historical Fiction</option>
          <option value="Philosophical Fiction">Philosophical Fiction</option>
        </select>

        <input
          type="text"
          placeholder="Rechercher par titre"
          value={searchTitle}
          onChange={e => setSearchTitle(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
      </div>

      {/* عرض الكتب */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {filteredLivres.map((livre, index) => (
          <Livre key={index} livre={livre} />
        ))}
      </div>
    </div>
  );
}

export default ListLivre;