# Creación de la Estructura Básica

# Crear un nuevo proyecto React con Vite

1. Abre una terminal y ejecuta el siguiente comando para crear el proyecto:
npm create vite@latest mi-proyecto-react --template react
Aquí mi-proyecto-react es el nombre del proyecto. Puedes cambiarlo por otro.
2. Accede al directorio del proyecto recién creado:
cd mi-proyecto-react
3. Instala las dependencias necesarias:
npm install
4. Inicia el servidor de desarrollo:
npm run dev

Esto abrirá la aplicación predeterminada de React en tu navegador en 
http://localhost:5173.

En el directorio src, vamos a crear una carpeta llamada components donde 
organizaremos nuestros componentes. Dentro de esta carpeta, crearemos las 
carpetas de cada componente:

    ● Header.jsx
    ● Nav.jsx
    ● Main.jsx
    ● Gallery.jsx
    ● Footer.jsx

Además, dentro de cada carpeta de un componente crearemos una archivo css
con el mismo nombre de cada componente.

Estructura del proyecto:
src/
├── components/
│ ├── Header.jsx
│ ├── Nav.jsx
│ ├── Main.jsx
│ ├── Gallery.jsx
│ └── Footer.jsx
├── index.css
├── App.jsx
└── main.jsx