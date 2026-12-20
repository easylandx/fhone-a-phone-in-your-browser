fhone: deploy to https://easylandx.github.io/fhone/

1. In the easylandx.github.io repository, drop this whole "fhone" folder at the repo root,
   so index.html ends up at /fhone/index.html. Commit and push.
2. Open https://easylandx.github.io/fhone/ and (on iPhone) Share > Add to Home Screen.

Why it will not mix with the main site
- manifest: id, scope and start_url are all /fhone/
- service worker: /fhone/sw.js can only control /fhone/*; it ignores every other path and
  only deletes caches that start with "fhone-"
- localStorage: every key is prefixed "fhone:" (github.io pages share one origin)
- Do not edit the root index.html, root manifest or root service worker.

Files: index.html, manifest.webmanifest, sw.js, og.png (1200x630), favicon.ico, icons/
After updating the app, bump CACHE in sw.js (fhone-v1 -> fhone-v2).
