<p align="center">
  <img src="App/assets/icon.png" alt="Edu Tech Logo" width="150" height="150">
</p>

<h1 align="center">🎓 Proyecto Final Desarrollo Full Stack EduTech</h1>

<p align="center">
  <strong>Plataforma educativa completa con aplicación móvil, panel administrativo y API RESTful</strong>
</p>

<p align="center">
  <a href="#-descripción">Descripción</a> •
  <a href="#-enlaces-del-proyecto">Enlaces</a> •
  <a href="#-integrantes">Integrantes</a> •
  <a href="#-estructura-del-proyecto">Estructura</a> •
  <a href="#-tecnologías">Tecnologías</a> •
  <a href="#-instalación">Instalación</a>
</p>

---

## 📖 Descripción

**EduTech** es una plataforma educativa integral desarrollada como proyecto final de Desarrollo Full Stack. La aplicación permite a los usuarios crear, compartir y realizar cuestionarios o guías de estudio de manera interactiva, mientras que los administradores pueden gestionar usuarios y monitorear el contenido desde un panel dedicado.

### 🎯 Funcionalidades Principales

- ✅ **Gestión de Guías de Estudio**: Crear, editar y eliminar guías personalizadas
- 📊 **Estadísticas en Tiempo Real**: Visualización de progreso y rendimiento
- 🌍 **Comunidad**: Compartir guías públicamente con otros usuarios
- 🔔 **Notificaciones**: Recordatorios programados para estudiar
- 🔐 **Autenticación Segura**: Registro e inicio de sesión con Firebase
- 📱 **Multiplataforma**: Disponible en web y dispositivos móviles

---

## 🔗 Enlaces del Proyecto

| Servicio | URL | Estado |
|----------|-----|--------|
| 🌐 **Aplicación Web** | [https://avance-proyecto-dfs.netlify.app/](https://avance-proyecto-dfs.netlify.app/) | ✅ En línea |
| 🌐 **Panel Web** | [https://panel-proyecto-final.netlify.app/](https://panel-proyecto-final.netlify.app/) | ✅ En línea |
| 🔌 **API REST** | *https://dd2a-2800-6c0-3-00-1176.ngrok-free.app/register* | ✅ En línea |
| 📱 **APK Android** | *Próximamente* | ✅ En línea |

---

## 👥 Integrantes del Equipo

<table align="center">
  <tr>
    <td align="center">
      <b>Natanael Jaime Janacua elias</b>
      <br>
      <sub>Desarrollador Full Stack</sub>
    </td>
    <td align="center">
      <b>Rodrigo Hernández Luna</b>
      <br>
      <sub>Desarrollador Full Stack</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <b>Caleb De León Heredia</b>
      <br>
      <sub>Desarrollador Full Stack</sub>
    </td>
    <td align="center">
      <b>Narciso Guadalupe Valadez Quintero</b>
      <br>
      <sub>Desarrollador Full Stack</sub>
    </td>
  </tr>
</table>

---

## 📁 Estructura del Proyecto

El proyecto está organizado en tres módulos principales:

```
Proyecto-Final-Desarrolo-Full-Stack-Edu-Tech/
│
├── 📂 api/                     # Backend - API REST con FastAPI
│   ├── .gitignore             # Archivos ignorados por Git
│   ├── main.py                # Punto de entrada de FastAPI
│   ├── README.md              # Documentación de la API
│   └── .venv/                 # Entorno virtual de Python
│
├── 📂 App/                     # Aplicación Móvil - React Native (Expo)
│   ├── assets/                # Recursos multimedia (iconos, imágenes)
│   │   ├── adaptive-icon.png  # Icono adaptativo Android
│   │   ├── favicon.png        # Favicon de la app
│   │   ├── icon.png           # Icono principal de la aplicación
│   │   ├── splash-icon.png    # Icono de pantalla de carga
│   │   └── wasd.png           # Recursos adicionales
│   │
│   ├── navigation/            # Configuración de navegación
│   │   ├── comunidadStack.js  # Navegación de la sección comunidad
│   │   ├── DrawerNavigation.js # Navegación tipo cajón lateral
│   │   ├── homeStack.js       # Navegación de la sección home
│   │   ├── RootNavigation.js  # Navegación raíz de la aplicación
│   │   ├── settingStack.js    # Navegación de configuraciones
│   │   └── TabNavigation.js   # Navegación por pestañas
│   │
│   ├── screens/               # Pantallas de la aplicación
│   │   ├── agregar.js         # Pantalla para agregar guías
│   │   ├── ajustes.js         # Pantalla de ajustes
│   │   ├── estadisticas.js    # Pantalla de estadísticas
│   │   ├── login.js           # Pantalla de inicio de sesión
│   │   ├── notificacion.js    # Pantalla de notificaciones
│   │   ├── profile.js         # Pantalla de perfil de usuario
│   │   ├── QuizScreen.js      # Pantalla del cuestionario
│   │   ├── Register.js        # Pantalla de registro
│   │   │
│   │   ├── Comunidad/         # Submódulo Comunidad
│   │   │   ├── comunidad.js   # Pantalla principal de comunidad
│   │   │   └── ver.js         # Vista detalle de comunidad
│   │   │
│   │   └── Home/              # Submódulo Home
│   │       ├── home.js        # Pantalla principal
│   │       ├── settings.js    # Configuraciones de home
│   │       └── study.js       # Pantalla de estudio
│   │
│   ├── utils/                 # Utilidades y configuraciones
│   │   └── firebaseConfig.js  # Configuración de Firebase
│   │
│   ├── .gitignore             # Archivos ignorados por Git
│   ├── App.js                 # Componente principal de la app
│   ├── app.json               # Configuración de Expo
│   ├── eas.json               # Configuración de EAS Build
│   ├── easignore              # Archivos ignorados por EAS
│   ├── index.js               # Punto de entrada
│   ├── package.json           # Dependencias del proyecto
│   ├── package-lock.json      # Lock de dependencias
│   └── README.md              # Documentación de la app
│
├── 📂 panel/                   # Panel de Administración - React Native (Expo)
│   ├── assets/                # Recursos multimedia
│   │   ├── adaptive-icon.png  # Icono adaptativo
│   │   ├── favicon.png        # Favicon
│   │   ├── icon.png           # Icono principal del panel
│   │   ├── splash-icon.png    # Icono de splash
│   │   └── wasd.png           # Recursos adicionales
│   │
│   ├── navigation/            # Configuración de navegación
│   │   ├── DrawerNavigation.js # Navegación tipo cajón
│   │   └── RootNavigation.js  # Navegación raíz
│   │
│   ├── screens/               # Pantallas del panel admin
│   │   ├── guias.js           # Gestión de guías
│   │   ├── home.js            # Dashboard principal
│   │   ├── login.js           # Inicio de sesión admin
│   │   ├── Register.js        # Registro de administradores
│   │   ├── settings.js        # Configuraciones
│   │   └── users.js           # Gestión de usuarios
│   │
│   ├── utils/                 # Utilidades
│   │   └── firebaseConfig.js  # Configuración Firebase
│   │
│   ├── .gitignore             # Archivos ignorados
│   ├── App.js                 # Componente principal
│   ├── app.json               # Configuración Expo
│   ├── index.js               # Punto de entrada
│   ├── package.json           # Dependencias
│   ├── package-lock.json      # Lock de dependencias
│   └── README.md              # Documentación del panel
│
└── README.md                   # Este archivo - Documentación principal
```

---

## 🛠️ Tecnologías

### Backend (API)
| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Python** | 3.x | Lenguaje de programación |
| **FastAPI** | Última | Framework web moderno y rápido |
| **Firebase Admin SDK** | Última | Autenticación y base de datos |
| **Pydantic** | Última | Validación de datos |
| **Uvicorn** | Última | Servidor ASGI |

### Frontend (App y Panel)
| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **React Native** | 0.81.5 | Framework mobile |
| **React** | 19.1.0 | Biblioteca UI |
| **Expo** | ~54.0.32 | Plataforma de desarrollo |
| **React Navigation** | v7.x | Navegación entre pantallas |
| **Firebase SDK** | Última | Backend as a Service |

### Servicios en la Nube
- **Firebase Authentication**: Autenticación de usuarios
- **Firebase Realtime Database**: Base de datos en tiempo real
- **Netlify**: Hosting de la aplicación web
- **DonWeb**: Hosting de la API (VPS Debian 13)

---

## ⚙️ Instalación

### Prerrequisitos
- Node.js (v18 o superior)
- Python 3.8+ (para la API)
- npm o yarn
- Expo CLI
- Cuenta de Firebase

### 1. Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/Proyecto-Final-Desarrolo-Full-Stack-Edu-Tech.git
cd Proyecto-Final-Desarrolo-Full-Stack-Edu-Tech
```

### 2. Configurar la API

```bash
cd api

# Crear entorno virtual
python -m venv .venv

# Activar entorno virtual
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

# Instalar dependencias
pip install fastapi uvicorn firebase-admin pydantic

# Configurar Firebase
# Colocar tu archivo firebase-key.json en la carpeta api/

# Iniciar servidor
uvicorn main:app --reload
```

La API estará disponible en: `http://localhost:8000`

### 3. Configurar la Aplicación Móvil

```bash
cd App

# Instalar dependencias
npm install

# Configurar Firebase
# Editar utils/firebaseConfig.js con tus credenciales

# Iniciar en modo desarrollo
npx expo start
```

### 4. Configurar el Panel de Administración

```bash
cd panel

# Instalar dependencias
npm install

# Configurar Firebase
# Editar utils/firebaseConfig.js con tus credenciales

# Iniciar en modo desarrollo
npx expo start
```

---

## 📱 Uso

### Aplicación Web
Visita: [https://avance-proyecto-dfs.netlify.app/](https://avance-proyecto-dfs.netlify.app/)

### Desarrollo Local
1. Inicia la API: `cd api && uvicorn main:app --reload`
2. Inicia la App: `cd App && npx expo start`
3. Inicia el Panel: `cd panel && npx expo start`
4. Escanea el código QR con la app de Expo Go en tu dispositivo

---

## 🔒 Seguridad

- Todas las claves de Firebase están excluidas del repositorio mediante `.gitignore`
- La API utiliza CORS para controlar el acceso
- Las contraseñas se manejan mediante Firebase Authentication
- Los datos sensibles no se exponen en el frontend

---

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Licencia

Este proyecto está desarrollado como proyecto final educativo.

---

<p align="center">
  <sub>Desarrollado con ❤️ por el equipo de EduTech</sub>
</p>
