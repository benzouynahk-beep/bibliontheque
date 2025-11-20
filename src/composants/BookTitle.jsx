function BookTitle(props){
    return(
        <label htmlFor="">
            Title:{props.title}
            <br />
            <input  onChange ={props.onTitleChqnge} value={props.title}/>
        </label>
    )
}
export default BookTitle;