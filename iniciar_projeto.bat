@echo off
echo ==========================================
echo    INICIANDO FASTAPI + NEXT.JS
echo ==========================================
echo.

echo [1/2] Configurando e iniciando o Backend (Python)...
cd backend
echo Criando ambiente virtual...
python -m venv venv
echo Instalando as dependencias do backend...
call venv\Scripts\activate
pip install -r requirements.txt
echo Iniciando o servidor FastAPI...
start "Backend - FastAPI" cmd /k "call venv\Scripts\activate && uvicorn main:app --reload"
cd ..

echo.
echo [2/2] Configurando e iniciando o Frontend (Next.js)...
cd frontend
echo Instalando as dependencias do frontend...
call npm install
echo Iniciando o servidor Next.js...
start "Frontend - Next.js" cmd /k "npm run dev"
cd ..

echo.
echo ==========================================
echo Tudo perfeito! 
echo O Backend esta rodando na porta 8000.
echo O Frontend esta rodando na porta 3000.
echo.
echo Acesse no navegador: http://localhost:3000
echo ==========================================
pause