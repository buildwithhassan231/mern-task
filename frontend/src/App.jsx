
import { Route,  Routes } from 'react-router-dom'
import Home from './pages/Home'
import SortPage from './pages/SortPage'

function App() {
  

  return (
    <>
  
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sort" element={<SortPage />} />
      </Routes>
  
    </>
  )
}

export default App
