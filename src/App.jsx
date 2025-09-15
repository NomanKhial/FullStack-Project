import React from 'react'
import { Route, Routes } from 'react-router'
import { routes } from "./pages/routes.js";
import "./index.css"
import Footer from './Components/Footer.jsx';
function App() {
  return (
   <>
    <Routes>
      {
        routes.map((route, id)=> <Route path={route.rName} Component={route.Component} />)
      }
    </Routes>
    <Footer/>
   </>
  )
}

export default App
