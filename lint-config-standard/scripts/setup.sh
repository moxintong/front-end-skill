#!/bin/bash

# Lint Config Standard Setup Script
# 一键注入团队统一的 ESLint, Prettier, Stylelint 配置规则

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "========================================="
echo "  Lint Config Standard Setup"
echo "========================================="
echo ""

# Step 1: Check package.json exists
if [ ! -f "package.json" ]; then
    echo "Error: package.json not found in current directory!"
    exit 1
fi

echo "[1/6] Checking project structure..."

# Step 2: Backup existing config files
echo "[2/6] Backing up existing configuration files..."
BACKUP_FILES=(
    ".eslintrc.js"
    ".eslintrc.json"
    ".eslintrc"
    ".prettierrc"
    ".prettierrc.js"
    ".prettierrc.json"
    ".stylelintrc.js"
    ".stylelintrc.json"
    ".stylelintrc"
    ".eslintignore"
    ".prettierignore"
    ".stylelintignore"
)

BACKUP_DIR=".config-backup-$(date +%Y%m%d-%H%M%S)"
HAS_BACKUPS=false

for file in "${BACKUP_FILES[@]}"; do
    if [ -f "$file" ]; then
        if [ "$HAS_BACKUPS" = false ]; then
            mkdir -p "$BACKUP_DIR"
            HAS_BACKUPS=true
        fi
        cp "$file" "$BACKUP_DIR/$file"
        echo "  Backed up: $file"
    fi
done

if [ "$HAS_BACKUPS" = true ]; then
    echo "  Backups saved to: $BACKUP_DIR"
fi

# Step 3: Copy configuration files
echo "[3/6] Copying configuration files..."

TEMPLATE_DIR="$(dirname "$SCRIPT_DIR")/templates"
cp "$TEMPLATE_DIR/eslintrc.js" ".eslintrc.js"
cp "$TEMPLATE_DIR/prettierrc" ".prettierrc"
cp "$TEMPLATE_DIR/stylelintrc.js" ".stylelintrc.js"
cp "$TEMPLATE_DIR/eslintignore" ".eslintignore"
cp "$TEMPLATE_DIR/prettierignore" ".prettierignore"
cp "$TEMPLATE_DIR/stylelintignore" ".stylelintignore"

echo "  Configuration files copied successfully!"

# Step 4: Install dependencies
echo "[4/6] Installing dependencies..."

DEV_DEPS=(
    "@babel/eslint-parser"
    "eslint"
    "eslint-config-prettier"
    "eslint-plugin-prettier"
    "eslint-plugin-vue"
    "prettier"
    "stylelint"
    "stylelint-config-prettier"
    "stylelint-config-rational-order"
    "stylelint-config-standard"
    "stylelint-declaration-block-no-ignored-properties"
    "stylelint-order"
    "stylelint-scss"
)

echo "  Installing dev dependencies..."
npm install --save-dev "${DEV_DEPS[@]}"

echo "  Dependencies installed successfully!"

# Step 5: Configure VSCode settings
echo "[5/6] Configuring VSCode settings..."

mkdir -p ".vscode"

VSCODE_SETTINGS_PATH=".vscode/settings.json"
VSCODE_SETTINGS="{}"

if [ -f "$VSCODE_SETTINGS_PATH" ]; then
    VSCODE_SETTINGS=$(cat "$VSCODE_SETTINGS_PATH")
fi

# Use Node.js to merge and update settings
node -e "
const fs = require('fs');
const settings = $VSCODE_SETTINGS;
settings['editor.formatOnSave'] = true;
settings['editor.codeActionsOnSave'] = { 'source.fixAll.eslint': true };
settings['eslint.validate'] = ['javascript', 'javascriptreact', 'vue', 'html'];
settings['[javascript]'] = { 'editor.defaultFormatter': 'esbenp.prettier-vscode' };
settings['[vue]'] = { 'editor.defaultFormatter': 'esbenp.prettier-vscode' };
settings['[css]'] = { 'editor.defaultFormatter': 'esbenp.prettier-vscode' };
settings['[scss]'] = { 'editor.defaultFormatter': 'esbenp.prettier-vscode' };
settings['[json]'] = { 'editor.defaultFormatter': 'esbenp.prettier-vscode' };
fs.writeFileSync('$VSCODE_SETTINGS_PATH', JSON.stringify(settings, null, 2));
"

echo "  VSCode settings configured successfully!"

# Step 6: Complete
echo "[6/6] Setup complete!"
echo ""
echo "========================================="
echo "  Next Steps:"
echo "========================================="
echo ""
echo "1. Install VSCode extensions:"
echo "   - ESLint (dbaeumer.vscode-eslint)"
echo "   - Prettier (esbenp.prettier-vscode)"
echo "   - Stylelint (stylelint.vscode-stylelint)"
echo ""
echo "2. Verify configuration:"
echo "   - Run 'npm run lint' to check for errors"
echo "   - Save a file in VSCode to verify auto-formatting"
echo "   - Check Vue components for ESLint warnings"
echo ""
echo "========================================="
echo ""
