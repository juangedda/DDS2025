import Menu from '../components/Menu'
import Registro from '../components/Registro'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path= "/" element={<Menu></Menu>}></Route>
          <Route path= "/registro" element={<Registro></Registro>}></Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
