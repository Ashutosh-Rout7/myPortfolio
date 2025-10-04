import './App.css'
import {Route, Routes} from 'react-router-dom'
import Home from './Components/Home'
import Navbar from './Components/Navbar'
import About from './Components/About'
import Skill from './Components/Skill'
import Project from './Components/Project'
import Contact from './Components/Contact'
import Footer from './Components/Footer'
import {ToastContainer } from 'react-toastify'
function App() {
  
  return (
    <div>
      <Navbar/>
        <Routes>
           <Route
          path="/"
          element={
            <>
              <Home />
              <About />
              <Skill />
              <Project />
              <Contact />
              <Footer />
            </>
          }
        />
          <Route path='/home' element={<Home/>}></Route>
           <Route path='/about' element={<About/>}></Route>
            <Route path='/skill' element={<Skill/>}></Route>
             <Route path='/project' element={<Project/>}></Route>
              <Route path='/contact' element={<Contact/>}></Route>
               <Route path='/footer' element={<Footer/>}></Route>
        </Routes>

        <ToastContainer />
    </div>
  )
}

export default App
