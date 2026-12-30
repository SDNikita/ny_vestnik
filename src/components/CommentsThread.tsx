import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchItem, type HNItem } from '../api/hakerNews';
import HnText from './HnText';

type CommentThread ={
    ids: number[];
};

export default function CommentsThread({ids}: CommentThread){
    const [comments, setComment] = useState<HNItem[]>([]);
    const [expandedIds, setExpandedIds] = useState<number[]>([]); //для комментариев
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(()=>{
        let active =true;

        const loadComment = async()=>{
            setIsLoading(true);
            setError(null);

            try{
                const result = await Promise.all(ids.map(id=>fetchItem(id)));
                const  loadedComments = result.filter(
                    (item): item is HNItem => item !== null && item.type === 'comment'
                );
                if (active) setComment(loadedComments);

            }catch  (err){
                if (active) {
                    setError(err instanceof Error ? err.message : 'Не удалось загрузить комментарии');
                }
            }finally{
                if (active) setIsLoading(false);
            }
        }; 
    void loadComment();

        return () => {
        active = false;
        };
    }, [ids]);


    if (isLoading) return <p>Загрузка комментариев…</p>;
    if (error) return <p role="alert">{error}</p>;
    if (comments.length === 0) return null;

    return(
        <ul>
            {comments.map(comment=>(
                <li key = {comment.id}>
                    {comment.deleted || comment.dead ? (<p>Комментарий недоступен.</p>):(
                        <div>
                            {comment.by && (
                                <Link to={`/user/${encodeURIComponent(comment.by)}`}>
                                    {comment.by}
                                </Link>
                            )}
                            {comment.text && <HnText text={comment.text} />}
                        </div>
                    )}

                    {comment.kids && comment.kids.length > 0 &&(
                        <div>
                            {/* Потом переделать мне не нравиться как это реализовано */}
                            <button 
                                type="button"
                                aria-expanded={expandedIds.includes(comment.id)}
                                onClick={() => {
                                    setExpandedIds(current =>current.includes(comment.id) ? current.filter(id => id !== comment.id): [...current, comment.id]);
                                }}
                            >
                                {expandedIds.includes(comment.id)? 'Скрыть ответы': `Показать ответы (${comment.kids.length})`}
                            </button>

                            {expandedIds.includes(comment.id) && (
                            <CommentsThread ids={comment.kids} />
                            )}
                        </div>
                    )}
                </li>
            ))}
        </ul>
    );
}