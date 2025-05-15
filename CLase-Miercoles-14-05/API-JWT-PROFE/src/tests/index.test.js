// Escenarios de prueba

import request from 'supertest'

//describe que va a hacer un get a /api/productos/:id (va x param) y se quiere que pase las dos pruebas (es lo que tenemos que hacer)
// cambiar el código del router privado
describe("GET /api/productos/:id", function () {
    it("Respuesta OK codigo 200 con un objeto encontrado ", async () => { // alternativa que busca un producto y lo obtiene
        const res = await request("localhost:3000").get(
            "/api/productos/1"

            // CAMBIAR LA PETICIÓN HTTP PARA QUE EMVÍE JWT TOKEN (apunte)

        )
        expect(res.statusCode).toEqual(200)
        expect(res.headers["content-type"]).toEqual("application/json; charset=utf-8");
        expect(res.body).toEqual(
            expect.objectContaining({
                "id": 1,
                "nombre": expect.any(String)
            })
        );
    }
    )
    it("Respuesta código 404 con mensaje objeto no encontrado", async () => { // alternativa que busca un producto y no lo obtiene
        const res = await request("localhost:3000").get(
            "/api/productos/99"
        );
        expect(res.statusCode).toEqual(404);
        expect(res.body).toEqual(
            expect.objectContaining(
                { mensaje: 'Producto inexistente!' }
            )
        );
    }
    )
});