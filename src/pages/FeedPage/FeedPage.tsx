import { useParams } from "react-router-dom";


export default function FeedPage(){
    const {type} = useParams();

    return(
        <main>
            <h1>Лента: {type}</h1>
        </main>
    );
}