from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI()

# Configuração de CORS para permitir requisições Next.js
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # aceitar requisições de qualquer lugar
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# estrutura de dados
class Produto(BaseModel):
    id: int
    nome: str
    descricao: str

# "Banco de dados"
banco_de_dados = [
    {"id": 1, "nome": "Teclado Mecânico", "descricao": "Teclado switch brown para digitação."},
    {"id": 2, "nome": "Monitor 24 polegadas", "descricao": "Monitor IPS Full HD 75Hz."},
    {"id": 3, "nome": "Mouse Sem Fio", "descricao": "Mouse ergonômico com bateria de longa duração."}
]

# Rota buscar produtos
@app.get("/api/produtos", response_model=List[Produto])
def obter_produtos():
    return banco_de_dados