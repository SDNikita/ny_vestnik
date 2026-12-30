// import style from "./ProfilePage.module.scss"
import { useParams,Link } from "react-router-dom";
import { useEffect, useState } from 'react';
import { fetchUser, type HNUser } from '../../api/hakerNews';
import NotFound from '../NotAFound/NotAFound';
import HnText from '../../components/HnText';


export default function ProfilePage(){
    const {username} = useParams();
    const [user, setUser] = useState<HNUser | null>(null);
    const [isLoading, setIsLoading] = useState(true); //идет ли загрузка
    const [error, setError] = useState<string | null>(null);

    useEffect(()=>{
        if(!username) return;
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
    
            void load(username);
    
            return () => {
                active = false;
            };
            }, [username]);

    if (!username) return <NotFound />;
    if (isLoading) return <main><p>Загрузка профиля…</p></main>; // заменить
    if (error) return <main><p role="alert">{error}</p></main>;
    if (!user) return <NotFound />; //заменить
    return(
        <main>
            <header>
                <p>Карточка автора</p>
                <h1>{user.id}</h1>
            </header>

            <dl>
                <dt>Карма</dt>
                <dd>{user.karma}</dd>

                <dt>На Hacker News с</dt>
                <dd>{new Date(user.created * 1000).toLocaleDateString('ru-RU')}</dd>
            </dl>
            {user.about && (
            <section>
                <h2>Об авторе</h2>
                <HnText text={user.about} />
            </section>
            )}

            <Link to="/feed/top">Вернуться в ленту</Link>
        </main>
    );
}