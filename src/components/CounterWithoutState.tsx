//  Plain JS logic
const CounterWithoutState = ()=>{
    let count = 0;
    const increasedCount = () =>{
        count++;
        console.log(count)
    }


    return(
        <>
            <h1 className="text-center">Count: {count}</h1>
            <div className="text-center">
                <button className="bg-black  text-white py-2 px-4 rounded" onClick={increasedCount}>
                    Increase
                </button>
            </div>
        </>
    )

}
export default CounterWithoutState;

//Σημείωση: Με την λογικη που χρησιμοποιήσαμε εδώ του JS, όταν πατάμε το button Increase δεν αλλάζει η τιμη του \
// στο UI αλλά μόνο στο Inspect -> Console. 3η Βινετοδιάλεξη λεπτό 15:20'
// Αυτο το πρόβλημα ερχεται να λύσει το state στη React δηλαδή το να "θυμαται την τιμή"