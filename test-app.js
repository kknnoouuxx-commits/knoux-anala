import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('🔍 KNOUX - اختبار شامل للتطبيق\n');

const checks = {
  '✅ Frontend Files': [
    'src/App.tsx',
    'src/main.tsx',
    'src/index.css',
    'src/components/SplashScreen.tsx',
    'src/pages/LandingPage.tsx',
    'src/pages/Dashboard.tsx',
    'src/store/useProjectStore.ts',
    'src/store/useLicenseStore.ts',
    'src/services/whatsappService.ts',
  ],
  '✅ Backend Files': [
    'backend/src/main.ts',
    'backend/src/app.module.ts',
    'backend/package.json',
  ],
  '✅ Config Files': [
    'package.json',
    'vite.config.ts',
    'tailwind.config.js',
    'tsconfig.json',
    'docker-compose.yml',
  ],
  '✅ Deployment Files': [
    'DEPLOY.md',
    'QUICKSTART.md',
    'render.yaml',
    '.env.example',
    'README.md',
  ],
};

let allPassed = true;

for (const [category, files] of Object.entries(checks)) {
  console.log(`\n${category}:`);
  for (const file of files) {
    const exists = fs.existsSync(path.join(__dirname, file));
    console.log(`  ${exists ? '✅' : '❌'} ${file}`);
    if (!exists) allPassed = false;
  }
}

console.log('\n📊 نتيجة الاختبار:');
if (allPassed) {
  console.log('✅ جميع الملفات موجودة!');
  console.log('\n🚀 التطبيق جاهز للتشغيل:');
  console.log('   npm install && npm run dev');
} else {
  console.log('❌ بعض الملفات مفقودة!');
  process.exit(1);
}
