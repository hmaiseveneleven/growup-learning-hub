const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const nodes={},inputs=[{name:'title',required:true,disabled:false},{name:'managerEmail',required:false,disabled:false}];
const node=()=>({hidden:false,textContent:'',classList:{toggle(){}},dataset:{}});
nodes['#authForm']={dataset:{},elements:{name:{required:false}}};
for(const id of ['#loginTab','#registerTab','#authSubmit'])nodes[id]=node();
nodes['#nameField']={hidden:false,insertAdjacentHTML(){nodes['#trainingProfileFields']={hidden:true,querySelectorAll(){return inputs}}}};
nodes['#app']={set innerHTML(value){this.markup=value;delete nodes['#trainingProfileFields']}};
const c=vm.createContext({console,structuredClone,Date,setTimeout,clearTimeout,window:{addEventListener(){}},document:{querySelector:s=>nodes[s]||null,querySelectorAll:()=>[]},location:{hash:'#login'}});
for(const file of ['src/pages/app.js','src/features/pathways/isp-ui.js'])vm.runInContext(fs.readFileSync(file,'utf8'),c);
// Initial login must exclude newly inserted registration inputs from native validation.
vm.runInContext('authScreen(false)',c);
assert.equal(nodes['#authForm'].dataset.mode,'login');assert.equal(nodes['#trainingProfileFields'].hidden,true);
assert.ok(inputs.every(i=>i.disabled&&!i.required));assert.equal(nodes['#authForm'].elements.name.required,false);
vm.runInContext("window.authMode('register')",c);assert.ok(inputs.every(i=>!i.disabled&&!i.required));assert.equal(nodes['#authForm'].elements.name.required,true);
vm.runInContext("window.authMode('login')",c);assert.ok(inputs.every(i=>i.disabled&&!i.required));assert.equal(nodes['#authForm'].elements.name.required,false);
console.log('PASS: initial login and register/login switching exclude hidden profile fields from form validation.');
