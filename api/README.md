# API de Proyecto-Final

Esta es la API del Avance-Proyecto, construida con Python y FastAPI. Proporciona servicios de autenticación y gestión de usuarios utilizando Firebase Authentication y Firebase Realtime Database.

## Información del Servidor

La API está alojada en **DonWeb** con las siguientes especificaciones:

| Especificación | Detalle |
|---------------|---------|
| **Proveedor** | DonWeb |
| **Sistema Operativo** | Debian 13 (Trixie) |
| **vCPUs** | 1 |
| **RAM** | 1 GB |
| **Tipo** | VPS (Servidor Privado Virtual) |

---

## Estructura del Proyecto

```
api/
├── .gitignore          # Archivos ignorados por Git
├── main.py             # Punto de entrada de la aplicación FastAPI
├── README.md           # Documentación del proyecto
└── .venv/              # Entorno virtual de Python
```

### Archivos

#### main.py
Punto de entrada principal de la API. Contiene:
- Configuración de FastAPI
- Inicialización de Firebase Admin SDK
- Configuración de CORS
- Modelos de datos con Pydantic
- Endpoints de la API

#### .gitignore
Especifica archivos ignorados por Git:
- Claves de Firebase (`firebase-key.json`)
- Archivos sensibles de configuración

#### .venv/
Entorno virtual de Python que aísla las dependencias del proyecto.

## Tecnologías Utilizadas en la API

Esta API utiliza varias tecnologías modernas para proporcionar un servicio robusto, seguro y escalable. A continuación, se detallan las principales tecnologías empleadas, incluyendo su propósito y beneficios:

### FastAPI
- **Descripción**: FastAPI es un framework web moderno y de alto rendimiento para construir APIs con Python 3.7+. Está basado en estándares abiertos como OpenAPI (anteriormente conocido como Swagger) y JSON Schema.
- **Uso en el proyecto**: Se utiliza como el framework principal para definir rutas, manejar solicitudes HTTP y proporcionar documentación automática de la API. FastAPI permite crear endpoints de manera rápida y eficiente, con validación automática de datos y soporte para operaciones asíncronas.
- **Beneficios**: Ofrece un rendimiento comparable a Node.js y Go, genera documentación interactiva automáticamente (accesible en `/docs`), y facilita el desarrollo con tipado fuerte y validación integrada.

### Firebase Admin SDK
- **Descripción**: El SDK de Firebase Admin es una biblioteca oficial de Google que permite interactuar con los servicios de Firebase desde un servidor backend.
- **Uso en el proyecto**: Se emplea para la autenticación de usuarios. Específicamente, se utiliza para crear cuentas de usuario en Firebase Authentication, permitiendo el registro seguro de nuevos usuarios con email y contraseña.
- **Beneficios**: Proporciona una integración directa con Firebase, asegurando que la autenticación sea manejada por un servicio confiable y escalable. Incluye manejo de errores específicos, como correos electrónicos ya existentes, y soporta características avanzadas como verificación de email y restablecimiento de contraseñas.

### Pydantic
- **Descripción**: Pydantic es una biblioteca de Python para validación de datos y configuración, basada en anotaciones de tipo de Python.
- **Uso en el proyecto**: Se utiliza para definir modelos de datos, como el modelo `RegisterUser`, que valida automáticamente los datos de entrada (email y contraseña) antes de procesarlos en los endpoints.
- **Beneficios**: Garantiza que los datos entrantes cumplan con los tipos y formatos esperados, reduciendo errores y mejorando la robustez de la API. También genera esquemas JSON automáticamente para la documentación de FastAPI.

### CORS (Cross-Origin Resource Sharing)
- **Descripción**: CORS es un mecanismo de seguridad implementado en navegadores web que permite o restringe solicitudes de recursos desde un dominio diferente al del servidor.
- **Uso en el proyecto**: Se configura mediante el middleware `CORSMiddleware` de FastAPI para permitir que el frontend (desplegado en Netlify) realice solicitudes a esta API. Específicamente, se permiten orígenes como `https://avance-proyecto-dfs.netlify.app` y `http://localhost:19006` para desarrollo local.
- **Beneficios**: Habilita la comunicación segura entre el frontend y el backend cuando están en dominios diferentes, previniendo ataques de cross-site scripting (XSS) y cross-site request forgery (CSRF). La configuración incluye permitir credenciales, todos los métodos HTTP (GET, POST, etc.) y todos los headers, lo que facilita el desarrollo pero debe ajustarse en producción para mayor seguridad.

### Python
- **Descripción**: Python es un lenguaje de programación de alto nivel, interpretado y de propósito general.
- **Uso en el proyecto**: Es el lenguaje base para toda la implementación de la API, aprovechando su simplicidad y extenso ecosistema de bibliotecas.
- **Beneficios**: Facilita el desarrollo rápido, tiene una sintaxis clara y legible, y cuenta con una comunidad activa que proporciona soporte y actualizaciones continuas.

### Uvicorn
- **Descripción**: Uvicorn es un servidor ASGI (Asynchronous Server Gateway Interface) de alto rendimiento, diseñado específicamente para aplicaciones Python asíncronas. Es la implementación de referencia para servidores ASGI y está construido sobre `uvloop` y `httptools` para máxima velocidad.
- **Uso en el proyecto**: Se utiliza como servidor para ejecutar la aplicación FastAPI en producción y desarrollo. Permite manejar múltiples solicitudes concurrentes de manera eficiente mediante operaciones asíncronas, lo que es esencial para APIs de alto rendimiento.
- **Beneficios**: Ofrece rendimiento superior comparado con servidores WSGI tradicionales, soporta WebSockets y protocolos modernos, y se integra perfectamente con FastAPI para aprovechar sus capacidades asíncronas. Incluye características como recarga automática en desarrollo (`--reload`) y soporte para HTTP/1.1 y HTTP/2.

### Firebase Realtime Database
- **Descripción**: Firebase Realtime Database es una base de datos NoSQL alojada en la nube que permite almacenar y sincronizar datos en tiempo real entre usuarios. Los datos se almacenan en formato JSON y se sincronizan automáticamente con cada cliente conectado.
- **Uso en el proyecto**: Se utiliza para almacenar la información de los usuarios registrados, incluyendo sus perfiles (`nombre`, `correo`), guías asociadas (`guias`) y estadísticas de uso (`estadisticas`). Cada usuario se almacena en una ruta única basada en su UID de Firebase Authentication.
- **Beneficios**: Proporciona sincronización en tiempo real entre dispositivos, escalabilidad automática sin necesidad de gestionar servidores, persistencia de datos offline, y seguridad integrada mediante reglas de Firebase. La estructura de árbol JSON facilita el modelado de datos jerárquicos y relaciones entre entidades.

## Instalación y Uso Local

### Requisitos Previos

- Python 3.8+
- pip (gestor de paquetes de Python)
- Archivo `firebase-key.json` (credenciales de Firebase Admin SDK)

### Pasos de Instalación

1. **Clonar o descargar el proyecto:**
   ```bash
   git clone <url-del-repositorio>
   cd api
   ```

2. **Crear y activar entorno virtual:**
   ```bash
   # Crear entorno virtual
   python -m venv .venv
   
   # Activar en Windows
   .venv\Scripts\activate
   
   # Activar en Linux/Mac
   source .venv/bin/activate
   ```

3. **Instalar dependencias:**
   ```bash
   pip install fastapi uvicorn firebase-admin pydantic
   ```

4. **Configurar Firebase:**
   - Colocar el archivo `firebase-key.json` en la raíz del proyecto
   - Este archivo contiene las credenciales del Firebase Admin SDK

5. **Ejecutar la API:**
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

6. **Acceder a la documentación:**
   - Documentación interactiva (Swagger UI): http://localhost:8000/docs
   - Documentación alternativa (ReDoc): http://localhost:8000/redoc

---

## Endpoints de la API

### POST /register

Registra un nuevo usuario en Firebase Authentication y crea su perfil en Realtime Database.

#### Request
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "password": "contraseñaSegura123"
}
```

#### Response Exitosa (200)
```json
{
  "message": "Usuario creado en Auth y Realtime Database",
  "uid": "firebase-user-uid-aqui"
}
```

#### Errores Comunes
- **400**: El correo ya existe (`EmailAlreadyExistsError`)
- **500**: Error interno del servidor

#### Campos Requeridos
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `nombre` | string | Nombre completo del usuario |
| `email` | EmailStr | Correo electrónico válido |
| `password` | string | Contraseña del usuario |

---

## Despliegue en Producción (DonWeb VPS)

El despliegue de esta API fue realizado en **DonWeb**, un proveedor de hosting que ofrece servidores VPS basados en Linux. La instancia actual cuenta con las siguientes especificaciones:

| Recurso | Especificación |
|---------|----------------|
| **Proveedor** | DonWeb |
| **Tipo** | VPS (Servidor Privado Virtual) |
| **Sistema Operativo** | Debian 13 (Trixie) |
| **Procesador** | 1 vCPU |
| **Memoria RAM** | 1 GB |
| **Almacenamiento** | SSD (según plan contratado) |

Esta configuración es ideal para aplicaciones ligeras como esta API de FastAPI, proporcionando un rendimiento eficiente para gestión de autenticación y bases de datos en tiempo real.

### Tecnologías Utilizadas en el Despliegue

- **Framework de la API**: FastAPI, un framework moderno y rápido para construir APIs con Python. FastAPI se basa en estándares como OpenAPI y JSON Schema, lo que facilita la documentación automática de endpoints, validación de datos y generación de interfaces interactivas. Es ideal para aplicaciones asíncronas y de alto rendimiento, aprovechando las capacidades de Python para manejar solicitudes concurrentes de manera eficiente.

- **Gestión de Procesos**: PM2 (Process Manager 2), una herramienta de gestión de procesos para aplicaciones Node.js, pero que también puede manejar procesos de Python y otros lenguajes. En este despliegue, PM2 se utiliza para:
  - Ejecutar la aplicación FastAPI en segundo plano.
  - Monitorear el estado del proceso, reiniciándolo automáticamente en caso de fallos.
  - Gestionar logs y escalar la aplicación si es necesario.
  - Proporcionar comandos simples para iniciar, detener y recargar la aplicación, mejorando la fiabilidad y facilidad de mantenimiento.

- **Conexión HTTPS**: Ngrok, una herramienta que crea túneles seguros desde localhost a internet, permitiendo exponer la API localmente alojada a través de una URL HTTPS pública. Esto es crucial para:
  - Probar la API en entornos de desarrollo o staging sin necesidad de un dominio propio.
  - Proporcionar una conexión segura (HTTPS) para acceder a la API desde cualquier lugar, evitando problemas de seguridad asociados con HTTP plano.
  - Facilitar la integración con servicios externos que requieren URLs públicas, como webhooks o APIs de terceros.

### Proceso de Despliegue

1. **Configuración del Servidor**: Se provisionó una instancia en DonWeb con Debian 13, asegurando que el sistema esté actualizado y configurado con las dependencias necesarias (como Python, pip y las bibliotecas requeridas por FastAPI).

2. **Instalación de Dependencias**: Se instalaron FastAPI, Uvicorn (el servidor ASGI recomendado para FastAPI), PM2 y Ngrok en el servidor.

3. **Configuración de la Aplicación**: La aplicación FastAPI se configuró para ejecutarse en un puerto específico (por ejemplo, 8000), y se utilizó PM2 para gestionarla como un proceso daemon.

4. **Exposición Pública**: Ngrok se configuró para crear un túnel HTTPS que redirige el tráfico desde una URL pública (como `https://random-subdomain.ngrok.io`) al puerto local de la API, permitiendo acceso remoto seguro.

Este enfoque de despliegue asegura que la API sea accesible, segura y manejable, con herramientas que facilitan el monitoreo y la escalabilidad futura.