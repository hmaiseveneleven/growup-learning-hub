const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
function check(dir){for(const item of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,item.name);if(item.isDirectory())check(file);else if(/\.(cjs|js)$/.test(file)){const r=spawnSync(process.execPath,['--check',file],{stdio:'inherit'});if(r.status!==0)process.exit(r.status||1)}}}
for(const dir of ['src','server','scripts'])check(dir);
for(const name of fs.readdirSync('.').filter(n=>n.endsWith('.cjs'))) {const r=spawnSync(process.execPath,['--check',name],{stdio:'inherit'});if(r.status!==0)process.exit(r.status||1)}
console.log('PASS syntax: frontend, backend, CLI and tests.');
