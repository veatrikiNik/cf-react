// Πρωτο βημα εισάγω το Component από τη βιβλιοθήκη της React
import {Component} from "react"

//Inheritance
class ClassComponent extends Component {
    render(){
        const title = "I am a Class component"
        return <h1>{title} </h1>
        //Θα μπορούσα εδω να καλέσω και αλλο component απο αυτά που έχω δημιουργησει, μεσα στο return πάντα
        // σε αυτη την περίπτωση χρηση παρενθεσεων στο return
    }
}

//Απαραίτητη εντολή αυτή για "καλεσμα προς τα εξω" και χρηση του component
export default ClassComponent
// Σημείωση η React μπορει να εκτελέσει ενα Component περισσότερες από μία φορές