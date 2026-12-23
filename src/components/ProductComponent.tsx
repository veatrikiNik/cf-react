import App from "../App.tsx";

interface ProductProps{
    // Θα ήταν το ίδιο εδώ εάν έγραφα type αντί για Interface
    // το prop περνάει εξωτρεικά στο component, και ειναι μόνο read-only από το component
    name:string;
    price:number;
}
//To παραπάνω θα ήταν ισοδύναμο με:
// interface ProductProps{
//     name:string;
// }
// interface ProductProps{
//     price:number;
// }
// Οταν χρησιμοποιώ το ίδιο ονομα interface τότε γινεται implicitly inheritance και κληρονομει και
// το προηγούμενο χωρις να τα προσθεσω με & όπως εαν είχα type.



function ProductComponent({name, price}: ProductProps){
    return(
        <>
        <div>
            <h2>{name}</h2>
            <p>{price}€</p>
        </div>
        </>

    );
}
 export default ProductComponent;