import { useState } from 'react'
import './App.css'
import authService from './services/authService'
import Login from './components/Login.jsx'
import ProductList from './components/ProductList.jsx'
import "bootstrap/dist/css/bootstrap.min.css"

function App() {
  const [user, setUser] = useState(null)

  const handleLogout = () => {
    authService.logout()
    setUser(null)
  }

  return (
    <div>
      {!user ? (
        <Login onLogin={setUser} />
      ) : (
        <>
          <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container-fluid">
              <span className="navbar-brand">Demo Productos</span>
              <div className="d-flex align-items-center ms-auto">
                <span className="me-3 text-white fw-bold">
                  Bienvenido, {user.name}
                </span>
                <button
                  className="btn btn-outline-light"
                  onClick={handleLogout}
                >
                  Cerrar sesión
                </button>
              </div>
            </div>
          </nav>
          <ProductList />
        </>
      )}
    </div>
  );
}


export default App
