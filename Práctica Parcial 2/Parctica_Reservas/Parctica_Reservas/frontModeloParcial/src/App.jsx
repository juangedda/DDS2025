import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom"
import Menu from "./components/Menu"
import Registro from "./components/Registro"

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Menu></Menu>}></Route>
          <Route path="/registro" element={<Registro></Registro>}></Route>
          <Route path="/*" element={<Navigate to="/" replace></Navigate>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
