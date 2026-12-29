import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({base:'./',build:{rollupOptions:{input:{main:resolve('index.html'),blog:resolve('blog.html'),verhaal:resolve('mijn-verhaal.html'),cv:resolve('cv.html'),longread:resolve('longread.html'),eersteVerhaal:resolve('eerste-verhaal.html'),kleinBeginnen:resolve('klein-beginnen.html'),twoFactorHow:resolve('2fa-hoe-dan.html'),ciamAttacks:resolve('veel-voorkomende-ciam-attacks.html')}}}});
