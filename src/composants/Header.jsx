function Header() {
  return (
    <header
      style={{
        fontSize: "1.5rem",
        fontWeight: "bold",
        textAlign: "center",
        fontStyle: "italic",
        padding: "8px",
        backgroundColor: "#c49b9bff",
        position: "fixed", 
        top: "0",
        left: "0",
        width: "100%",
        zIndex: "1000" 
      }}
    >
      DEVOFS202 Biblio
    </header>
  );
}

export default Header;