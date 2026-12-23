interface UserProps{
    id:number;
    name:string;
}
// Ο users είναι ενας Πίνακς με δεδομενα τύπου UserProps
const users:UserProps[] = [
    {id:1, name:"John Doe"},
    {id:2, name:"Johnson"},
    {id:3, name:"John"},
];

// Παρακάτω UserList ειναι μια arrow function. Και επειδή το όνομα αρχείου ως convention
// παιρνει το όνομα μίας function για αυτο έχω δωσει αυτό το όνομα στο αρχειο
const UserList= ()=> {
    return(
        <>
            <div className ="text-center">
                <p className= "font-bold underline underline-offset-4"> User List </p>
                    <ul>
                        {users.map((user)=>(
                            <li key={user.id}>{user.name}</li>
                        ))}

                    </ul>



            </div>

        </>
    )

}
//Συνηθέστερο λάθος όταν δεν μου εμφανίζει τίποτα είναι να μην έχω βάλει καθόλου το export
export default UserList;