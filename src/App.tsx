import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/feed/top" replace />} />

        <Route
          path="/feed/top"
          element={
            <main>
              <h1>Нью-Йоркский вестник</h1>
              <p>Лента Top</p>
            </main>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App