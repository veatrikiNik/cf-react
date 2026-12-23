// To Layout component θα περιέχει μέσα το Header το Footer και το children καθως
// το layout θα δηλωθεί ως interface
import Header from "@/components/Header.tsx";
import Footer from "@/components/Footer.tsx";

interface LayoutProps{
    children:React.ReactNode;
    pageTitle: string;

}
const Layout =({children, pageTitle}:LayoutProps)=>{
    return (
        //     Δεν ξεχνάω React fragments
        <>
            <Header/>
            {/*πρόσθεα padding top pt-26 γιατί υπερκαλυπτόταν*/}
            {/*Για να πιάσει όλο το πλάτος της σελίδας θα πρεπει να βγάλω όλο το mx-auto*/}
            <div className="container mx-auto bg-cf-gray text-white text-center py-2 pt-26">{pageTitle}</div>
            <main className="container mx-auto min-h-[95vh] pt-24[95vh]">{children}</main>

            <Footer/>


        </>
    )

}
export default Layout;