// To Layout component θα περιέχει μέσα το Header το Footer και το children καθως
// το layout θα δηλωθεί ως interface
import Header from "@/components/Header.tsx";
import Footer from "@/components/Footer.tsx";

interface LayoutProps{
    children:React.ReactNode;

}
const Layout =({children}:LayoutProps)=>{
    return (
    //     Δεν ξεχνάω React fragments
        <>
            <Header/>
            <div className="container mx-auto min-h-[95vh] pt-24[95vh]">{children}</div>
            <Footer/>


        </>
    )

}
export default Layout;
