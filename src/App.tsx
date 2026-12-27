import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import FeedPage from './pages/FeedPage/FeedPage'
import ProfilePage from './pages/ProfilePage/ProfilePage'
import FavoritesPage from './pages/FavoritesPage/FavoritesPage'
import NewsPage from './pages/NewsPage/NewsPage'
import NotAFound from './pages/NotAFound/NotAFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/feed/top" replace />} />
        <Route path="/feed/:type" element={<FeedPage />} />
        <Route path="/user/:username" element = {<ProfilePage/>}/>
        <Route path="/favorites" element = {<FavoritesPage/>}/>
        <Route path="/item/:id" element = {<NewsPage/>}/>
        <Route path="*" element = {<NotAFound/>}/>
      </Routes>
    </BrowserRouter>
  )
}