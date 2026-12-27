import { useParams } from "react-router-dom";

export default function NewsPage(){
    const {id} = useParams();
    return(
        <main>
            <h1>Новость: {id}</h1>
        </main>
        
    );
}