import React from "react";

// -------------------- Liste --------------------
function Liste() {
  const noms = ["Ali", "Sara", "Fatima"];

  return (
    <ul>
      {noms.map((nom, index) => (
        <li key={index}>{nom}</li>
      ))}
    </ul>
  );
}

// -------------------- Users --------------------
function Users() {
  const users = [
    { id: 1, name: "Ali", age: 20 },
    { id: 2, name: "Sara", age: 25 },
  ];

  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>
          {user.name} a {user.age} ans
        </p>
      ))}
    </div>
  );
}

// -------------------- Test --------------------
function Test() {
  const users = [15, 1, 2];

  return (
    <div>
      {users.map((user, index) => (
        <p key={index}>{user * 2}</p>
      ))}
    </div>
  );
}

// -------------------- Aya --------------------
const personnes = [
  { id: 1, nom: "Rami", age: 33, estMember: true },
  { id: 2, nom: "Fatihi", age: 24, estMember: false },
  { id: 3, nom: "Chakib", age: 45, estMember: true },
  { id: 4, nom: "Mounir", age: 37, estMember: false },
];

function Aya() {
  const membres = personnes.filter((c) => c.estMember === true);

  return (
    <div>
      {membres.map((v) => (
        <p key={v.id}>{v.nom}</p>
      ))}
    </div>
  );
}

// -------------------- Kh --------------------
function Kh(props) {
  return (
    <div>
      <h1>salut {props.name1} {props.prenom}</h1>
      <h1>salut {props.prenom}</h1>
      {props.children}
    </div>
  );
}

// -------------------- Message (class component + state) --------------------
class Message extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      message: "Bien venu visiteur",
      btnMessage: "l'inscription",
    };
  }

  inscription = () => {
    this.setState({
      message: "Votre inscription est effectuée",
      btnMessage: "Merci",
    });
  };

  render() {
    return (
      <div>
        <h2>{this.state.message}</h2>
        <button onClick={this.inscription}>
          {this.state.btnMessage}
        </button>
      </div>
    );
  }
}


function Salma(){
const vill=[
{value: "casablanca" },
 {value: "rabat"},
{value: "marrakech",}];
return(
    <div>
    <select name="" id="">
    {
        vill.map((a,index)=>
            (<option key={index}>{a.value}</option>

            )
        
        )

}
 
</select>
</div>
)
}






function S(){
const vill=[
 "casablanca" ,
 "rabat",
 "marrakech",];
return(
    <div>
    <select name="" id="">
    {
        vill.map((a,index)=>
            (<option key={index}>{a}</option>

            )
        
        )

}
 
</select>
</div>
)
}



function Khadija(){ 
    const longer=[
 "React" ,
 "Java",
 "Python",];
 return(
    <ol>
        { 
        longer.map((k,index)=>(
            <li key={ index}>{ k}</li>
        )
            
       

    )
         }
    </ol>
 )

}




// -------------------- EXPORTS --------------------
export { Kh };
export { Message};
export { Aya };
export { Liste };
export { Test };
export { Users };
export { Salma};
export { S};
export { Khadija};
