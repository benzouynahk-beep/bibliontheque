// import React, { useState } from "react";
// import SearchInput from "./SearchInput";
// import SearchSelect from "./SearchSelect";
// import SearchResult from "./SearchResult";

// const list = [
//   { nom: "banane", type: "fruit" },
//   { nom: "orange", type: "fruit" },
//   { nom: "pomme", type: "fruit" },
//   { nom: "raisins", type: "fruit" },
//   { nom: "kiwi", type: "fruit" },
//   { nom: "tomate", type: "legume" },
//   { nom: "carotte", type: "legume" },
//   { nom: "pomme de terre", type: "legume" },
//   { nom: "navet", type: "legume" },
//   { nom: "poivron", type: "legume" }
// ];

// export default function SearchPage() {
//   const [results, setResults] = useState(list);

// // Recherche par input
//   const handleSearchInput = (text) => {
//     const filtered = list.filter((item) =>
//       item.nom.toLowerCase().includes(text.toLowerCase())
//     );
//     setResults(filtered);
//   };

//   // Recherche par type (select)
//   const handleSearchSelect = (type) => {
//     if (type === "all") {
//       setResults(list);
//     } else {
//       const filtered = list.filter((item) => item.type === type);
//       setResults(filtered);
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Page de Recherche</h2>

//       <SearchInput onSearch={handleSearchInput} />

//       <SearchSelect onChangeValue={handleSearchSelect} />

//       <SearchResult data={results} />
//     </div>
//   );
// }