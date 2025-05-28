import './App.css'
import {BrowserRouter, Route, Routes, Navigate} from "react-router-dom"
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Conctac'
import Menu from './components/Menu'
import Tiempo from './components/Tiempo'
import Tabla from './components/Tabla'

function App() {

  return(
    <BrowserRouter>
      <div className='container-fluid'>

        <div className='row'>
          {/*Menu Lateral*/}
          <div className='col-3'>
            <Menu></Menu>
          </div>
          <div className='col-9'>
            <Routes>
              <Route path='/' element={<Home/>}/>
              <Route path='/about' element={<About/>}/>
              <Route path='/contact' element={<Contact/>}/>
              <Route path='/tiempo' element={<Tiempo ciudad="Córdoba Capital" provincia="Córdoba" pais="Argentina" temperatura="8" humedad="45"/>}></Route>
              <Route path='/Productos' element={<Tabla></Tabla>}></Route>
            </Routes>
          </div>
        </div>

    
      </div>
    </BrowserRouter>
  )

}

export default App
