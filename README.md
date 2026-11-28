# BeatStore 🎧

E-commerce desarrollado con **React** + **Vite** enfocado en equipamiento DJ, controladores, mixers y música electrónica, con autenticación y base de datos en la nube mediante **Firebase** (Authentication y Cloud Firestore).

🔗 **Demo en vivo:** [beat-store-six-wheat.vercel.app](https://beat-store-six-wheat.vercel.app)

## Funcionalidades principales

- **Catálogo en Firestore:** visualización de productos almacenados en Cloud Firestore, con opción de importación inicial desde `public/productos.json`.
- **Búsqueda y filtrado:** buscador en tiempo real por nombre o categoría y filtros dinámicos por categoría con paginación.
- **Detalle de producto:** vista individual con información del producto, selección de cantidad y agregado al carrito.
- **Carrito de compras (`CartContext`):** sumar y restar cantidades, eliminar ítems, vaciar carrito, cálculo de totales y confirmación de compra.
- **Autenticación y control de acceso (`AuthContext` + `ProtectedRoute`):** inicio de sesión y registro con Firebase Auth, restringiendo las acciones de crear, editar y eliminar productos al rol administrador.

## Tecnologías utilizadas

- **React** + **Vite**
- **React Router DOM**
- **Context API** (`AuthContext`, `CartContext`)
- **Firebase Authentication** y **Cloud Firestore**
- **Vercel** (despliegue y rewrites para SPA)

## Instalación y ejecución en local

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/NellaDB-rgb/BeatStore.git
   cd BeatStore

## Credenciales de acceso (Panel Administrador)

- **Usuario:** `admin@gmail.com`
- **Contraseña:** `admin123`