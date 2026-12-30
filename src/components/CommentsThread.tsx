import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchItem, type HNItem } from '../api/hakerNews';


type CommentThread ={
    ids: number[];
};

export default function CommentsThread({ids}: CommentThread){
    const [comments, setComment] = useState<HNItem[]>([]);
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
                            <p>{comment.text}</p>
                        </div>
                    )}

                    {comment.kids && comment.kids.length > 0 &&(
                        <CommentsThread ids={comment.kids}/>
                    )}
                </li>
            ))}
        </ul>
    );
}