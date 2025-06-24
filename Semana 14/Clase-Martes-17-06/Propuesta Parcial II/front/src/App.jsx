import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom"
import Principal from "./components/Principal"
import AjusteStock from "./components/AjusteStock"

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Principal></Principal>}></Route>
          <Route path="/ajuste" element={<AjusteStock></AjusteStock>}></Route>
          <Route path="/*" element={<Navigate to="/" replace></Navigate>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
