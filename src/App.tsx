import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Nav from './pages/Nav'

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service/:id" element={<div>Детали услуги</div>} />
      </Routes>
    </>
  )
}

export default App
