import React, { useState } from "react";

function Texte() {
  const [message, setMessage] = useState("سلام");
  const [name, setName] = useState("");
  const [nb, setnb] = useState(0);

  const click = (e) => console.log(e.target.value);

  const [nom, setnom] = useState("");
  const [age, setage] = useState(0);
  const [color, setcolor] = useState("black");

  return (
    <div>
      <p>{message}</p>
      <button onClick={() => setMessage("كيف دايرة؟")}>بدل النص</button>

      <br />

      {/* INPUT 1 */}
      <input
        type="text"
        onChange={(e) => setName(e.target.value)}
      />
      <p>النص اللي كتبتي: {name}</p>

      <br />

      {/* COUNTER */}
      <p>Conter : {nb}</p>
      {/* مصلح. onClick ماشي onChange */}
      <button onClick={() => setnb(nb + 1)}>+</button>
      <button onClick={() => setnb(nb - 1)}>-</button>

      <br />

      {/* INPUT 2 */}
      <input type="text" onChange={click} />
      <button onClick={() => console.log("khadija")}>click</button>

      <br /><br /><br />

      {/* NOM + AGE */}
      Nom:
      <input
        type="text"
        placeholder="enter nom..."
        onChange={(e) => setnom(e.target.value)}
      />

      <p style={{ color: color }}>
        Bonjour ma nom : {nom} et ma age : {age}
      </p>

      <button onClick={() => setage(age + 1)}>+</button>
      <button onClick={() => setage(age - 1)}>-</button>

      {/* تغيير اللون */}
      <button onClick={() => setcolor(color === "black" ? "red" : "black")}>
        changer le color
      </button>

      {/* RESET */}
      <button
        onClick={() => {
          setnom("");
          setage(0);
          setcolor("black");
        }}
      >
        Reset
      </button>

      <br /><br /><br />
    </div>
  );
}

export default Texte;