import { NavLink, Routes, Route } from 'react-router-dom'
import logo from "./kepek/Logo.png"
import Games from './pages/Games'
import News from './pages/News'
import Teams from './pages/Teams'
import './App.css'

function App() {

  return (
    <>
      <div className='app-wrapper'>
          <header>
            <NavLink to="/" className="brand-logo"><img src={logo} height="200" width="200" alt="" /></NavLink>
            <nav className='nav-Links'>
                <NavLink to="/News" className={({isActive}) => (isActive? 'nav-item active' : 'nav-item')}>News</NavLink>
                <NavLink to="/Teams" className={({isActive}) => (isActive? 'nav-item active' : 'nav-item')}>Teams</NavLink>
                <NavLink to="/Games" className={({isActive}) => (isActive? 'nav-item active' : 'nav-item')}>Games</NavLink>
            </nav>
          </header>


          <main className='main-content'>
              <Routes>
                  <Route path='/News' element={<News/>}/>
                  <Route path='/Teams' element={<Teams/>}/>
                  <Route path='/Games' element={<Games/>}/>
              </Routes>
          </main>
      </div>
    </>
  )
}

export default App
