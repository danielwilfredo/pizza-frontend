# Pizza Online Frontend

Aplicación frontend para una tienda de pizzas construida con React y Vite. El proyecto consume el backend ubicado en la carpeta `backend/` y está preparado para trabajar con autenticación por cookie, catálogo público, carrito persistente e historial de pedidos.

## Objetivo del proyecto

La app permite:

- Ver el catálogo de pizzas sin iniciar sesión.
- Agregar pizzas al carrito de manera global y persistente.
- Iniciar sesión para finalizar la compra.
- Registrar una cuenta nueva con un flujo de verificación por correo.
- Ver el historial de pedidos del cliente autenticado.

## Tecnologías y librerías

- React 19: construcción de la interfaz con componentes y hooks.
- Vite: servidor de desarrollo y build de producción.
- React Router DOM: navegación entre páginas y protección de rutas.
- Tailwind CSS 4: estilos utilitarios para toda la interfaz.
- @tailwindcss/vite: integración de Tailwind con Vite.

## Estructura general

### Contextos globales

- `src/context/AuthContext.jsx`: maneja la sesión del usuario, login, logout y registro.
- `src/context/CartContext.jsx`: administra el carrito global, cantidades, total y persistencia en `localStorage`.

### Hooks personalizados

- `src/hooks/useAuth.jsx`: acceso centralizado al estado de autenticación.
- `src/hooks/useCart.jsx`: acceso al carrito global.
- `src/hooks/useDataPizzas.jsx`: consume el catálogo de pizzas con `fetch` nativo.
- `src/hooks/useCheckoutCart.jsx`: valida sesión, resuelve el cliente y envía el pedido al backend.
- `src/hooks/useCustomerOrders.jsx`: carga el historial de pedidos del cliente autenticado.

### Páginas principales

- `src/pages/Home.jsx`: pantalla de inicio.
- `src/pages/PizzaCatalog.jsx`: catálogo público de pizzas.
- `src/pages/CartOrderPizzas.jsx`: carrito visible sin sesión; el checkout exige sesión activa.
- `src/pages/Login.jsx`: inicio de sesión.
- `src/pages/Register.jsx`: registro de cuenta en dos pasos con verificación por correo.
- `src/pages/Orders.jsx`: historial de pedidos protegido.

### Navegación

- `src/components/NavBar.jsx`: barra global con enlaces a catálogo, carrito, login, registro e historial.
- `src/components/PrivateRoute.jsx`: protege las rutas que requieren autenticación.

## Lógica de la aplicación

### 1. Catálogo público

El catálogo se obtiene desde `GET /api/pizzas` del backend. No requiere sesión y se muestra en la ruta `/catalogo`.

### 2. Carrito global

El carrito se guarda en memoria global y también en `localStorage` para mantenerlo entre recargas. Desde cada tarjeta de pizza se puede agregar un producto y ajustar cantidades desde la vista del carrito.

### 3. Autenticación

El login se realiza contra `POST /api/loginCustomers`. El backend devuelve una cookie `authCookie` y el frontend guarda una sesión mínima para controlar el estado de la interfaz.

### 4. Registro

El registro usa dos pasos:

1. Se envían los datos a `POST /api/registerCustomer`.
2. Se verifica el código recibido por correo en `POST /api/registerCustomer/verifyCodeEmail`.

### 5. Finalizar pedido

El checkout toma los productos del carrito, resuelve el `customerId` del usuario autenticado y envía el pedido a `POST /api/cart`. El backend calcula el total y registra el carrito como una orden.

### 6. Historial de órdenes

La vista de historial lee los carritos guardados en el backend y filtra los que pertenecen al cliente autenticado.

## Rutas principales

- `/` inicio
- `/catalogo` catálogo público
- `/carrito` carrito público
- `/login` inicio de sesión
- `/register` registro
- `/ordenes` historial protegido

## Scripts disponibles

- `npm run dev`: ejecuta el entorno de desarrollo.
- `npm run build`: genera el build de producción.
- `npm run preview`: previsualiza el build.
- `npm run lint`: ejecuta ESLint.

## Backend esperado

Este frontend asume que el backend está ejecutándose en `http://localhost:4000` y expone, entre otros, estos endpoints:

- `GET /api/pizzas`
- `POST /api/loginCustomers`
- `POST /api/logout`
- `POST /api/registerCustomer`
- `POST /api/registerCustomer/verifyCodeEmail`
- `GET /api/customers`
- `GET /api/cart`
- `POST /api/cart`

## Notas de implementación

- La sesión se apoya en cookies y credenciales `include`.
- El catálogo y el carrito son visibles sin iniciar sesión.
- Solo finalizar pedido e historial requieren sesión activa.
- Tailwind se usa directamente en JSX, sin hojas de estilo personalizadas para la UI principal.
