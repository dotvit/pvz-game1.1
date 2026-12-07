@echo off
cd /d "%~dp0"
python apply_idle_update.py || py apply_idle_update.py
pause
