// Πρωτο βημα εισάγω το Component από τη βιβλιοθήκη της React
import {Component} from "react"

//Inheritance
class ClassComponent extends Component {
    render(){
        const title = "I am a Class component"
        return <h1>{title} </h1>
    }
}

//Απαραίτητη εντολή αυτή για "καλεσμα προς τα εξω" και χρηση του component
export default ClassComponent