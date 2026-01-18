@echo off
REM Script pour démarrer Smart Office (Frontend + Backend)
REM Nécessite Windows avec Maven et Node.js installés

title Smart Office - Startup
color 0A

cls
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║                                                            ║
echo ║           SMART OFFICE - Application Fullstack            ║
echo ║                                                            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo [1/2] Démarrage du Backend Spring Boot...
echo.

REM Démarrer le backend dans une nouvelle fenêtre
start "Smart Office - Backend (Spring Boot)" cmd /k "cd /d "c:\Users\rania\OneDrive\Desktop\tout\Stage\AppSpring" && mvn spring-boot:run"

REM Attendre 15 secondes pour que le backend démarre
echo Attente du démarrage du backend... (15 secondes)
timeout /t 15 /nobreak

echo.
echo [2/2] Démarrage du Frontend React (Vite)...
echo.

REM Démarrer le frontend dans une autre fenêtre
start "Smart Office - Frontend (React + Vite)" cmd /k "cd /d "c:\Users\rania\OneDrive\Desktop\tout\Stage\AppSpring\smart-office-frontend" && npm run dev"

REM Attendre un peu
timeout /t 5 /nobreak

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║                   DÉMARRAGE TERMINÉ !                     ║
echo ║                                                            ║
echo ║  Frontend:  http://localhost:5173 (ou 5174)               ║
echo ║  Backend:   http://localhost:8082                         ║
echo ║  H2-Console: http://localhost:8082/h2-console             ║
echo ║                                                            ║
echo ║  Les deux fenêtres sont maintenant ouvertes.             ║
echo ║  Appuyez sur Ctrl+C pour arrêter un serveur.             ║
echo ║                                                            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
pause
