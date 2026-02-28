# 📱 Panel de Administración EduTech

<p align="center">
  <img src="./assets/icon.png" width="120" height="120" alt="EduTech Logo">
</p>

<p align="center">
  <strong>Aplicación móvil de panel administrativo para gestión de guías de estudio</strong>
</p>

<p align="center">
  <a href="#-tecnologías">Tecnologías</a> •
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-estructura-del-proyecto">Estructura</a> •
  <a href="#-instalación">Instalación</a> •
  <a href="#-uso">Uso</a>
</p>

---

## 📋 Descripción del Proyecto

**EduTech Panel** es una aplicación móvil multiplataforma desarrollada con **React Native** y **Expo**, diseñada como panel de administración para la gestión completa de usuarios y guías de estudio educativas. La aplicación permite a los administradores:

- 🔐 Gestionar la autenticación de usuarios (login/registro)
- 📊 Visualizar estadísticas en tiempo real mediante gráficos interactivos
- 👥 Administrar la base de usuarios registrados
- 📚 Monitorear las guías de estudio creadas por los usuarios
- 📈 Analizar el rendimiento de respuestas (correctas vs incorrectas)

La aplicación está diseñada con una **interfaz moderna y responsive**, utilizando un tema oscuro elegante con acentos en color naranja corporativo.

---

## 🚀 Tecnologías Utilizadas

### Core Framework
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **React Native** | 0.81.5 | Framework principal para desarrollo mobile nativo |
| **React** | 19.1.0 | Biblioteca para construcción de interfaces |
| **Expo** | ~54.0.32 | Plataforma completa para desarrollo React Native |
| **Expo Status Bar** | ~3.0.9 | Gestión de la barra de estado del dispositivo |

### Navegación
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **@react-navigation/native** | 7.1.28 | Navegación principal de la aplicación |
| **@react-navigation/drawer** | 7.7.13 | Navegación tipo cajón lateral (Drawer) |
| **@react-navigation/native-stack** | ^7.11.0 | Navegación en pila nativa |
| **@react-navigation/stack** | ^7.6.16 | Navegación en pila con animaciones |
| **@react-navigation/bottom-tabs** | ^7.10.1 | Navegación por pestañas inferiores |
| **@react-navigation/elements** | 2.9.5 | Componentes compartidos de navegación |

### Backend & Autenticación
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **Firebase** | ^12.8.0 | Plataforma de desarrollo de Google |
| **Firebase Auth** | - | Autenticación de usuarios (email/contraseña) |
| **Firebase Realtime Database** | - | Base de datos NoSQL en tiempo real |

### UI/UX & Componentes
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **@expo/vector-icons** | Incluido | Iconos vectoriales (Ionicons) |
| **react-native-dropdown-picker** | ^5.4.6 | Componente de selección desplegable |
| **react-native-chart-kit** | ^6.12.0 | Gráficos y visualización de datos |
| **react-native-svg** | ^15.15.3 | Soporte para gráficos vectoriales escalables |

### Animaciones y Gestos
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **react-native-gesture-handler** | ~2.28.0 | Manejo de gestos táctiles |
| **react-native-reanimated** | ~4.1.1 | Animaciones de alto rendimiento |
| **react-native-worklets** | 0.5.1 | Trabajos en segundo plano para animaciones |

### Seguridad y Layout
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **react-native-safe-area-context** | ~5.6.0 | Manejo de áreas seguras del dispositivo |
| **react-native-screens** | ~4.16.0 | Optimización de rendimiento de pantallas |
| **@react-native-masked-view/masked-view** | 0.3.2 | Vistas con máscaras para efectos visuales |

### Compatibilidad Web
| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| **react-native-web** | ^0.21.0 | Soporte para ejecución en navegadores web |
| **@expo/metro-runtime** | ~6.1.2 | Runtime de Metro para Expo |
| **react-dom** | 19.1.0 | Renderizado para plataforma web |

---

## ✨ Funcionalidades Principales

### 🔐 Sistema de Autenticación
- **Login de administradores**: Acceso seguro mediante correo electrónico y contraseña
- **Registro de usuarios**: Integración con backend REST para creación de nuevas cuentas
- **Gestión de sesiones**: Persistencia de sesión con Firebase Authentication
- **Cierre de sesión seguro**: Confirmación antes de salir de la aplicación

### 📊 Dashboard Estadístico (Home)
El panel principal proporciona métricas en tiempo real:

| Métrica | Descripción |
|---------|-------------|
| 👥 **Total de Usuarios** | Cantidad de usuarios registrados en la plataforma |
| 📚 **Total de Guías** | Número acumulado de guías de estudio creadas |
| ❓ **Total de Preguntas** | Conteo de preguntas generadas por todos los usuarios |
| 📈 **Gráfico de Barras** | Visualización de preguntas por cada usuario |
| 🥧 **Gráfico Circular** | Distribución de respuestas correctas vs incorrectas |
| 📋 **Mis Guías** | Listado personal de guías del usuario autenticado |

### 👥 Gestión de Usuarios
- Visualización completa de la base de usuarios registrados
- Información detallada: nombre, correo electrónico, teléfono
- Conteo total de usuarios en tiempo real
- Tarjetas con diseño moderno y sombreado

### 📚 Administración de Guías
- Monitoreo de guías creadas por usuario
- Conteo total de guías en la plataforma
- Información del autor de cada guía
- Indicadores visuales de cantidad por usuario

### 🎨 Personalización de Interfaz
- **Tema oscuro profesional**: Fondo `#2D3748` con acentos naranja `#E76F51`
- **Diseño responsive**: Adaptable a diferentes tamaños de pantalla
- **Navegación intuitiva**: Drawer lateral con accesos directos
- **Iconografía consistente**: Uso de Ionicons para identificación visual

---

## 📁 Estructura del Proyecto

```
panel/
├── 📄 App.js                    # Punto de entrada principal de la aplicación
├── 📄 index.js                  # Registro del componente raíz
├── 📄 package.json              # Dependencias y scripts del proyecto
├── 📄 app.json                  # Configuración de Expo
├── 🖼️ assets/                   # Recursos estáticos
│   ├── icon.png                 # Icono principal de la app
│   ├── adaptive-icon.png        # Icono adaptativo Android
│   ├── splash-icon.png          # Icono de splash screen
│   ├── favicon.png              # Favicon para web
│   └── wasd.png                 # Logo adicional
├── 🧭 navigation/               # Configuración de navegación
│   ├── RootNavigation.js        # Navegación raíz (Auth → MainApp)
│   └── DrawerNavigation.js      # Navegación tipo drawer con menú lateral
├── 🖥️ screens/                  # Pantallas de la aplicación
│   ├── login.js                 # Pantalla de inicio de sesión
│   ├── Register.js              # Pantalla de registro de usuarios
│   ├── home.js                  # Dashboard con estadísticas y gráficos
│   ├── users.js                 # Listado de usuarios registrados
│   ├── guias.js                 # Administración de guías de estudio
│   └── settings.js              # Pantalla de configuración
├── ⚙️ utils/                    # Utilidades y configuraciones
│   └── firebaseConfig.js        # Configuración de Firebase Auth y Database
└── 📝 README.md                 # Documentación del proyecto
```

### Descripción de Archivos Clave

#### [`App.js`](App.js)
Componente raíz que envuelve la aplicación con el `NavigationContainer`, punto de inicio de toda la navegación.

#### [`navigation/RootNavigation.js`](navigation/RootNavigation.js)
Define la estructura de navegación principal:
- **Stack Navigator** con dos rutas principales:
  - `Login`: Pantalla de autenticación
  - `MainApp`: Aplicación principal con Drawer Navigation

#### [`navigation/DrawerNavigation.js`](navigation/DrawerNavigation.js)
Configura el menú lateral (Drawer) con las siguientes opciones:
| Ruta | Pantalla | Icono | Descripción |
|------|----------|-------|-------------|
| `home` | Home | `home-outline` | Dashboard principal |
| `Usuarios` | Users | `person-outline` | Gestión de usuarios |
| `Guias` | Guias | `book-outline` | Administración de guías |
| `Ajustes` | Settings | `cog-outline` | Configuraciones |
| `Logout` | - | - | Cerrar sesión |

**Características del Drawer:**
- Posición: Izquierda
- Color activo: Naranja `#E07A3F`
- Color inactivo: Gris claro `#E2E8F0`
- Ancho adaptativo según dispositivo

#### [`screens/login.js`](screens/login.js)
Pantalla de autenticación con:
- Formulario de email y contraseña
- Toggle para mostrar/ocultar contraseña
- Logo corporativo
- Validación de campos vacíos
- Integración con Firebase Auth

#### [`screens/home.js`](screens/home.js)
Dashboard administrativo con:
- **Estadísticas en tiempo real**: Usuarios, guías, preguntas
- **Gráfico de barras**: Preguntas creadas por usuario (usando `react-native-chart-kit`)
- **Gráfico circular**: Distribución de respuestas buenas vs malas
- **Listado de guías personales**: Acceso rápido a guías del usuario

#### [`screens/users.js`](screens/users.js)
Gestión de usuarios con:
- Listado completo desde Firebase Realtime Database
- Tarjetas informativas con nombre, correo y teléfono
- Contador de usuarios registrados
- Estado de carga con spinner

#### [`screens/guias.js`](screens/guias.js)
Administración de guías con:
- Conteo total de guías en la plataforma
- Agrupación por usuario
- Información de cantidad de guías por autor
- Indicadores visuales

#### [`screens/Register.js`](screens/Register.js)
Pantalla de registro con:
- Campos: nombre, email, contraseña, confirmación
- Validación de contraseñas coincidentes
- Validación de longitud mínima (6 caracteres)
- Integración con API REST externa

#### [`utils/firebaseConfig.js`](utils/firebaseConfig.js)
Configuración centralizada de Firebase:
- Inicialización de la app de Firebase
- Configuración de Authentication
- Configuración de Realtime Database
- Exportación de instancias para uso global

---

## 🛠️ Instalación

### Prerrequisitos
- **Node.js** (versión 18 o superior recomendada)
- **npm** o **yarn**
- **Expo CLI** instalado globalmente
- Cuenta en **Firebase** (para configurar Auth y Database)

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd panel
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Configurar Firebase**
   
   Edita el archivo [`utils/firebaseConfig.js`](utils/firebaseConfig.js) con tus credenciales de Firebase:
   ```javascript
   const firebaseConfig = {
     apiKey: "TU_API_KEY",
     authDomain: "tu-proyecto.firebaseapp.com",
     databaseURL: "https://tu-proyecto-default-rtdb.firebaseio.com",
     projectId: "tu-proyecto",
     storageBucket: "tu-proyecto.firebasestorage.app",
     messagingSenderId: "TU_MESSAGING_ID",
     appId: "TU_APP_ID",
   };
   ```

4. **Configurar API de Registro** (opcional)
   
   Si utilizas un backend externo para registro, actualiza la URL en [`screens/Register.js`](screens/Register.js):
   ```javascript
   const response = await fetch(
     "https://tu-api.com/register",
     // ...
   );
   ```

---

## ▶️ Uso

### Ejecutar en Desarrollo

```bash
# Iniciar servidor de desarrollo de Expo
npm start
# o
expo start
```

### Ejecutar en Plataformas Específicas

```bash
# Android
npm run android

# iOS (requiere macOS y Xcode)
npm run ios

# Web/Navegador
npm run web
```

### Construcción para Producción

```bash
# Generar APK para Android
expo build:android

# Generar bundle para iOS
expo build:ios

# Construcción web
expo build:web
```

---

## 🌐 Despliegue

La aplicación está configurada para despliegue en múltiples plataformas:

### Web (Netlify/Vercel)
- Compatible con `react-native-web`
- URL de despliegue: Configurable en `app.json`
- **URL del Panel:** [https://panel-proyecto-final.netlify.app/](https://panel-proyecto-final.netlify.app/)

#### 🔑 Credenciales de Prueba
| Campo | Valor |
|-------|-------|
| **Correo electrónico** | `prueba@gmail.com` |
| **Contraseña** | `123456` |

### Android (APK/AAB)
- Generación mediante EAS Build o Expo Classic
- Soporte para dispositivos físicos y emuladores

### iOS
- Requiere cuenta de Apple Developer
- Compilación mediante Xcode o EAS Build

---

## 📊 Estructura de Datos en Firebase

### Realtime Database Schema

```json
{
  "users": {
    "uid_usuario_1": {
      "nombre": "Juan Pérez",
      "correo": "juan@example.com",
      "telefono": "+1234567890",
      "guias": {
        "guia_id_1": {
          "nombre": "Guía de Matemáticas",
          "preguntas": {
            "pregunta_id_1": {
              "pregunta": "¿Cuánto es 2+2?",
              "opciones": ["3", "4", "5"],
              "correcta": 1
            }
          },
          "estadisticas": {
            "2026-02-28": {
              "buenas": 5,
              "malas": 2
            }
          }
        }
      }
    }
  }
}
```

---

## 🎨 Guía de Estilos

### Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| **Primario (Naranja)** | `#E76F51` / `#E07A3F` | Botones, acentos, iconos activos |
| **Fondo Oscuro** | `#2D3748` | Header, pantalla de login |
| **Fondo Gris** | `#EEF2F7` | Fondo de pantallas principales |
| **Fondo Card** | `#FFFFFF` | Tarjetas y contenedores |
| **Texto Oscuro** | `#2D3748` | Títulos, texto principal |
| **Texto Gris** | `#4A5568` / `#718096` | Subtítulos, texto secundario |
| **Fondo Input** | `#F7FAFC` | Campos de formulario |
| **Éxito (Verde)** | `#2E7D5B` | Respuestas correctas |
| **Error (Rojo)** | `#D64545` | Respuestas incorrectas |

### Tipografía
- **Títulos**: Tamaño 24-30px, peso 800 (extra bold)
- **Subtítulos**: Tamaño 14-16px, peso 400-600
- **Texto de Tarjetas**: Tamaño 16-18px, peso 600-700
- **Estadísticas**: Tamaño 16px, peso 600

---

## 🔒 Seguridad

- **Firebase Authentication**: Gestión segura de sesiones
- **Validación de formularios**: Prevención de datos vacíos o inválidos
- **Contraseñas**: Mínimo 6 caracteres requeridos
- **Alertas de confirmación**: Para acciones destructivas (logout)

---

## 🐛 Solución de Problemas

### Problemas Comunes

| Problema | Solución |
|----------|----------|
| Error de conexión a Firebase | Verificar configuración en `firebaseConfig.js` |
| Navegación no funciona | Asegurar que `@react-navigation/native` esté instalado |
| Gráficos no renderizan | Verificar instalación de `react-native-svg` |
| Error en registro de usuarios | Comprobar URL del endpoint de registro |
| Estilos no aplican en web | Verificar `react-native-web` instalado |

---

## 🤝 Contribución

Las contribuciones son bienvenidas. Para contribuir:

1. Fork del repositorio
2. Crear rama de feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit de cambios (`git commit -m 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abrir Pull Request

---

## 📄 Licencia

Este proyecto es parte de un curso de Desarrollo Full Stack. Consulta el archivo `package.json` para información de licencia.

---

## 👨‍💻 Autor

Desarrollado como proyecto final del curso de Desarrollo Full Stack EduTech.

---

<p align="center">
  <strong>📚 EduTech - Educación al alcance de todos 📚</strong>
</p>
