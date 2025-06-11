/**
* apiService: Simula un template para llamadas a una API real.
* - Si recibe simulate401, simula un error 401 y redirecciona.
* - Espera un objeto con endpoint, método, headers, body y simulate401.
* - Puedes reemplazar esta función más adelante por fetch o axios.
*/
const apiService = {
    async requestFake({ endpoint, method = "GET", headers = {}, body = null, simulate401 = false }) {
    // Simula un pequeño delay como si fuera una llamada real a una API
    await new Promise(res => setTimeout(res, 500));
    
    // Si simulate401 es true, simulamos un error 401 (No autorizado)
    if (simulate401) {
    this.handle401();
    throw new Error("No autorizado: sesión expirada");
    }
    
    // Por ahora, sólo simula una respuesta exitosa
    return { ok: true, data: "Respuesta fake", status: 200 };
    },
    
    // Manejo centralizado del error 401: borra el token y redirige al login con mensaje
    handle401() {
    sessionStorage.removeItem("jwtToken");
    window.location.href = "/?expired=1";
    }
    };
    
    export default apiService;