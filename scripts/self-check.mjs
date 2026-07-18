import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

async function read(relativePath) {
  return readFile(path.join(projectRoot, relativePath), 'utf8');
}

const [homePage, authPage, dashboardPage, globalsCss] = await Promise.all([
  read('app/page.js'),
  read('app/auth/page.js'),
  read('app/dashboard/page.js'),
  read('app/globals.css'),
]);

assert(homePage.includes('به مدل‌های برتر هوش مصنوعی با یک API متصل شوید'));
assert(homePage.includes('سازگار با OpenAI — بدون بازنویسی کامل کلاینت'));
assert(authPage.includes('شروع با یک حساب امن'));
assert(dashboardPage.includes('کلید API ساخته شد'));
assert(dashboardPage.includes('Playground'));
assert(globalsCss.includes('.dashboard-shell'));
assert(globalsCss.includes('.hero'));

console.log('self-check ok');
