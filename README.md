Tecnologías utilizadas

Frontend: React, TypeScript y Vite.

Backend: Node.js y Express.

Base de datos: MongoDB.

Lenguajes: JavaScript y TypeScript.

3. Instalación y ejecución

Para instalar las dependencias del proyecto:

npm install

Para iniciar el frontend:

npm run dev

Para iniciar el servidor backend:

npm run server

Es necesario tener ambos servidores en funcionamiento para que la aplicación pueda comunicarse correctamente con la API.

4. Variables de entorno

El proyecto utiliza variables de entorno para configurar la conexión con la API y la base de datos.

Frontend (.env):

VITE_API_URL=URL 

Backend (.env):

MONGODB_URL= URL
PORT=PUERTO DEL SERVIDOR

Estas variables permiten configurar las conexiones sin tener que escribir las direcciones directamente en el código.

5. Endpoints de la API

La API REST permite realizar las operaciones necesarias para gestionar los productos de la cafetería.

Método

Endpoint

Descripción

GET

/api/products

Obtener todos los productos.

POST

/api/products

Añadir un nuevo producto.

PUT

/api/products/:id

Editar un producto existente.

DELETE

/api/products/:id

Eliminar un producto.

Las peticiones se gestionan desde el servicio product.service.ts, que se encarga de la comunicación entre el frontend y el backend.

6. Organización del proyecto

El proyecto está organizado en diferentes carpetas para separar las funcionalidades:

hooks: gestión de la lógica de los productos.

middlewares: gestión de errores.

models: modelos de productos y usuarios.

pages: páginas de la aplicación.

routes: rutas de la API.

services: comunicación con el backend.

store: gestión del estado de los productos.

types: definición de los tipos de datos utilizados.

7. Funcionalidades desarrolladas

Consulta de los productos de café.

Creación de nuevos productos.

Edición de productos existentes.

Eliminación de productos.

Almacenamiento de los datos en MongoDB.

Conexión entre la interfaz React y la API REST.