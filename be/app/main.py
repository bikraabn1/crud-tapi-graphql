from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .schema import graphql_app as graphql_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Mengizinkan semua domain. Ganti dengan domain frontend-mu di production
    allow_credentials=True,
    allow_methods=["*"],  # Mengizinkan semua method (POST, GET, OPTIONS, dll)
    allow_headers=["*"],  # Mengizinkan semua header
)

app.include_router(graphql_router, prefix="/graphql")

@app.get("/")
def hello():
    return {"message" : "Hello World"}


