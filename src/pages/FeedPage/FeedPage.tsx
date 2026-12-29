import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from 'react';
import { fetchFeedStories, fetchItem, type FeedType, type HNItem } from '../../api/hakerNews';
function isFeedType(value: string |  undefined): value is FeedType{
    return value === 'top'|| value === 'new'|| value === 'best';
}


export default function FeedPage(){
    const {type} = useParams();
    const [data, setData] = useState<HNItem[]>([]);
    const [isLoading, setIsLoading] = useState(true); //идет ли загрузка
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    useEffect(() => {
        if (!isFeedType(type)) return;
        let active = true;

        const load = async (feedType: FeedType) => {
            setIsLoading(true);
            setError(null);

        try {
            const ids = await fetchFeedStories(feedType);
            if (!active) return;

            setTotalPages(Math.ceil(ids.length / 5));

            const start = (page - 1) * 5;
            const pageIds = ids.slice(start, start + 5);
            const requests = pageIds.map(id => fetchItem(id));
            const result = await Promise.all(requests);
            const stories = result.filter(
                (item): item is HNItem => item !== null && !item.deleted && !item.dead
            );
            if (active) setData(stories);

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
        }, [type,page]);

    if (isLoading) return <main><p>Загрузка профиля…</p></main>; // заменить
    if (error) return <main><p role="alert">{error}</p></main>;
    if (!data) return <main><p>В этой ленте пока нет новостей</p></main>;// заменить не нравиться мне эта часть, также сделать и вдугих файлах
    return(
        <main>
        <h1>Лента: {type}</h1>
        <nav aria-label="Выбор ленты">
            {/* {' '} - убрать когда добавлю стили */}
            <Link to="/feed/top" onClick={() => setPage(1)}>Top</Link>{' '}
            <Link to="/feed/new" onClick={() => setPage(1)}>New</Link>{' '}
            <Link to="/feed/best" onClick={() => setPage(1)}>Best</Link>
        </nav>
        <ul>
        {data.map(story => (
          <li key={story.id}>
            <Link to={`/item/${story.id}`}>
              {story.title ?? `Публикация ${story.id}`}
            </Link>
          </li>
        ))}
      </ul>
      {totalPages > 1 && (
        <nav aria-label="Полосы газеты">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                ← Назад
            </button>

            <span> Полоса {page} из {totalPages} </span>

            <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
                Вперёд →
            </button>
        </nav>
    )}
    </main>
    );
}