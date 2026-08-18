import React from 'react'
import AboutMe from './AboutMe'
import Home from './Home'
import Contact from './Contact'
import Skills from './Skills' 
import './App.css'
import {Routes,Route,Link} from 'react-router-dom'

const App = () => {
  return (
    <div>
      <div className='BB'>
        <Link to='/'>Home</Link>
        <Link to='AboutMe'>Aboutme</Link>
        <Link to='/Skills'>Skills</Link>
        <Link to='/Contact'> Contact</Link>       
      </div>
  <div>
<Routes>
  <Route path='/' element={<Home></Home>} />
  <Route path='/AboutMe' element={<AboutMe />} />
  <Route path='/Skills' element={<Skills />} />
  <Route path='/Contact' element={<Contact />} />
</Routes>

  </div>
    </div>
  )
}

export default App
