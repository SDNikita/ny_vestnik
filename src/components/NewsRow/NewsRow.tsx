import { Link } from "react-router-dom";
import { useState } from 'react';
import { readFavoritesId, toggleFavorite } from '../../utils/favorites';
import {BookmarkSimpleIcon, ChatCircleIcon} from '@phosphor-icons/react';
import {  type HNItem } from '../../api/hakerNews';
import styles from './NewsRow.module.scss'
import IconButton from '@mui/material/IconButton';
function getDomain(url?:string):string | null{
    if (!url) return null;

    try{
        return new URL(url).hostname || null;
    }catch{
        return null;
    }
}



export default function NewsRow({ story }: { story: HNItem }){

    const publishedAt = story.time === undefined ? null : new Date(story.time * 1000);//время
    const domain = getDomain(story.url)
    const commentCount = story.descendants ??0;
    const itemPath = `/item/${story.id}`;
    const [isFavorite, setIsFavorite] = useState(() =>readFavoritesId().includes(story.id));


    function handleToggleFavorite() {
        const updatedIds = toggleFavorite(story.id);
        setIsFavorite(updatedIds.includes(story.id));
    }

    return(
        <li className={styles.newsRow}>
            <time className={styles.newsTime} dateTime={publishedAt?.toISOString()}>
                    {publishedAt?.toLocaleTimeString('ru-RU', {
                        hour: '2-digit',
                        minute: '2-digit',
                    }) ?? '—'}
                </time>

            <div className={styles.newsBody}>   
                

                <Link to ={itemPath} className={styles.newsTitle} >
                    {story.title ?? 'Публиуация ${story.id}'}
                </Link>

                <div className={styles.newsMeta}>
                    {story.by &&(
                        <Link to={`/user/${encodeURIComponent(story.by)}`}
                            className={styles.newsBy}>
                            {story.by}
                        </Link>
                    )}
                    {domain && story.url && (
                        <a
                            className={styles.newsDomain}
                            href={story.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {domain}
                        </a>
                    )}
                    
                    {publishedAt && (
                        <span>{publishedAt.toLocaleDateString('ru-RU')}</span>
                    )}
                </div>


            </div>

            <div className={styles.newsStats}>
                    {story.score !== undefined &&(
                        <span className={styles.newsScores}>+{story.score}</span>
                    )}

                    <Link
                        className={styles.newsComment}
                        to={`${itemPath}#discussion`} 
                        aria-label={`Комментарии: ${commentCount}`}>
                            <ChatCircleIcon size={24} aria-hidden="true" />
                            <span>{commentCount}</span>
                    </Link>
                    <IconButton
                        type="button"
                        size="small"
                        className={styles.favoriteButton}
                        aria-label="Избранное"
                        onClick={handleToggleFavorite}
                        >
                        <BookmarkSimpleIcon size={32} aria-hidden="true" weight={isFavorite ? 'fill' : 'regular'}/>
                    </IconButton>
            </div>


        </li>
    );
}