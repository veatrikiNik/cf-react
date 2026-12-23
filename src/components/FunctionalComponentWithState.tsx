import {useState} from "react";

const FunctionalComponentWithState= ()=>{
    // Δηλώσαμε initialValue 0
    //το αποτέλεσμα της γραμμης19 έρχεται και αποθηκευεται στο count στη γραμμή 6
    const [count, setCount] = useState(0);

    // Μπορώ στα state να δηλώνω και άλλους τύπους π.χ Generics
    // τα Generics υπενθυμίζεται ότι υλοποιούνται με angle brackets

    //Παραδείγματα δήλωσης state με τύπο Generics

    //const [user, setUser] = useState<User | null>(null);
    //const [item, setItem] = useState<Item[]>([])


    const increaseCount = ()=>{
        //η setCount κανει re-render
        setCount(count + 1);
    }


    return(
        <>
            <h1 className="text-center">Count: {count}</h1>
            <div className="text-center">
                <button className="bg-black  text-white py-2 px-4 rounded" onClick={increaseCount}>
                    Increase
                </button>
            </div>
        </>
    )
}
export default FunctionalComponentWithState;

//Σημείωση: