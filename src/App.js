import Header from "./composants/Header";
import Footer from "./composants/Footer";
import DashedList from "./composants/DashedList";
import TableList from "./composants/TableList";
import ListLivre from "./composants/ListLivre";
const livres = [
  { title: "1984", author: "George Orwell", publicationYear: 1949, genre: "Dystopian", rating: 4.8 ,prix: 90.97},
  { title: "To Kill a Mockingbird", author: "Harper Lee", publicationYear: 1960, genre: "Classic", rating: 4.9,prix: 70.97 },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", publicationYear: 1925, genre: "Classic", rating: 4.4 ,prix: 15.97 },
  { title: "Pride and Prejudice", author: "Jane Austen", publicationYear: 1813, genre: "Romance", rating: 4.7 ,prix: 97.97},
  { title: "Moby-Dick", author: "Herman Melville", publicationYear: 1851, genre: "Adventure", rating: 4.1 ,prix: 30.97},
  { title: "War and Peace", author: "Leo Tolstoy", publicationYear: 1869, genre: "Historical Fiction", rating: 4.5 ,prix: 58.97},
  { title: "The Alchemist", author: "Paulo Coelho", publicationYear: 1988, genre: "Philosophical Fiction", rating: 4.7 ,prix: 8.97}
];


function App() {
  return (
    <div>
      <Header />
      <Footer />
       <h2>Liste des Livres</h2>
      <DashedList livres={livres} />
       <h2 style={{ textAlign: "center", marginTop: "20px" }}>Table des Livres </h2>
      <TableList livres={livres} />
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>Liste des Livres</h2>
      <ListLivre livres={livres} />
    </div>

  );
}

export default App;
