const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawn}=require('node:child_process');
const isp=require('./server/services/isp.cjs');
async function main(){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'growup-isp-')),port=32000+Math.floor(Math.random()*10000),base=`http://127.0.0.1:${port}`;
 const child=spawn(process.execPath,['server.cjs'],{cwd:__dirname,env:{...process.env,PORT:String(port),DATABASE_FILE:path.join(dir,'test.sqlite'),SESSION_SECRET:'isolated-test-secret',MAIL_WEBHOOK_URL:''},stdio:['ignore','pipe','pipe']});
 try{
 await new Promise((resolve,reject)=>{child.stdout.once('data',resolve);child.once('exit',code=>reject(Error('Server exited '+code)));setTimeout(()=>reject(Error('Startup timeout')),10000).unref()});
 // Use existing imported users only as read-only fixtures; test identities are new.
 async function req(url,method='GET',data,cookie){let r=await fetch(base+url,{method,headers:{'Content-Type':'application/json',...(cookie?{cookie}:{})},body:data?JSON.stringify(data):undefined});let text=await r.text();return {status:r.status,data:JSON.parse(text),cookie:r.headers.get('set-cookie')?.split(';')[0]}}
 const {DatabaseSync}=require('node:sqlite');let sql=new DatabaseSync(path.join(dir,'test.sqlite'));let first=await req('/api/bootstrap');assert.equal(first.status,200);
 // Dedicated empty state, never alter the real database or app.json.
 let d={courses:[],users:[],progress:{},rewards:{},attempts:[],submissions:[],questions:[],notifications:[],profiles:{},assignments:[],settings:{},expEvents:[]};isp.seed(d);sql.prepare('INSERT OR REPLACE INTO state(id,json) VALUES(1,?)').run(JSON.stringify(d));
 const admin=await req('/api/register','POST',{name:'Admin test',email:'admin@test.invalid',password:'testing-only-123'});assert.equal(admin.status,201);assert.equal((await req('/api/admin/claim','POST',{},admin.cookie)).status,200);
 const a=await req('/api/register','POST',{name:'Teacher A',email:'a@test.invalid',password:'testing-only-123'}),b=await req('/api/register','POST',{name:'Teacher B',email:'b@test.invalid',password:'testing-only-123'});
 const adminState=await req('/api/isp','GET',null,admin.cookie);let demo=adminState.data.paths[0];
 assert.equal((await req('/api/isp/admin/assign','POST',{pathId:demo.id,userIds:[a.data.user.id,b.data.user.id],end:'2020-01-01'},admin.cookie)).status,200);
 await req('/api/isp/admin/assign','POST',{pathId:demo.id,userIds:[a.data.user.id]},admin.cookie);
 let state=(await req('/api/isp','GET',null,a.cookie)).data;assert.equal(state.assignments.length,1);let id=state.assignments[0].id;assert.equal(state.assignments[0].path.courses[0].lessons[1].correct,undefined);
 const activity=(lessonId,action,selected)=>req('/api/isp/activity','POST',{assignmentId:id,lessonId,action,selected},a.cookie);
 assert.equal((await activity('isp-quiz','submit',[1])).status,403);
 await activity('isp-read','access');state=(await req('/api/isp','GET',null,a.cookie)).data;assert.equal(state.ledger.length,0);
 await Promise.all([activity('isp-read','complete'),activity('isp-read','complete')]);state=(await req('/api/isp','GET',null,a.cookie)).data;assert.equal(state.ledger.reduce((s,e)=>s+e.amount,0),10);assert.equal(state.badges[0].id,'start');
 let fail=await activity('isp-quiz','submit',[0]);assert.equal(fail.data.passed,false);assert.equal((await activity('isp-scenario','submit',[1])).status,403);
 await activity('isp-quiz','submit',[1]);await activity('isp-quiz','submit',[1]);state=(await req('/api/isp','GET',null,a.cookie)).data;assert.equal(state.ledger.reduce((s,e)=>s+e.amount,0),30);
 await activity('isp-scenario','submit',[1]);await activity('isp-scenario','submit',[1]);state=(await req('/api/isp','GET',null,a.cookie)).data;assert.equal(state.ledger.reduce((s,e)=>s+e.amount,0),200);assert.equal(state.assignments[0].progress,100);assert.equal(state.certificates.length,1);assert.equal(state.badges.length,2);
 let other=(await req('/api/isp','GET',null,b.cookie)).data;assert.equal(other.ledger.length,0);assert.equal(other.assignments[0].progress,0);
 assert.equal((await req('/api/isp/activity','POST',{assignmentId:id,lessonId:'isp-read',action:'complete'},b.cookie)).status,404);
 assert.equal((await req('/api/isp/admin/remind','POST',{},b.cookie)).status,403);
 await req('/api/data','PUT',{progress:{forged:{done:['all']}},rewards:{hack:999999}},a.cookie);assert.equal((await req('/api/isp','GET',null,a.cookie)).data.ledger.reduce((s,e)=>s+e.amount,0),200);
 await req('/api/isp/admin/remind','POST',{},admin.cookie);await req('/api/isp/admin/remind','POST',{},admin.cookie);state=(await req('/api/isp','GET',null,admin.cookie)).data;assert.equal(state.mail.filter(m=>m.key.startsWith('overdue:')).length,1);assert.ok(state.mail.every(m=>m.status==='test'));
 await req('/api/isp/admin/rule','POST',{pathId:demo.id,title:'Giáo viên'},admin.cookie);await req('/api/admin/users','PATCH',{id:b.data.user.id,title:'Giáo viên'},admin.cookie);await req('/api/isp/admin/run-rules','POST',{},admin.cookie);assert.equal((await req('/api/isp','GET',null,b.cookie)).data.assignments.length,1);
 assert.equal((await fetch(base+'/server.cjs')).status,403);assert.equal((await fetch(base+'/.env')).status,403);
 const cert=await fetch(base+'/api/isp/certificate?id='+state.certificates[0].id,{headers:{cookie:a.cookie}});assert.equal(cert.status,200);assert.match(await cert.text(),/Teacher A/);
 assert.equal((await fetch(base+'/api/isp/certificate?id='+state.certificates[0].id,{headers:{cookie:b.cookie}})).status,404);
 let legacy={...d,isp:undefined,rewards:{old:{'old@1/read':10}}};isp.migrate(legacy);isp.migrate(legacy);assert.equal(legacy.isp.ledger.length,1);assert.equal(legacy.isp.ledger[0].amount,10);
 // Three distinct course milestones grant steady badge once.
 let unit={...structuredClone(d),isp:undefined};unit.users=[{id:'u',name:'U',role:'learner',email:'u@test.invalid'}];isp.migrate(unit);let p={id:'three',title:'Three',published:true,courses:[1,2,3].map(n=>({id:'c'+n,title:'C'+n,lessons:[{id:'l'+n,type:'read',title:'L'+n,body:'Nội dung thử'}]}))};isp.action(unit,{role:'admin'},'/api/isp/admin/path',p);isp.action(unit,{role:'admin'},'/api/isp/admin/assign',{pathId:'three',userIds:['u']});let aid=unit.isp.assignments[0].id;for(let n=1;n<=3;n++)isp.action(unit,unit.users[0],'/api/isp/activity',{assignmentId:aid,lessonId:'l'+n,action:'complete'});assert.equal(unit.isp.badges.filter(b=>b.id==='steady').length,1);
 console.log('PASS: isolation, backend permissions, access vs completion, concurrent retry, quiz fail/pass, 30 EXP, course/path milestones, certificates, badges, reminders, rules, migration and static protection.');sql.close();
 }finally{child.kill()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
