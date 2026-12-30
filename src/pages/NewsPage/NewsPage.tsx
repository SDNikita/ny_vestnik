import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from 'react';
import { fetchItem, type HNItem } from '../../api/hakerNews';
import NotFound from '../NotAFound/NotAFound'
import { readFavoritesId, toggleFavorite } from '../../utils/favorites'
import CommentThread from '../../components/CommentsThread'
import HnText from '../../components/HnText';

export default function NewsPage(){
    const {id} = useParams();
    const itemId  = Number(id);
    const isValidId = /^\d+$/.test(id ?? '') && Number.isSafeInteger(itemId) && itemId > 0;

    const [item, setItem] = useState<HNItem | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [favoriteIds, setFavoriteIds] = useState(readFavoritesId);
    useEffect(()=>{
        if(!isValidId) return;
        let active = true;

        const load = async () => {
            setIsLoading(true);
            setError(null);

        try {
            const result = await fetchItem(itemId);
            if (active) setItem(result);
        } catch (err: unknown) {
            if (active) {
                setError(err instanceof Error ? err.message : 'Не удалось загрузить новость');
            }
        } finally {
            if (active) setIsLoading(false);
            }
        };

        void load();
        return ()=>{
            active = false;
        };
        

    },[itemId,isValidId]);

    if (!isValidId) return <NotFound />;
    if (isLoading) return <main><p>Загрузка новости…</p></main>; //потом ззаменить на компонент загрузки
    if (error) return <main><p role="alert">{error}</p></main>;
    if (!item || item.deleted || item.dead) return <NotFound />; // заменить

    return(
        <main>
            <h1>{item.title ?? 'Публикация'}</h1>

            {item.by &&(
                <p>
                    Автор: <Link to={`/user/${encodeURIComponent(item.by)}`}>{item.by}</Link>
                </p>
            )}
            {item.text && <HnText text={item.text} />}
            {item.url && <p><a href={item.url}>Открыть источник</a></p>}
            <button onClick={() => setFavoriteIds(toggleFavorite(item.id))}>
                {favoriteIds.includes(item.id) ? 'Убрать из избранного' : 'В избранное'}
            </button>

            <p><Link to="/favorites">Открыть избранное</Link></p>

            <section>
                <h2>Обсуждение</h2>
                {item.kids && item.kids.length >0 ? (<CommentThread key={item.id} ids={item.kids} />) : (
                    <p>Комментариев пока нет.</p>
                    )
                }
            </section>

        </main>
        
        
    );
}