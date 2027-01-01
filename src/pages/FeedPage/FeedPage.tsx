import { useParams,NavLink, Link } from "react-router-dom";
import { useEffect, useState } from 'react';
import styles from './FeedPage.module.scss';
import Pagination from '@mui/material/Pagination';
import {BookmarkSimpleIcon, HouseIcon,RssSimpleIcon,StarIcon} from '@phosphor-icons/react'
import { fetchFeedStories, fetchItem, type FeedType, type HNItem } from '../../api/hakerNews';

function isFeedType(value: string |  undefined): value is FeedType{
    return value === 'top'|| value === 'new'|| value === 'best';
}

const STORIES_PER_PAGE = 20;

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

            setTotalPages(Math.ceil(ids.length / STORIES_PER_PAGE));

            const start = (page - 1) * STORIES_PER_PAGE;
            const pageIds = ids.slice(start, start + STORIES_PER_PAGE);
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
        <main className={styles.layout}>
            <aside className={styles.sidebar}>
                <Link to="/feed/top" className={styles.brand}>
                    Hacker News
                </Link>

                <nav className={styles.nav} aria-label="Выбор ленты">
                    <NavLink to="/feed/top" onClick={() => setPage(1)}>
                        <HouseIcon size={18} aria-hidden="true" />
                        Главное
                    </NavLink>
                    <NavLink to="/feed/new" onClick={() => setPage(1)}>
                        <RssSimpleIcon size={18} aria-hidden="true" />
                        Новые
                    </NavLink>
                    <NavLink to="/feed/best" onClick={() => setPage(1)}>
                        <StarIcon size={18} aria-hidden="true" />
                        Лучшее
                    </NavLink>
                    <NavLink to="/favorites">
                        <BookmarkSimpleIcon size={18} aria-hidden="true" />
                        Избранное
                    </NavLink>
                </nav>
            </aside>
            
            <section className={styles.content}>

                <header className="feedHeader">
                    <h1 className={styles.brand}>{type === "new" ? 'Новое': type === "top" ? 'Главная': 'Лучшее'}</h1>

                </header>

                <ul className={styles.news}>
                    {data.map(story => (
                    <li key={story.id}>
                        <Link to={`/item/${story.id}`}>
                        {story.title ?? `Публикация ${story.id}`}
                        </Link>
                    </li>
                    ))}
                </ul>
                {/* в мобильной версии заменить на кнопку еще */}
                {totalPages > 1 && (
                    <Pagination
                        aria-label="Полосы газеты"
                        count={totalPages}
                        page={page}
                        onChange={(_, nextPage) => setPage(nextPage)}
                        className={styles.pagination}
                        size = "small"
                        shape="rounded"
                        siblingCount={0}
                        
                    />
                    )}
            </section>
            
            
        </main>
    );
}