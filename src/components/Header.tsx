import logo from '../assets/logo.png';
//Εφόσον τώρα μέσα στο αρχείο vite.config.ts έχουμε προσθέσει alias, η παραπάνω γραμμή
// θα μπορούσε να γραφεί και ως '@/assets/logo.png'
const Header= ()=>{
    return (
        <>
            {/*Θέτω το z index σε μία τιμή μεγαλύτερη από το περιεχόμενο ωστε το header να εμφανίζεται
            πάντα πάνω από το περιεχόμενο, εστω z-50 */}
            <header className="bg-cf-dark-red fixed w-full z-50">
                {/*mx-auto --> margin x auto*/}
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <a href="/">
                    {/* Η παρακάτω γραμμή σημαίνει ότι όταν ο χρήστης πατάει το logo
                    nνα τον επιστρέφει στην αρχική σελίδα*/}
                        <img src={logo} alt="" className="my-4 h-16"/>
                    </a>

                    <nav className="flex gap-4 text-white font-medium">
                    {/*Με hover θα γίνεται υπογράμμιση της λέξης Home και ο χρηστης θα οδηγειται στην αρχικη*/}
                        <a href="/" className="text-white hover:underline hover:underline-offset-4">Home</a>
                    </nav>
                </div>


            </header>
        </>
    )
}
export default Header;


// Η ονομασία του αρχείου πρέπει να είναι ίδια με το όνομα του function. Αυτό ειναι convention