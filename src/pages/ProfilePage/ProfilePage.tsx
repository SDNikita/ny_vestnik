// import style from "./ProfilePage.module.scss"
import { useParams } from "react-router-dom";
import { useEffect, useState } from 'react';
import { fetchUser, type HNUser } from '../../api/hakerNews';
import NotFound from '../NotAFound/NotAFound';

export default function ProfilePage(){
    const {userName} = useParams();
    const [user, setUser] = useState<HNUser | null>(null);
    const [isLoading, setIsLoading] = useState(true); //идет ли загрузка
    const [error, setError] = useState<string | null>(null);

    useEffect(()=>{
        if(!userName) return;
        let active = true;

        const load = async(name:string)=>{
            setIsLoading(true);
            setError(null);

            try {
                const result = await fetchUser(name);
                if (active) setUser(result);
            } catch (err: unknown) {
                if (active) {
                    setError(err instanceof Error ? err.message : 'Не удалось загрузить профиль');
                }
            } finally {
                if (active) setIsLoading(false);
                }
            };
    
            void load(userName);
    
            return () => {
                active = false;
            };
            }, [userName]);

    if (!userName) return <NotFound />;
    if (isLoading) return <main><p>Загрузка профиля…</p></main>; // заменить
    if (error) return <main><p role="alert">{error}</p></main>;
    if (!user) return <NotFound />; //заменить
    return(
        <main>
            <h1>{user.id}</h1>
            <p>Карма: {user.karma}</p>
            <p>Дата регистрации: 
                {new Date(user.created * 1000).toLocaleDateString('ru-RU')}
            </p>
            {user.about && <div>{user.about}</div>}
        </main>
    );
}