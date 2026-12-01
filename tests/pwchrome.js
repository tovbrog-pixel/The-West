// Preload shim: make every test launch the system Chrome (NODE_OPTIONS="--require ./pwchrome.js").
const pw=require('playwright'); const orig=pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch=(o={})=>orig(Object.assign({},o,{executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:[...(o.args||[]),'--no-sandbox','--disable-gpu-sandbox']}));
