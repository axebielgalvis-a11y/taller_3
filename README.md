# 🚀 TECH SHOP - Tienda de Tecnología

Aplicación web desarrollada con **React + Vite + Material UI** que simula una tienda online de productos tecnológicos, donde los usuarios pueden explorar dispositivos, ver ofertas, agregar artículos a favoritos y gestionar su cuenta.

El proyecto utiliza una **arquitectura modular basada en features**, lo que permite una organización clara, escalable y mantenible del código.

---

## ✨ Características Principales

- 🛍️ Exploración de productos tecnológicos (laptops, smartphones, accesorios)
- 🏷️ Sección de ofertas y promociones
- ❤️ Gestión de productos favoritos
- 👤 Panel de usuario con gestión de cuenta
- 🛒 Simulación de proceso de compra
- 📱 Diseño responsive y accesible
- ⚡ Optimizado con Vite

---

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca principal
- **Vite** - Build tool y entorno de desarrollo
- **Material UI 5** - Biblioteca de componentes
- **JavaScript (ES6+)** - Lenguaje de programación
- **React Hooks** - Manejo de estado y efectos
- **Arquitectura Feature-Based** - Organización modular
- **ESLint** - Linting y calidad de código

---

## 📁 Estructura del Proyecto

TECH_SHOP/
│
├── public/ # Archivos públicos
│ ├── img/ # Imágenes
│ ├── videos/ # Videos
│ └── robots.txt
│
├── src/
│ │
│ ├── features/ # Módulos por funcionalidad
│ │ └── auth/ # Módulo de autenticación
│ │ ├── Components/ # Componentes UI
│ │ │ ├── Account.jsx
│ │ │ ├── Favorite.jsx
│ │ │ └── Shopping.jsx
│ │ └── hooks/ # Lógica específica
│ │ ├── useAccount.jsx
│ │ └── useShopping.jsx
│ │
│ ├── layout/ # Estructura principal
│ │ ├── components/
│ │ │ ├── Header.jsx # Navegación
│ │ │ ├── Content.jsx # Contenedor principal
│ │ │ └── Footer.jsx # Pie de página
│ │ └── hooks/
│ │
│ ├── view/ # Vistas y productos
│ │ ├── components/
│ │ │ ├── ProductCard.jsx # Tarjeta de producto
│ │ │ └── OfferBanner.jsx # Banner de ofertas
│ │ └── hooks/ # Hooks personalizados
│ │ ├── useState.jsx
│ │ ├── useEffect.jsx
│ │ ├── useContext.jsx
│ │ ├── useReducer.jsx
│ │ ├── useMemo.jsx
│ │ ├── useRef.jsx
│ │ ├── useCallback.jsx
│ │ ├── useFavorites.jsx # Gestión de favoritos
│ │ └── useOnlineStatus.jsx # Estado de conexión
│ │
│ ├── shared/ # Recursos compartidos
│ │ └── styles/
│ │ └── Index.css # Estilos globales
│ │
│ ├── App.jsx # Componente principal
│ ├── main.jsx # Punto de entrada
│ └── routes.jsx # Configuración de rutas
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js


---

## 🧩 Arquitectura del Proyecto

El proyecto utiliza una **arquitectura modular basada en features**, donde cada módulo agrupa:

- **components/** → Interfaz de usuario
- **hooks/** → Lógica reutilizable
- **pages/** → Páginas principales

### Ventajas:
✅ Código más organizado y mantenible  
✅ Escalabilidad del proyecto  
✅ Separación clara de responsabilidades  
✅ Reutilización de lógica con hooks personalizados  

---

## 🔐 Módulo Auth (Autenticación)

### Account.jsx
Gestión completa de cuenta de usuario:
- Registro de nuevos usuarios
- Edición de perfil
- Subida de imagen de perfil
- Eliminación de cuenta

### Favorite.jsx
Sistema de productos favoritos:
- Agregar/quitar productos a favoritos
- Persistencia local de datos
- Visualización de productos guardados

### Shopping.jsx
Simulación de proceso de compra:
- Selección de artículos
- Resumen de compra
- Checkout simulado

---

## 🧱 Layout (Estructura Visual)

### Header.jsx
Barra de navegación principal con acceso a:
- Laptops
- Smartphones
- Accesorios
- Ofertas especiales

### Content.jsx
Contenedor dinámico que renderiza:
- Catálogo de productos
- Detalles de producto
- Resultados de búsqueda

### Footer.jsx
Información institucional:
- Contacto
- Políticas de devolución
- Redes sociales
- Enlaces útiles

---

## 📱 Módulo View (Productos)

### ProductCard.jsx
Componente reutilizable que muestra:
- 🖼️ Imagen del producto
- 📝 Nombre y modelo
- 🏷️ Marca
- 💰 Precio actual
- ⚙️ Especificaciones técnicas (RAM, almacenamiento, procesador)

### OfferBanner.jsx
Destaca productos en promoción:
- Temporizador de ofertas limitadas
- Descuentos especiales
- Productos destacados

---

## 🧠 Hooks Personalizados

### Hooks de React implementados:
- **useState** - Manejo de estado local
- **useEffect** - Efectos secundarios
- **useContext** - Estado global
- **useReducer** - Lógica de estado compleja
- **useMemo** - Valores memoizados
- **useRef** - Referencias DOM
- **useCallback** - Funciones memoizadas

### Hooks personalizados:
- **useFavorites** - Gestión de favoritos con localStorage
- **useOnlineStatus** - Detección de conectividad

---

## ♿ Accesibilidad (a11y)

La aplicación incluye mejoras de accesibilidad:

- **Atributos aria-label** en botones y controles
- **Textos alternativos** en imágenes de productos
- **Landmarks semánticos** (header, main, footer)
- **Componentes accesibles** de Material UI
- **Navegación por teclado** soportada
- **Contraste de colores** optimizado
- **Compatibilidad** con lectores de pantalla

---

## 📈 Mejoras Futuras

- [ ] Integración con API real de productos (Best Buy API, Fake Store API)
- [ ] Sistema de autenticación completo con Firebase
- [ ] Carrito de compras funcional con cálculo de envío
- [ ] Filtros avanzados por categoría, precio y especificaciones
- [ ] Sistema de pago simulado con Stripe
- [ ] Panel de administración para gestión de inventario
- [ ] Base de datos con MongoDB o Firebase
- [ ] Modo oscuro/claro personalizable
- [ ] Reviews y valoraciones de productos
- [ ] Comparativa de productos lado a lado

---

## 👨‍💻 Autor

**Axebiel Jair Galvis Alaña**

Proyecto desarrollado como práctica de:
- ⚛️ React y Vite
- 🏗️ Arquitectura modular por features
- 🪝 Hooks personalizados y lógica reutilizable
- ♿ Accesibilidad web (a11y)
- 🎨 Interfaces modernas con Material UI
- ✅ Buenas prácticas de desarrollo frontend

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

---

⭐ **¡Si te gusta este proyecto, no olvides darle una estrella!** ⭐