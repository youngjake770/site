warning: in the working copy of 'package.json', LF will be replaced by CRLF the next time Git touches it
[1mdiff --git a/next.config.js b/next.config.js[m
[1mindex e9f161f..de21ebd 100644[m
[1m--- a/next.config.js[m
[1m+++ b/next.config.js[m
[36m@@ -16,7 +16,7 @@[m [mlet config = {[m
 [m
   // Keep static generation config[m
   generateBuildId: async () => {[m
[31m-    return `build-${new Date().toISOString()}`;[m
[32m+[m[32m    return `build-${Date.now()}`;[m
   },[m
 [m
   pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],[m
[1mdiff --git a/package.json b/package.json[m
[1mindex e699c35..9b6f8af 100644[m
[1m--- a/package.json[m
[1m+++ b/package.json[m
[36m@@ -18,7 +18,7 @@[m
     "format:check": "prettier --check",[m
     "analyze": "ANALYZE=true NODE_OPTIONS='--max-old-space-size=4096' next build",[m
     "prepare": "ts-node --project tsconfig.node.json .github/scripts/prepare-hooks.ts",[m
[31m-    "clean": "rm -rf out .netlify/plugins/node_modules node_modules/.cache",[m
[32m+[m[32m    "clean": "node -e \"const fs=require('fs'); ['out','.netlify/plugins/node_modules','node_modules/.cache'].forEach(p=>fs.rmSync(p,{recursive:true,force:true}))\"",[m
     "reset": "npm run clean && npm install",[m
     "ci": "npm run lint && npm run type-check && npm run test:unit:ci",[m
     "test": "npm run test:unit && npm run test:e2e",[m
