🚀 TECH SHOP - Tienda de Tecnología
Aplicación web desarrollada con React + Vite + Material UI que simula una tienda online de productos tecnológicos, donde los usuarios pueden explorar dispositivos, ver ofertas, agregar artículos a favoritos y gestionar su cuenta.

El proyecto utiliza una arquitectura modular basada en features, lo que permite una organización clara, escalable y mantenible del código.

🛠️ Tecnologías utilizadas
React 18

Vite

Material UI 5

JavaScript (ES6+)

React Hooks

Arquitectura Feature-Based

ESLint

📁 Estructura del proyecto
text
TECH_SHOP
│
├── .vscode
├── node_modules
│
├── public
│   ├── img
│   ├── videos
│   └── robots.txt
│
├── src
│   │
│   ├── features
│   │   └── auth
│   │       ├── Components
│   │       │   ├── Account.jsx
│   │       │   ├── Favorite.jsx
│   │       │   └── Shopping.jsx
│   │       ├── hooks
│   │       │   ├── useAccount.jsx
│   │       │   └── useShopping.jsx
│   │       └── pages
│   │
│   ├── layout
│   │   ├── components
│   │   │   ├── Content.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Header.jsx
│   │   ├── hooks
│   │   └── pages
│   │
│   ├── view
│   │   ├── components
│   │   │   ├── ProductCard.jsx
│   │   │   └── OfferBanner.jsx
│   │   ├── hooks
│   │   │   ├── customHooks.jsx
│   │   │   ├── useCallback.jsx
│   │   │   ├── useContext.jsx
│   │   │   ├── useEffect.jsx
│   │   │   ├── useFavorites.jsx
│   │   │   ├── useMemo.jsx
│   │   │   ├── useOnlineStatus.jsx
│   │   │   ├── useReducer.jsx
│   │   │   ├── useRef.jsx
│   │   │   └── useState.jsx
│   │   └── pages
│   │
│   ├── shared
│   │   └── styles
│   │       └── Index.css
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── routes.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── Realme.md
└── vite.config.js
🧩 Arquitectura del proyecto
El proyecto utiliza una arquitectura modular basada en features, donde cada módulo agrupa:

components → interfaz de usuario

hooks → lógica reutilizable

pages → páginas principales

Esto permite:

✅ Código más organizado
✅ Mejor mantenimiento
✅ Escalabilidad del proyecto
✅ Separación clara de responsabilidades

🔐 Módulo Auth
Este módulo gestiona las funcionalidades relacionadas con el usuario.

Account.jsx
Permite:

Registrar usuarios

Editar información del perfil

Subir imagen de perfil

Eliminar cuenta

Favorite.jsx
Permite gestionar los productos favoritos del usuario (laptops, smartphones, accesorios, etc.).

Shopping.jsx
Simula el proceso de compra o selección de artículos tecnológicos.

🧱 Layout
Define la estructura visual principal de la aplicación.

Header.jsx
Barra de navegación principal con acceso a categorías (Laptops, Smartphones, Accesorios, Ofertas).

Content.jsx
Contenedor donde se renderizan las diferentes vistas de productos.

Footer.jsx
Pie de página con información de contacto, políticas de devolución y redes sociales.

📱 Módulo View
Contiene los componentes que muestran los productos tecnológicos disponibles.

ProductCard.jsx
Componente que representa un artículo tecnológico dentro de la tienda mostrando:

Imagen del producto

Nombre del dispositivo

Marca y modelo

Precio actual

Especificaciones técnicas principales (RAM, almacenamiento, procesador)

OfferBanner.jsx
Sección de productos en promoción o descuento con temporizador de ofertas limitadas.

🧠 Hooks personalizados
Dentro de view/hooks se incluyen implementaciones personalizadas de hooks de React para entender su funcionamiento:

useState

useEffect

useContext

useReducer

useMemo

useRef

useCallback

También incluye:

useFavorites
Gestión de productos favoritos con persistencia local.

useOnlineStatus
Detecta si el usuario está online o offline para mostrar notificaciones de conectividad.

🎨 Shared
Contiene recursos compartidos del proyecto.

styles
Archivos de estilos globales de la aplicación con tema personalizado de Material UI.
♿ Accesibilidad
La aplicación incluye mejoras de accesibilidad como:

atributos aria-label en botones y controles

textos alternativos alt en imágenes de productos

landmarks semánticos (header, main, footer)

componentes accesibles de Material UI

soporte para navegación por teclado

contraste de colores optimizado

Esto mejora la compatibilidad con lectores de pantalla y herramientas de accesibilidad.

📈 Mejoras futuras
Integración con API real de productos tecnológicos (e.g., Best Buy API, Fake Store API)

Sistema de autenticación completo con Firebase

Carrito de compras funcional con cálculo de envío

Filtros avanzados por categoría, precio, marca y especificaciones

Sistema de pago simulado con Stripe

Panel de administración para gestión de inventario

Base de datos de productos con MongoDB o Firebase

Modo oscuro/claro personalizable

Reviews y valoraciones de productos

Comparativa de productos lado a lado

👨‍💻 Autor
Proyecto desarrollado como práctica de:

React y Vite

Arquitectura modular por features

Hooks personalizados y lógica reutilizable

Accesibilidad web (a11y)

Interfaces modernas con Material UI

Buenas prácticas de desarrollo frontend

Hecho por: Axebiel Jair Galvis Alaña