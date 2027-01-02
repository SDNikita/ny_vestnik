import { useParams,NavLink, Link } from "react-router-dom";
import { useEffect, useState } from 'react';
import styles from './FeedPage.module.scss';
import Button from '@mui/material/Button';
import NewsRow from "../../components/NewsRow/NewsRow";
import {BookmarkSimpleIcon, HouseIcon,RssSimpleIcon,StarIcon,ArrowClockwiseIcon} from '@phosphor-icons/react'
import { fetchFeedStories, fetchItem, type FeedType, type HNItem } from '../../api/hakerNews';

function isFeedType(value: string |  undefined): value is FeedType{
    return value === 'top'|| value === 'new'|| value === 'best';
}

const STORIES_PER_PAGE = 7; 

export default function FeedPage(){
    const {type} = useParams(); //категория
    const [data, setData] = useState<HNItem[]>([]);
    // const [isLoading, setIsLoading] = useState(true); //идет ли загрузка
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);//количество порций новостей
    const [refreshCount, setRefreshCount] = useState(0); //счётчик для обновления
    

    useEffect(() => {
        if (!isFeedType(type)) return;
        let active = true;

        const load = async (feedType: FeedType) => {
            // setIsLoading(true);
            setError(null);

        try {
            const ids = await fetchFeedStories(feedType);
            if (!active) return;


            const visibleIds = ids.slice(0, page * STORIES_PER_PAGE); // отображение новостей
            const requests = visibleIds.map(id => fetchItem(id));
            const result = await Promise.all(requests);
            const stories = result.filter(
                (item): item is HNItem => item !== null && !item.deleted && !item.dead //проверка ну существование
            );
            if (active) setData(stories);

        } catch (err: unknown) {
            if (active) {
                setError(err instanceof Error ? err.message : 'Не удалось загрузить ленту');
            }
        } 
        };

        void load(type);

        return () => {
            active = false;
        };
        }, [type,page,refreshCount]);

    // if (isLoading) return <main><p>Загрузка профиля…</p></main>; // заменить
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

                <header className={styles.feedHeader}>
                    <h1 className={styles.brand}>{type === "new" ? 'Новое': type === "top" ? 'Главная': 'Лучшее'}</h1>
                    <Button
                        className={styles.refreshButton}
                        type = 'button'
                        onClick={()=>{
                            setRefreshCount(count=>count+1);
                            setPage(1);
                        }}>
                            <ArrowClockwiseIcon size={20} aria-hidden="true" weight="bold" />
                            Обновить
                    </Button>
                </header>

                <ul className={styles.news}>
                    {data.map(story=>(
                        <NewsRow key = {story.id} story={story}/>
                    ))}
                </ul>
                <div className={styles.loadMore}>
                    <Button
                        type="button"
                        onClick={() => setPage(current => current + 1)}
                        className={styles.buttonNewsMore}>
                        Показать ещё
                    </Button>
                </div>
                
            </section>
            
            
        </main>
    );
}