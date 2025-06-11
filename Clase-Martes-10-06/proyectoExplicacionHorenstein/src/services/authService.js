// devuelve un obj hardcodead por el momento

const fakeUser = {
    id: 1,
    name: "Pedro",
    email: "pedro@mail.com"
}

// simular JWT desde API

const fakeJWT = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fake.payload.signature"


// función login, logout y crear usuario

const authService = {
    login: (email, password) =>{
        new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === "pedro@mail.com" && password === "123456"){
                    resolve({
                        user: fakeUser,
                        token: fakeJWT
                    })
                } else {
                    reject(new Error("EMail o contraseña incorrectos"))
                }
            }, 1000)
        })
    },

    logout: () => {
        sessionStorage.removeItem("jwtToken")
    },

    getToken: () => {
        return sessionStorage.getItem("jwtToken")
    }
}


export default authService