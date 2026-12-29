import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { readFavoritesId, toggleFavorite } from '../../utils/favorites'
import { fetchItem, type HNItem } from '../../api/hakerNews';
import NotFound from '../NotAFound/NotAFound';

export default function FavoritesPage(){
    const [ids, setIds] = useState(readFavoritesId);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [items, setItems] = useState<HNItem[]>([]);
    
    useEffect(()=>{
        let active = true;
        const load = async()=>{
            setError(null);
            setIsLoading(true);


            try{
                const request = ids.map(id=>fetchItem(id));//проход по данным
                const result = await Promise.all(request);
                //защита от устаревшего ответа
                if (active) {
                    setItems(result.filter((item): item is HNItem => item !== null));
                }
            }catch (err: unknown){
                if (active) {
                    setError(err instanceof Error ? err.message : 'Не удалось загрузить тзбранное');
                }
            }finally{
                if (active) setIsLoading(false);
            }
        };

        void load();

        return () => {
            active = false;
        };
        }, [ids]);

    if (isLoading) return <main><p>Загрузка избранного…</p></main>; 
    if (error) return <main><p role="alert">{error}</p></main>;
    if (!ids) return <NotFound />; // заменить 

    return(
        <main>
            <h1>Избранное</h1>
            {ids.length === 0&& <p>Здесь появятся сохраненные новости</p>}

            <ul>
            {ids.map(id => {
                const item = items.find(item => item.id === id);

                return (
                <li key={id}>
                    {item && !item.deleted && !item.dead ? (
                    <Link to={`/item/${id}`}>{item.title ?? `Публикация ${id}`}</Link>
                    ) : (
                    <span>Публикация {id} недоступна</span>
                    )}
                    {' '}
                    <button onClick={() => setIds(toggleFavorite(id))}>Удалить</button>
                </li>
                );
            })}
            </ul>
        </main>
    );
}