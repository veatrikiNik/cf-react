interface CardProps{
    title:string;
    description?:string;
    children:React.ReactNode; // οτιδήποτε μπορει να εμφανισει η ιδια η React
}

const Card = ({title,description}:CardProps) => {
    return (
        <>
            <div className="mx-auto mt-12 max-w-md rounded-lg border border-black bg-white p-6">
                <h2 className="mb-2 text-lg font-bold text-black">t{title}</h2>
                <div className="text-red"></div>
                <p className="description"></p>
            </div>
        </>
    )
}
export default Card;