interface Props{
    title?:string; //? <- optional

}

const ArrowFunctionalComponentWithProps=({title}:Props)=> {

    // H παρακάτω γραμμή από tailwind για styling
    return <h1 className="text-center text-xl font-bold mt-12">{title}</h1>
}
export default ArrowFunctionalComponentWithProps;