const React=require('react'),ssr=require('react-dom/server'),fs=require('fs');
const mock=require('./mock.json');
const code=fs.readFileSync('App.jsx','utf8');
for(const success of [true,false]){
 const input=success?code.replace('useState([])','useState('+JSON.stringify(mock.missions)+')').replace("useState('loading')","useState('synced')"):code.replace("useState('loading')","useState('error')").replace("useState('')","useState('Read failed')");
 const built=require('esbuild').transformSync(input,{loader:'jsx',format:'cjs'});
 const lib={};new Function('module','require',built.code)(lib,require);
 const html=ssr.renderToString(React.createElement(lib.exports.default));
 console.log(html.length,html.includes('Test mission'),html.includes('Read failed'));
}
