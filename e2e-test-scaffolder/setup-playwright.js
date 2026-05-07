const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 开始初始化 Playwright 环境...\n');

const SKILL_DIR = __dirname;
const PROJECT_ROOT = path.join(SKILL_DIR, '../../../');

function runCommand(command, cwd = PROJECT_ROOT) {
  try {
    console.log(`执行命令: ${command}`);
    execSync(command, { cwd, stdio: 'inherit' });
    console.log('✅ 成功\n');
  } catch (error) {
    console.error('❌ 执行失败:', error.message);
    process.exit(1);
  }
}

function copyTemplate(src, dest) {
  const srcPath = path.join(SKILL_DIR, src);
  const destPath = path.join(PROJECT_ROOT, dest);
  
  if (!fs.existsSync(path.dirname(destPath))) {
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
  }
  
  fs.copyFileSync(srcPath, destPath);
  console.log(`✅ 已创建: ${dest}`);
}

console.log('📦 安装依赖...');
runCommand('npm install -D @playwright/test typescript ts-node @types/node --legacy-peer-deps');

console.log('🌐 安装浏览器...');
runCommand('npx playwright install chromium');

console.log('\n📁 创建配置文件...');
if (!fs.existsSync(path.join(PROJECT_ROOT, 'playwright.config.ts'))) {
  copyTemplate('templates/playwright.config.ts', 'playwright.config.ts');
} else {
  console.log('ℹ️  playwright.config.ts 已存在，跳过');
}

console.log('\n📁 创建测试目录和示例...');
const testsDir = path.join(PROJECT_ROOT, 'tests');
if (!fs.existsSync(testsDir)) {
  fs.mkdirSync(testsDir);
}

const fixturesDir = path.join(PROJECT_ROOT, 'tests/fixtures');
if (!fs.existsSync(fixturesDir)) {
  fs.mkdirSync(fixturesDir);
}

copyTemplate('templates/login.spec.ts', 'tests/login.spec.ts');
copyTemplate('templates/form.spec.ts', 'tests/form.spec.ts');
copyTemplate('templates/table.spec.ts', 'tests/table.spec.ts');
copyTemplate('templates/fixtures/element-ui-helpers.ts', 'tests/fixtures/element-ui-helpers.ts');

console.log('\n✅ Playwright 初始化完成！');
console.log('\n📖 接下来请运行:');
console.log('   npx playwright test          # 运行所有测试');
console.log('   npx playwright test --headed # 带浏览器界面运行');
console.log('   npx playwright show-report   # 查看测试报告');
console.log('\n🎨 您可以根据项目需求修改 tests/ 目录下的测试文件');
