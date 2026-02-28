import firebase_admin
from firebase_admin import credentials, auth, db
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr

# ==============================
# 🔥 INICIALIZAR FIREBASE
# ==============================

cred = credentials.Certificate("firebase-key.json")

firebase_admin.initialize_app(cred, {
    "databaseURL": "https://invitadosbautizo-11e92-default-rtdb.firebaseio.com/"
})

# ==============================
# 🚀 INICIALIZAR FASTAPI
# ==============================

app = FastAPI()

# Configurar CORS
origins = [
    "https://avance-proyecto-dfs.netlify.app",
    "http://localhost:19006",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==============================
# 📦 MODELO DE REGISTRO
# ==============================

class RegisterUser(BaseModel):
    nombre: str
    email: EmailStr
    password: str

# ==============================
# 👤 REGISTRAR USUARIO
# ==============================

@app.post("/register")
def register(user: RegisterUser):
    try:
        # 1️⃣ Crear usuario en Firebase Auth
        firebase_user = auth.create_user(
            email=user.email,
            password=user.password,
        )

        # 2️⃣ Crear estructura en Realtime Database
        ref = db.reference(f"users/{firebase_user.uid}")

        ref.set({
            "nombre": user.nombre,
            "correo": user.email,
            "guias": {},
            "estadisticas": {}
        })

        return {
            "message": "Usuario creado en Auth y Realtime Database",
            "uid": firebase_user.uid
        }

    except auth.EmailAlreadyExistsError:
        raise HTTPException(status_code=400, detail="El correo ya existe")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))