import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import About from './Components/About'
import Skills from './Components/Skills'
import Projects from './Components/Projects'
import Contact from './Components/Contact'
import Home from './Components/Home'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'

function App() {

  return (


    // Using Routers 
    // <div>
    //   <Router>
    //     <div className="w-full bg-blue-600 py-4 sti top-0 left-0 shadow-md z-50">
    //       <nav className='bg-blue-600 p-4'>
    //         <ul className="flex justify-center gap-10 text-white font-semibold text-lg ">
    //           <li><Link to="/">Home</Link></li>
    //           <li><Link to="/about">About</Link></li>
    //           <li><Link to="/skills">Skills</Link></li>
    //           <li><Link to="/projects">Projects</Link></li>
    //           <li><Link to="/contact">Contact</Link></li>
    //         </ul>
    //       </nav>
    //     </div>
    //     <Routes>
    //       <Route path='/' element={< Home />} />
    //       <Route path='/about' element={< About />} />
    //       <Route path='/skills' element={< Skills />} />
    //       <Route path='/projects' element={< Projects />} />
    //       <Route path='/contact' element={< Contact />} />
    //     </Routes>
    //   </Router>
    //   <footer className='bg-slate-800'>hii</footer>
    //  </div>
    <div>
      <Navbar/>
      <div id="home"><Home /></div>
      <div id="about"><About /></div>
      <div id="skills"><Skills /></div>
      <div id="projects"><Projects /></div>
      <div id="contact"><Contact /></div>
      <Footer/>
    </div>
  )
};

export default App;
