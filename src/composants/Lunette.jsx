function Lunette(props){ 
    return(
        <div>
            {/* <img src={ props.photo } alt="" />
            <h3>Titre :{ props.titre }</h3>
            <h3>Categorie:{ props.categorie }</h3>
             <h3>Prix:{ props.prix }</h3> */}
             {props.children}
        </div>
    )
 }
export default Lunette;