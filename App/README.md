<p align="center">
  <img src="assets/icon.png" alt="Edu Tech Logo" width="120" height="120">
</p>

# 📚 Edu Tech - Aplicación de Estudio Interactivo

## 📖 Descripción del Proyecto

**Edu Tech** es una aplicación móvil desarrollada con **React Native** y **Expo**, diseñada para ayudar a los usuarios a crear, compartir y realizar cuestionarios o guías de estudio de manera interactiva. Los usuarios pueden registrarse, iniciar sesión, crear guías personalizadas con preguntas de opción múltiple (tres opciones cada una), estudiarlas con retroalimentación visual inmediata, y compartir su conocimiento con la comunidad.

La aplicación permite a cada usuario:
- ✅ Gestionar sus propias guías de estudio personales
- 📊 Visualizar estadísticas detalladas de su progreso
- 🌍 Compartir guías públicamente con la comunidad
- 🔔 Recibir notificaciones programadas para estudiar
- 📱 Acceder desde cualquier dispositivo con sincronización en la nube

Los datos se almacenan en **Firebase**, asegurando persistencia y accesibilidad desde cualquier dispositivo.

---

## 🚀 Despliegue y Descargas

### 🌐 Versión Web
La aplicación está desplegada y disponible en línea:

**🔗 URL:** [https://avance-proyecto-dfs.netlify.app/](https://avance-proyecto-dfs.netlify.app/)

### 📱 Versión Móvil (APK)
Descarga la aplicación para Android e instálala directamente en tu dispositivo:

**📥 Descargar APK:** [Enlace del APK próximamente](#)

> **Nota:** El enlace para descargar el APK será agregado próximamente.

---

## 🛠️ Tecnologías Utilizadas

### Framework Principal
- **React Native** (v0.81.5): Framework para desarrollo de aplicaciones móviles nativas
- **React** (v19.1.0): Biblioteca para construcción de interfaces
- **Expo** (~54.0.32): Plataforma para desarrollo, construcción y despliegue

### Navegación
- **@react-navigation/native** (v7.1.28): Navegación principal
- **@react-navigation/bottom-tabs** (v7.10.1): Navegación por pestañas
- **@react-navigation/drawer** (v7.7.13): Navegación por cajón lateral
- **@react-navigation/stack** (v7.6.16): Navegación en pila
- **@react-navigation/native-stack** (^7.11.0): Navegación nativa en pila
- **@react-navigation/elements** (2.9.5): Elementos de navegación compartidos

### Backend y Base de Datos
- **Firebase** (v12.8.0):
  - **Authentication**: Registro e inicio de sesión de usuarios
  - **Realtime Database**: Almacenamiento y sincronización de guías en tiempo real

### UI/UX Componentes
- **react-native-dropdown-picker** (v5.4.6): Selectores desplegables
- **react-native-chart-kit** (v6.12.0): Gráficas y visualización de estadísticas
- **react-native-svg** (v15.15.3): Gráficos vectoriales
- **@expo/vector-icons**: Biblioteca de iconos vectoriales de Expo

### Notificaciones y Utilidades
- **expo-notifications** (~0.32.16): Notificaciones push locales
- **expo-print** (~15.0.8): Generación de PDF
- **expo-sharing** (~14.0.8): Compartir archivos
- **react-native-view-shot** (v4.0.3): Captura de pantalla para PDF
- **@react-native-async-storage/async-storage**: Almacenamiento local
- **@react-native-community/datetimepicker**: Selector de fecha

### Animaciones y Gestos
- **react-native-gesture-handler** (~2.28.0): Manejo de gestos
- **react-native-reanimated** (~4.1.1): Animaciones fluidas
- **react-native-worklets** (0.5.1): Worklets para animaciones

### Seguridad y Contexto
- **react-native-safe-area-context** (~5.6.0): Manejo de áreas seguras en dispositivos
- **react-native-screens** (~4.16.0): Optimización de pantallas nativas
- **@react-native-masked-view/masked-view** (0.3.2): Vistas con máscaras

### Desarrollo Web y Metro
- **react-dom** (19.1.0): Renderizado para web
- **react-native-web** (^0.21.0): Soporte web para React Native
- **@expo/metro-runtime** (~6.1.2): Runtime de Metro para Expo
- **expo-status-bar** (~3.0.9): Control de la barra de estado

---

## 📁 Estructura de Carpetas

```
📦 Edu Tech
├── 📂 assets/                    # Recursos visuales
│   ├── adaptive-icon.png         # Icono adaptativo Android
│   ├── favicon.png               # Favicon web
│   ├── icon.png                  # Icono principal
│   ├── splash-icon.png           # Icono de splash screen
│   └── wasd.png                  # Logo/recurso adicional
│
├── 📂 navigation/                # Configuración de navegación
│   ├── RootNavigation.js         # Navegación raíz (Auth/Main)
│   ├── TabNavigation.js          # Barra de pestañas inferior
│   ├── DrawerNavigation.js       # Cajón lateral (Drawer)
│   ├── homeStack.js              # Stack de navegación Home
│   ├── comunidadStack.js         # Stack de navegación Comunidad
│   └── settingStack.js           # Stack de navegación Ajustes
│
├── 📂 screens/                   # Pantallas de la aplicación
│   ├── 📂 Comunidad/             # Funcionalidad de comunidad
│   │   ├── comunidad.js          # Lista de guías públicas
│   │   └── ver.js                # Detalle y clonación de guías
│   │
│   ├── 📂 Home/                  # Pantallas del área principal
│   │   ├── home.js               # Pantalla principal (mis guías)
│   │   ├── study.js              # Modo estudio de guías
│   │   └── settings.js           # Configuración de guía individual
│   │
│   ├── agregar.js                # Crear nuevas guías
│   ├── ajustes.js                # Ajustes generales (en construcción)
│   ├── estadisticas.js           # Estadísticas y gráficas
│   ├── login.js                  # Inicio de sesión
│   ├── notificacion.js           # Gestión de notificaciones
│   ├── profile.js                # Perfil de usuario
│   ├── QuizScreen.js             # Modo quiz aleatorio
│   └── Register.js               # Registro de usuarios
│
├── 📂 utils/                     # Utilidades y configuración
│   └── firebaseConfig.js         # Configuración de Firebase
│
├── App.js                        # Punto de entrada de la app
├── index.js                      # Registro del componente raíz
├── app.json                      # Configuración de Expo
├── eas.json                      # Configuración de EAS Build
├── package.json                  # Dependencias del proyecto
└── README.md                     # Documentación
```

---

## 📱 Pantallas y Funcionalidades

### 🔐 Pantallas de Autenticación

#### Login (`screens/login.js`)
- Pantalla de inicio de sesión
- Ingreso con correo electrónico y contraseña
- Enlace para recuperar contraseña
- Navegación a registro

#### Register (`screens/Register.js`)
- Registro de nuevos usuarios
- Creación de cuenta con correo y contraseña
- Validación de campos

### 🏠 Pantallas Principales (Navegación por Pestañas)

#### Home (`screens/Home/home.js`)
- **Pestaña Principal**: Lista de guías de estudio del usuario
- Visualización de guías como tarjetas con nombre y número de preguntas
- Acceso al modo estudio al tocar una guía
- Navegación a configuración de guía
- Interfaz oscura con diseño moderno

#### Crear (`screens/agregar.js`)
- **Pestaña Central**: Creación de nuevas guías
- Ingreso del nombre de la guía
- **Opción de visibilidad pública/privada**
- Agregar múltiples preguntas con:
  - Texto de la pregunta
  - Tres opciones de respuesta (A, B, C)
  - Selección de respuesta correcta mediante dropdown
- Eliminación de preguntas individuales
- Guardado en Firebase

#### Estadísticas (`screens/estadisticas.js`)
- **Pestaña de Análisis**: Visualización de progreso
- Selector de guía para ver estadísticas
- **Gráficas disponibles**:
  - 📊 Gráfica de barras (respuestas correctas/incorrectas)
  - 📈 Gráfica de línea (progreso por fecha)
  - 🥧 Gráfica circular (distribución de resultados)
- **Exportación a PDF** con captura de pantalla
- Compartir estadísticas

#### Comunidad (`screens/Comunidad/comunidad.js`)
- **Pestaña Social**: Guías públicas de todos los usuarios
- Lista de guías compartidas por la comunidad
- Información del creador de cada guía
- **Funcionalidad de refresco** (pull-to-refresh)
- Navegación a detalle de guía para clonar

### 📚 Pantallas de Estudio y Detalle

#### Study (`screens/Home/study.js`)
- **Modo Estudio Completo**: Responder todas las preguntas de una guía
- Visualización de preguntas una por una
- **Tres opciones de respuesta** con retroalimentación visual:
  - 🟢 **Verde**: Respuesta correcta seleccionada
  - 🔴 **Rojo**: Respuesta incorrecta seleccionada
  - 🟡 **Amarillo**: Respuesta correcta cuando se eligió incorrecta
- Cálculo de resultados finales (correctas/incorrectas)
- Guardado automático de estadísticas en Firebase

#### QuizScreen (`screens/QuizScreen.js`)
- **Modo Quiz Rápido**: Pregunta aleatoria de una guía
- Carga aleatoria de preguntas para práctica rápida
- Ideal para repaso rápido
- Guardado de resultados en estadísticas

#### Ver Guía Comunitaria (`screens/Comunidad/ver.js`)
- Visualización detallada de una guía pública
- Lista completa de preguntas y respuestas
- **Botón "Agregar a mis guías"**: Clona la guía al usuario actual
- Preserva el nombre del creador original

### ⚙️ Pantallas de Configuración y Perfil

#### Settings de Guía (`screens/Home/settings.js`)
- **Configuración Individual por Guía**:
  - Editar nombre de la guía
  - Cambiar visibilidad (pública/privada)
  - **Notificaciones programadas**:
    - Activar/desactivar recordatorios
    - Seleccionar días de la semana
    - Configurar intervalo de minutos
  - Eliminar guía
- Integración con sistema de notificaciones locales

#### Perfil (`screens/profile.js`)
- **Gestión de Perfil de Usuario**:
  - Nombre completo
  - Teléfono
  - Fecha de nacimiento (selector de fecha)
- Edición y guardado de datos personales
- Almacenamiento en Firebase

#### Ajustes Generales (`screens/ajustes.js`)
- Pantalla de configuración general
- Actualmente en construcción

### 🔔 Notificaciones (`screens/notificacion.js`)
- **Sistema de Recordatorios**:
  - Configuración de permisos de notificación
  - Programación automática según preferencias del usuario
  - Canales de notificación para Android
  - Redirección a guías desde notificaciones

---

## 🧭 Sistema de Navegación

La aplicación utiliza una estructura de navegación jerárquica compuesta por:

### 1. Navegación Raíz (`navigation/RootNavigation.js`)
```
RootNavigator
├── AuthNavigator (Login, Register)
└── DrawerNavigator (Aplicación principal)
```

### 2. Navegación por Cajón (`navigation/DrawerNavigation.js`)
- **Cajón lateral derecho** accesible desde cualquier pantalla principal
- Opciones:
  - 👤 Perfil
  - ⚙️ Ajustes Generales
  - 🚪 Cerrar Sesión

### 3. Navegación por Pestañas (`navigation/TabNavigation.js`)
- **Barra inferior** con 4 pestañas:
  - 🏠 **Home**: Guías personales
  - ➕ **Crear**: Nueva guía
  - 📊 **Estadísticas**: Análisis de progreso
  - 🌍 **Comunidad**: Guías públicas
- Iconos de Ionicons con colores activos/inactivos
- Altura adaptativa para dispositivos con notch

### 4. Navegación en Pila (Stacks)
- **Home Stack** (`navigation/homeStack.js`): Home → Study
- **Comunidad Stack** (`navigation/comunidadStack.js`): Comunidad → Ver Guía
- **Settings Stack** (`navigation/settingStack.js`): Ajustes → Detalle de Ajustes

---

## ✨ Funcionalidades Principales

### 📋 Gestión de Guías
| Función | Descripción |
|---------|-------------|
| Crear Guía | Crear guías con nombre, preguntas de 3 opciones y respuesta correcta |
| Editar Guía | Modificar nombre, visibilidad y configuración |
| Eliminar Guía | Borrar guía permanentemente |
| Clonar Guía | Copiar guías de la comunidad a guías personales |
| Visibilidad | Configurar guía como pública (visible en comunidad) o privada |

### 📚 Modos de Estudio
| Modo | Descripción |
|------|-------------|
| Estudio Completo | Responder todas las preguntas de una guía con retroalimentación visual |
| Quiz Rápido | Pregunta aleatoria para práctica rápida |

### 📊 Estadísticas y Análisis
| Función | Descripción |
|---------|-------------|
| Seguimiento Diario | Registro de respuestas correctas/incorrectas por fecha |
| Gráficas | Barras, línea y circular para visualizar progreso |
| Exportar PDF | Generar y compartir reporte en PDF |
| Selector de Guía | Ver estadísticas por guía específica |

### 🔔 Sistema de Notificaciones
| Función | Descripción |
|---------|-------------|
| Recordatorios Programados | Notificaciones automáticas según configuración |
| Días Personalizables | Seleccionar días específicos de la semana |
| Intervalo Configurable | Establecer frecuencia en minutos |
| Permisos | Solicitud y gestión de permisos de notificación |

### 🌍 Comunidad
| Función | Descripción |
|---------|-------------|
| Compartir Guías | Hacer guías públicas para la comunidad |
| Explorar | Ver guías públicas de otros usuarios |
| Clonar | Copiar guías interesantes a colección personal |
| Información de Creador | Ver quién creó cada guía pública |

---

## 🎨 Características de Diseño

- **Tema Oscuro**: Interfaz con fondo negro para comodidad visual
- **Colores Principales**:
  - 🟠 `#E76F51` (Coral/Naranja): Color de acento y elementos activos
  - ⚪ `#FFFFFF` (Blanco): Texto principal
  - ⚫ `#000000` (Negro): Fondos
  - 🔘 `#9CA3AF` (Gris): Texto secundario e iconos inactivos
- **Tipografía**: Fuentes claras y legibles con diferentes pesos
- **Iconos**: Ionicons para consistencia visual
- **Responsive**: Adaptación a diferentes tamaños de pantalla

---

## ⚙️ Configuración de Firebase

El archivo [`utils/firebaseConfig.js`](utils/firebaseConfig.js) contiene la configuración de Firebase:

```javascript
// Configuración de Firebase (ejemplo)
const firebaseConfig = {
  apiKey: "tu-api-key",
  authDomain: "tu-proyecto.firebaseapp.com",
  databaseURL: "https://tu-proyecto-default-rtdb.firebaseio.com",
  projectId: "tu-proyecto",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "tu-app-id"
};
```

**Estructura de la Base de Datos:**
```
users/
  └── {uid}/
      ├── nombre: string
      ├── correo: string
      ├── telefono: string
      ├── fechaNacimiento: timestamp
      ├── guias/
      │   └── {guiaId}/
      │       ├── nombre: string
      │       ├── publico: boolean
      │       ├── notificacion: boolean
      │       ├── intervalo: number
      │       ├── dias: array
      │       ├── creadaEn: timestamp
      │       ├── clonadaDe: string (opcional)
      │       ├── preguntas/
      │       │   └── {preguntaId}/
      │       │       ├── pregunta: string
      │       │       ├── a: string
      │       │       ├── b: string
      │       │       ├── c: string
      │       │       └── correcta: string
      │       └── estadisticas/
      │           └── {fecha}/
      │               ├── correctas: number
      │               └── incorrectas: number
```

---

## 🚀 Instalación y Uso (Desarrolladores)

### Prerrequisitos
- Node.js (v18 o superior)
- npm o yarn
- Expo CLI (`npm install -g expo-cli`)
- Cuenta de Firebase

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/edu-tech.git
   cd edu-tech
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar Firebase**
   - Crear proyecto en [Firebase Console](https://console.firebase.google.com/)
   - Habilitar Authentication (Email/Password)
   - Crear Realtime Database
   - Copiar configuración en `utils/firebaseConfig.js`

4. **Ejecutar la aplicación**
   ```bash
   # Modo web
   npm run web

   # Modo Android (requiere emulador o dispositivo)
   npm run android

   # Modo iOS (requiere macOS y Xcode)
   npm run ios
   ```

### Construcción para Producción

```bash
# Construir con EAS
npx eas build --platform android
npx eas build --platform ios

# O con Expo
expo build:android
expo build:ios
```

---

## 📝 Licencia

Este proyecto es parte de un curso de Desarrollo Full Stack.

---

## 🤝 Contribución

Las contribuciones son bienvenidas. Áreas de mejora potenciales:

- 🎨 Mejoras en la interfaz de usuario
- 🌐 Soporte multiidioma
- 🔔 Notificaciones push remotas
- 📤 Compartir guías mediante código QR
- ⏱️ Temporizador para modo examen
- 🏆 Sistema de logros/rachas
- 🌗 Modo claro/oscuro configurable

---

## 👨‍💻 Desarrolladores

Proyecto desarrollado como parte del **Proyecto Final de Desarrollo Full Stack**.

---

<p align="center">
  <strong>¡Gracias por usar Edu Tech! 📚✨</strong>
</p>
