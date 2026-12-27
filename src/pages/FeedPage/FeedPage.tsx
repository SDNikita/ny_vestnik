import { useParams } from "react-router-dom";
import { useEffect, useState } from 'react';
import { fetchFeedStories, type FeedType } from '../../api/hakerNews';

function isFeedType(value: string |  undefined): value is FeedType{
    return value === 'top'|| value === 'new'|| value === 'best';
}


export default function FeedPage(){
    const {type} = useParams();
    const [data, setData] = useState<number[]>([]);
    const [isLoading, setIsLoading] = useState(true); //идет ли загрузка
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!isFeedType(type)) return;
        let active = true;

        const load = async (feedType: FeedType) => {
            setIsLoading(true);
            setError(null);

        try {
            const result = await fetchFeedStories(feedType);
            if (active) setData(result);
        } catch (err: unknown) {
            if (active) {
                setError(err instanceof Error ? err.message : 'Не удалось загрузить ленту');
            }
        } finally {
            if (active) setIsLoading(false);
            }
        };

        void load(type);

        return () => {
            active = false;
        };
        }, [type]);


    return(
        <main>
        <h1>Лента: {type}</h1>

        {isLoading && <p>Загрузка…</p>}
        {error && <p role="alert">{error}</p>}

        {!isLoading && !error && (
        <ul>
            {data.slice(0, 5).map(id => (
            <li key={id}>{id}</li>
            ))}
        </ul>
        )}
    </main>
    );
}