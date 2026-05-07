# Lint Config Standard Setup Script
# 一键注入团队统一的 ESLint, Prettier, Stylelint 配置规则

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "  Lint Config Standard Setup" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check package.json exists
if (-not (Test-Path "package.json")) {
    Write-Host "Error: package.json not found in current directory!" -ForegroundColor Red
    exit 1
}

Write-Host "[1/6] Checking project structure..." -ForegroundColor Yellow

# Step 2: Backup existing config files
Write-Host "[2/6] Backing up existing configuration files..." -ForegroundColor Yellow
$backupFiles = @(
    ".eslintrc.js",
    ".eslintrc.json",
    ".eslintrc",
    ".prettierrc",
    ".prettierrc.js",
    ".prettierrc.json",
    ".stylelintrc.js",
    ".stylelintrc.json",
    ".stylelintrc",
    ".eslintignore",
    ".prettierignore",
    ".stylelintignore"
)

$backupDir = ".config-backup-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
$hasBackups = $false

foreach ($file in $backupFiles) {
    if (Test-Path $file) {
        if (-not $hasBackups) {
            New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
            $hasBackups = $true
        }
        Copy-Item -Path $file -Destination "$backupDir\$file"
        Write-Host "  Backed up: $file" -ForegroundColor Gray
    }
}

if ($hasBackups) {
    Write-Host "  Backups saved to: $backupDir" -ForegroundColor Green
}

# Step 3: Copy configuration files
Write-Host "[3/6] Copying configuration files..." -ForegroundColor Yellow

$TemplateDir = Join-Path $ScriptDir "..\templates"
Copy-Item -Path "$TemplateDir\eslintrc.js" -Destination ".eslintrc.js" -Force
Copy-Item -Path "$TemplateDir\prettierrc" -Destination ".prettierrc" -Force
Copy-Item -Path "$TemplateDir\stylelintrc.js" -Destination ".stylelintrc.js" -Force
Copy-Item -Path "$TemplateDir\eslintignore" -Destination ".eslintignore" -Force
Copy-Item -Path "$TemplateDir\prettierignore" -Destination ".prettierignore" -Force
Copy-Item -Path "$TemplateDir\stylelintignore" -Destination ".stylelintignore" -Force

Write-Host "  Configuration files copied successfully!" -ForegroundColor Green

# Step 4: Install dependencies
Write-Host "[4/6] Installing dependencies..." -ForegroundColor Yellow

$devDeps = @(
    "@babel/eslint-parser",
    "eslint",
    "eslint-config-prettier",
    "eslint-plugin-prettier",
    "eslint-plugin-vue",
    "prettier",
    "stylelint",
    "stylelint-config-prettier",
    "stylelint-config-rational-order",
    "stylelint-config-standard",
    "stylelint-declaration-block-no-ignored-properties",
    "stylelint-order",
    "stylelint-scss"
)

Write-Host "  Installing dev dependencies..." -ForegroundColor Gray
npm install --save-dev $devDeps

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to install dependencies!" -ForegroundColor Red
    exit 1
}

Write-Host "  Dependencies installed successfully!" -ForegroundColor Green

# Step 5: Configure VSCode settings
Write-Host "[5/6] Configuring VSCode settings..." -ForegroundColor Yellow

if (-not (Test-Path ".vscode")) {
    New-Item -ItemType Directory -Path ".vscode" -Force | Out-Null
}

$vscodeSettingsPath = ".vscode\settings.json"
$vscodeSettings = @{}

if (Test-Path $vscodeSettingsPath) {
    $vscodeSettings = Get-Content $vscodeSettingsPath -Raw | ConvertFrom-Json -AsHashtable
}

$vscodeSettings["editor.formatOnSave"] = $true
$vscodeSettings["editor.codeActionsOnSave"] = @{
    "source.fixAll.eslint" = $true
}
$vscodeSettings["eslint.validate"] = @(
    "javascript",
    "javascriptreact",
    "vue",
    "html"
)
$vscodeSettings["[javascript]"] = @{
    "editor.defaultFormatter" = "esbenp.prettier-vscode"
}
$vscodeSettings["[vue]"] = @{
    "editor.defaultFormatter" = "esbenp.prettier-vscode"
}
$vscodeSettings["[css]"] = @{
    "editor.defaultFormatter" = "esbenp.prettier-vscode"
}
$vscodeSettings["[scss]"] = @{
    "editor.defaultFormatter" = "esbenp.prettier-vscode"
}
$vscodeSettings["[json]"] = @{
    "editor.defaultFormatter" = "esbenp.prettier-vscode"
}

$vscodeSettings | ConvertTo-Json -Depth 10 | Set-Content -Path $vscodeSettingsPath -Encoding UTF8

Write-Host "  VSCode settings configured successfully!" -ForegroundColor Green

# Step 6: Complete
Write-Host "[6/6] Setup complete!" -ForegroundColor Yellow
Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "  Next Steps:" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Install VSCode extensions:" -ForegroundColor White
Write-Host "   - ESLint (dbaeumer.vscode-eslint)" -ForegroundColor Gray
Write-Host "   - Prettier (esbenp.prettier-vscode)" -ForegroundColor Gray
Write-Host "   - Stylelint (stylelint.vscode-stylelint)" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Verify configuration:" -ForegroundColor White
Write-Host "   - Run 'npm run lint' to check for errors" -ForegroundColor Gray
Write-Host "   - Save a file in VSCode to verify auto-formatting" -ForegroundColor Gray
Write-Host "   - Check Vue components for ESLint warnings" -ForegroundColor Gray
Write-Host ""
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""
