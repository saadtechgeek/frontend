# PowerShell script to clean all node_modules and build artifacts

Write-Host "Cleaning Angular Microfrontend Project..." -ForegroundColor Cyan

# Clean root
Write-Host "`nCleaning root..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force "node_modules"
    Write-Host "  ✓ Removed node_modules" -ForegroundColor Green
}
if (Test-Path "package-lock.json") {
    Remove-Item -Force "package-lock.json"
    Write-Host "  ✓ Removed package-lock.json" -ForegroundColor Green
}

# Clean shell
Write-Host "`nCleaning shell..." -ForegroundColor Yellow
if (Test-Path "shell/node_modules") {
    Remove-Item -Recurse -Force "shell/node_modules"
    Write-Host "  ✓ Removed shell/node_modules" -ForegroundColor Green
}
if (Test-Path "shell/dist") {
    Remove-Item -Recurse -Force "shell/dist"
    Write-Host "  ✓ Removed shell/dist" -ForegroundColor Green
}
if (Test-Path "shell/.angular") {
    Remove-Item -Recurse -Force "shell/.angular"
    Write-Host "  ✓ Removed shell/.angular" -ForegroundColor Green
}
if (Test-Path "shell/package-lock.json") {
    Remove-Item -Force "shell/package-lock.json"
    Write-Host "  ✓ Removed shell/package-lock.json" -ForegroundColor Green
}

# Clean sales-mfe
Write-Host "`nCleaning sales-mfe..." -ForegroundColor Yellow
if (Test-Path "sales-mfe/node_modules") {
    Remove-Item -Recurse -Force "sales-mfe/node_modules"
    Write-Host "  ✓ Removed sales-mfe/node_modules" -ForegroundColor Green
}
if (Test-Path "sales-mfe/dist") {
    Remove-Item -Recurse -Force "sales-mfe/dist"
    Write-Host "  ✓ Removed sales-mfe/dist" -ForegroundColor Green
}
if (Test-Path "sales-mfe/.angular") {
    Remove-Item -Recurse -Force "sales-mfe/.angular"
    Write-Host "  ✓ Removed sales-mfe/.angular" -ForegroundColor Green
}
if (Test-Path "sales-mfe/package-lock.json") {
    Remove-Item -Force "sales-mfe/package-lock.json"
    Write-Host "  ✓ Removed sales-mfe/package-lock.json" -ForegroundColor Green
}

# Clean order-mfe
Write-Host "`nCleaning order-mfe..." -ForegroundColor Yellow
if (Test-Path "order-mfe/node_modules") {
    Remove-Item -Recurse -Force "order-mfe/node_modules"
    Write-Host "  ✓ Removed order-mfe/node_modules" -ForegroundColor Green
}
if (Test-Path "order-mfe/dist") {
    Remove-Item -Recurse -Force "order-mfe/dist"
    Write-Host "  ✓ Removed order-mfe/dist" -ForegroundColor Green
}
if (Test-Path "order-mfe/.angular") {
    Remove-Item -Recurse -Force "order-mfe/.angular"
    Write-Host "  ✓ Removed order-mfe/.angular" -ForegroundColor Green
}
if (Test-Path "order-mfe/package-lock.json") {
    Remove-Item -Force "order-mfe/package-lock.json"
    Write-Host "  ✓ Removed order-mfe/package-lock.json" -ForegroundColor Green
}

Write-Host "`n✨ Clean complete!" -ForegroundColor Cyan
Write-Host "`nTo reinstall dependencies, run: npm run install:all" -ForegroundColor Yellow
