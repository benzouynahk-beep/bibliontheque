import React, { useState, useEffect } from "react";
import axios from "axios"
function TestAPI() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  useEffect(() => {
  axios.get('https://jsonplaceholder.typicode.com/users')
    .then((res) => {
      console.log(res.data);
      setUtilisateurs(res.data);
    })
    .catch((error) => console.error(error));
}, []); // باش يتنفذ غير مرة وحدة

//   useEffect(() => {
//     fetch('https://jsonplaceholder.typicode.com/users')
//       .then((response) => {
//         console.log(response);
//         return response.json();
//       })
//       .then((users) => {
//         console.log(users);
//         setUtilisateurs(users);
//       })
//       .catch((error) => console.error(error));
//   }, []); // [] باش يتنفذ غير مرة وحدة

  return (
    <div>
      {utilisateurs.map((u, index) => (
        <ul key={index}>
          <li>{u.address.street}</li>
        </ul>
      ))}
    </div>
  );
}

export default TestAPI;