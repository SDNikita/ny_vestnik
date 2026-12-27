// import style from "./ProfilePage.module.scss"

import { useParams } from "react-router-dom";

export default function ProfilePage(){
    const {userName} = useParams();
    return(
        <main>
            <h1>Профиль: {userName}</h1>
        </main>
    );
}