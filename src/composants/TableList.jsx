function TableList({ livres }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",    
        marginTop: "30px"
      }}
    >
      <table
        style={{
          width: "80%",             
          borderCollapse: "collapse",
          textAlign: "center",      
        }}
      >
        <thead>
          <tr>
            <th style={{ border: "2px solid #b8b7b7ff", padding: "8px" }}>Titre</th>
            <th style={{ border: "2px solid #b8b7b7ff", padding: "8px" }}>Auteur</th>
            <th style={{ border: "2px solid #b8b7b7ff", padding: "8px" }}>Anne</th>
            <th style={{ border: "2px solid #b8b7b7ff", padding: "8px" }}>Genre</th>
            <th style={{ border: "2px solid #b8b7b7ff", padding: "8px" }}>Note</th>
          </tr>
        </thead>
        <tbody>
          {livres.map((livre, index) => (
            <tr key={index}>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{livre.title}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{livre.author}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{livre.publicationYear}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{livre.genre}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{livre.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableList;