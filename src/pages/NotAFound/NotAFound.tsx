import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main>
      <h1>Страница не найдена</h1>
      <Link to="/feed/top">Вернуться в ленту</Link>
    </main>
  );
}