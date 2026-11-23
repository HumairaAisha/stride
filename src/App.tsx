import './index.css'
import LandingPage from './Pages/LandingPage'
import Profile from './Pages/Profile'
import { Routes, Route } from 'react-router-dom'


function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/profile' element={<Profile/>}/>
    </Routes>

  
    </>
  )
}

export default App
