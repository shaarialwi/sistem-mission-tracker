const fs=require('fs'),tw=require('tailwindcss');
(async()=>{
const js=require('esbuild').buildSync({stdin:{contents:"import React from 'react';import {createRoot} from 'react-dom/client';import App from './App.jsx';createRoot(document.getElementById('root')).render(<App/>);",resolveDir:process.cwd(),loader:'jsx'},bundle:true,minify:true,write:false,legalComments:'inline'}).outputFiles[0].text;
const style=await tw.compile(['theme','preflight','utilities'].map(n=>fs.readFileSync('node_modules/tailwindcss/'+n+'.css','utf8')).join('\n'));
const css=style.build(fs.readFileSync('App.jsx','utf8').split(/[\s"'{}\x60]+/));
fs.writeFileSync('Dashboard.html','<!doctype html><html lang="en"><meta charset="utf-8"><style>'+css+'</style><body class="bg-slate-50 text-slate-900"><div id="root"></div><script>'+js.replace(/<\/script/ig,'<\\/script')+'</script></body></html>');
})();
