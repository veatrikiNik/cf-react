import logo from '../assets/logo.png';
const Header= ()=>{
    return (
        <>
            {/*Θέτω το z index σε μία τιμή μεγαλύτερη από το περιεχόμενο ωστε το header να εμφανίζεται
            πάντα πάνω από το περιεχόμενο, εστω z-50 */}
            <header className="bg-cf-dark-red fixed w-full z-50">
                {/*mx-auto --> margin x auto*/}
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <img src={logo} alt="" className="my-4 h-16"/>
                </div>


            </header>
        </>
    )
}
export default Header;


// Η ονομασία του αρχείου πρέπει να είναι ίδια με το όνομα του function. Αυτό ειναι convention