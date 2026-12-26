import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import voicePlugin from './scripts/voice/vitePlugin.js';
import publicPages from './scripts/pages/vitePlugin.js';

const ROOT = import.meta.dirname;
/** 公開する ページ：アプリと、紹介ページ（scripts/pages/build.mjs が つくる kakikata/） */
const htmlFiles = () =>
  ['index.html', ...(fs.existsSync(path.join(ROOT, 'kakikata')) ? fs.readdirSync(path.join(ROOT, 'kakikata'), { recursive: true }) : []).filter((f) => f.endsWith('.html')).map((f) => path.join('kakikata', f))].map((f) => path.join(ROOT, f));

/**
 * `npm run build:file` 用：JS と CSS を index.html の中に埋めこみ、1ファイルにする。
 * ブラウザは file:// から外部の type="module" スクリプトを読めないが、
 * HTML の中に書かれたスクリプトなら動くので、ダブルクリックで開けるようになる。
 */
function inlineIntoHtml() {
  return {
    name: 'inline-into-html',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const html = bundle['index.html'];
      if (!html) return;
      let src = String(html.source);
      for (const [fileName, item] of Object.entries(bundle)) {
        const base = fileName.split('/').pop();
        if (item.type === 'chunk' && fileName.endsWith('.js')) {
          const tag = new RegExp(`<script[^>]*src="[^"]*${escapeRe(base)}"[^>]*></script>`);
          if (!tag.test(src)) continue;
          // 1ファイルにまとめたとき、あとから読みこむ部品の「先読み」の目印が残るので消す
          const code = item.code.replace(/__VITE_PRELOAD__[0-9a-f]+/g, 'void 0').replace(/<\/script/gi, '<\\/script');
          src = src.replace(tag, () => `<script type="module">${code}</script>`);
          delete bundle[fileName];
        } else if (item.type === 'asset' && fileName.endsWith('.css')) {
          const tag = new RegExp(`<link[^>]*href="[^"]*${escapeRe(base)}"[^>]*>`);
          if (!tag.test(src)) continue;
          src = src.replace(tag, () => `<style>${item.source}</style>`);
          delete bundle[fileName];
        }
      }
      html.source = src;
    },
  };
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), voicePlugin(), mode === 'file' ? inlineIntoHtml() : publicPages(ROOT)],
  // 1ファイル版では、あとから読みこむ部品（みんなモード）も同じファイルに入れる
  build:
    mode === 'file'
      ? {
          outDir: 'dist-file',
          assetsInlineLimit: 100000000,
          modulePreload: false,
          rolldownOptions: { output: { inlineDynamicImports: true } },
        }
      : { rolldownOptions: { input: htmlFiles() } },
  test: {
    environment: 'node',
    include: ['src/**/*.test.js'],
  },
}));
