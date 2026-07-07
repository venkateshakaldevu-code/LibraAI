#!/usr/bin/env pwsh
# LibraAI — Start all servers
# Usage:  .\start.ps1
# Requires: Node.js 18+ already installed

$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   LibraAI — Starting Application       " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$root = Split-Path -Parent $MyInvocation.MyCommand.Path

# Start backend
Write-Host "Starting Backend API..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root\libra-ai\backend'; Write-Host 'Backend starting...' -ForegroundColor Green; npm run dev" -WindowStyle Normal

Start-Sleep -Seconds 2

# Start frontend
Write-Host "Starting Frontend..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root\libra-ai\frontend'; Write-Host 'Frontend starting...' -ForegroundColor Green; npm run dev" -WindowStyle Normal

Start-Sleep -Seconds 4

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   LibraAI is starting up!" -ForegroundColor Green
Write-Host "" 
Write-Host "   Frontend:  http://localhost:3000" -ForegroundColor White
Write-Host "   Backend:   http://localhost:5000" -ForegroundColor White
Write-Host "   API Health: http://localhost:5000/health" -ForegroundColor White
Write-Host ""
Write-Host "   Login:  student@libraai.com / password123" -ForegroundColor Cyan
Write-Host "   Admin:  admin@libraai.com / password123" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Open browser after a short wait
Start-Sleep -Seconds 3
Start-Process "http://localhost:3000"
