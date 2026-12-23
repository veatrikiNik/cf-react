const Footer=()=> {
    const currentYear = new Date().getFullYear()
    return (
        <>
            <footer className="bg-cf-dark-gray text-white">
                <div className="container mx-auto py-8 px-4 text-center">
                    {/*Με αυτό τον τρόπο γράφω copyright*/}
                    &copy; {currentYear} CodingFactory. All Rights Reserved.



                </div>

            </footer>
        </>
    )

}
export default Footer;