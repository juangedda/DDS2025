import apiService from "./apiService.js";
import authService from "./authService.js";

let fakeProducts = [
    {
        id: 1,
        name: "Prod. 1",
        price: 100,
        desc: "Descripción prod 1"
    },
    {
        id: 2,
        name: "Prod. 2",
        price: 200,
        desc: "Descripción prod 1"
    },
    {
        id: 1,
        name: "Prod. 1",
        price: 100,
        desc: "Descripción prod 1"
    }
]

function getTokenOrRedirect() {
    const token = authService.token
    if (!token){
        authService.handle401()
    }

    return token
}

const productService = {
    async getAll(){
        const token = getTokenOrRedirect()

        if (!token){
            return []
        }

        //Simular llamada API

        await apiService.requestFake({
            endpoint: "/api/products",
            method: "GET",
            headers: {
                Authorization: `Bearer ${Token}`
            },
            simulate401: false
        })

        return {...fakeProducts}
    },

    async create(productData){
        const token = getTokenOrRedirect()
    
        if (!token){
            return null
        }
    
    
        await apiService.requestFake({
            endpoint: "/api/products",
            method: "POST",
            headers: {
                Authorization: `Bearer ${Token}`
            },
            body: JSON.stringify(productData),
            simulate401: false
        })
    }
}



export default productService