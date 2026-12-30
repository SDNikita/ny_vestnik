import { Link } from 'react-router-dom';
import styles from './NotAFound.module.scss'

export default function NotFound() {
  return (
    <main className={styles.page}>
      <article className={styles.paper}>
        <header className={styles.masthead}>
          HACKER NEWS
        </header>

        <h1 className={styles.heading}>
          <span className={styles.code}>404</span>
          <span className={styles.divider} aria-hidden="true">◆</span>
          <span className={styles.message}>Страница не найдена</span>
        </h1>

        <Link className={styles.homeLink} to="/feed/top">
          На первую полосу
        </Link>
      </article>
    </main>
  );
}