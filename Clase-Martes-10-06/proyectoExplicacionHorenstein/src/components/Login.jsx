import React, {useState} from "react";
import authService from "../services/authService";

export default function Login({onLogin}){
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const params = new URLSearchParams(window.location.search)
    const sessionExpired = params.get("expired")

    const handleSubmit = async (e) => {
        e.preventDefault()

        setError("")
        try{
            const {user, token} = await authService.login(email, password)
            sessionStorage.setItem("jwtToken", token)
            onLogin(user)
        }
        catch(err){
            setError(err.mensaje)
        }

        return (
            <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
              <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow" style={{ minWidth: 340 }}>
                <h2 className="mb-4 text-center">Iniciar Sesión</h2>
                {sessionExpired && (
                  <div className="alert alert-warning">
                    Tu sesión ha expirado. Por favor vuelve a iniciar sesión.
                  </div>
                )}
                {error && <div className="alert alert-danger">{error}</div>}
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">Ingresar</button>
              </form>
            </div>
          );
    }
}

