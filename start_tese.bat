@echo off
echo Testing Environment... > test_run.txt
pip --version >> test_run.txt 2>&1
npm --version >> test_run.txt 2>&1
echo --- >> test_run.txt
echo Starting Backend... >> test_run.txt
cd backend
start /B python -m backend.main > backend_log.txt 2>&1
cd ..
echo Starting Frontend... >> test_run.txt
cd frontend
start /B npm run dev > frontend_log.txt 2>&1
cd ..
echo Done. >> test_run.txt
