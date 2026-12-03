// One-time group allocation; automatic rules remain separate.
const fields=['campus','department','title','minMonths','maxMonths'];
function action(d,x,commit,assign){
 if(!d.isp.paths.some(p=>p.id===x.pathId&&p.published))throw Error('Chọn lộ trình đã xuất bản.');
 if(!Array.isArray(x.groups)||!x.groups.length||x.groups.length>30)throw Error('Thêm từ 1 đến 30 nhóm điều kiện.');
 for(const g of x.groups){
  if(!g||typeof g!=='object'||Array.isArray(g)||Object.keys(g).some(k=>!fields.includes(k)))throw Error('Nhóm điều kiện không hợp lệ.');
  if(!fields.some(k=>g[k]!==undefined&&g[k]!==''))throw Error('Mỗi nhóm cần ít nhất một điều kiện.');
  for(const k of fields.slice(0,3))if(g[k]!==undefined&&typeof g[k]!=='string')throw Error('Tiêu chí hồ sơ không hợp lệ.');
  for(const k of fields.slice(3))if(g[k]!==undefined&&g[k]!==''&&(!Number.isInteger(Number(g[k]))||Number(g[k])<0))throw Error('Thâm niên phải là số tháng nguyên không âm.');
  if(g.maxMonths!==undefined&&g.maxMonths!==''&&Number(g.minMonths||0)>Number(g.maxMonths))throw Error('Thâm niên tối thiểu vượt tối đa.');
 }
 if(commit&&(!/^\d{4}-\d{2}-\d{2}$/.test(x.end||'')||!Number.isFinite(Date.parse(x.end))||new Date(x.end).toISOString().slice(0,10)!==x.end))throw Error('Chọn hạn hoàn thành hợp lệ.');
 const users=[],missing=[];
 for(const u of d.users.filter(u=>u.role==='learner')){
  const p={...(d.profiles||{})[u.id],...u};let absent=new Set();
  const hit=x.groups.some(g=>{
   let ok=true;for(const k of fields.slice(0,3))if(g[k]){if(!p[k])absent.add(k);if(p[k]!==g[k])ok=false;}
   if(fields.slice(3).some(k=>g[k]!==undefined&&g[k]!=='')){
    const date=Date.parse(p.joinDate);if(!Number.isFinite(date)||date>Date.now()){absent.add('joinDate');ok=false;}
    else {const months=Math.floor((Date.now()-date)/2629800000);if(g.minMonths!==undefined&&g.minMonths!==''&&months<Number(g.minMonths))ok=false;if(g.maxMonths!==undefined&&g.maxMonths!==''&&months>Number(g.maxMonths))ok=false;}
   }return ok;
  });
  const safe={id:u.id,name:u.name,email:u.email,campus:p.campus||'',department:p.department||'',title:p.title||''};
  if(hit)users.push({...safe,alreadyAssigned:d.isp.assignments.some(a=>a.userId===u.id&&a.pathId===x.pathId)});
  else if(absent.size)missing.push({...safe,fields:[...absent]});
 }
 const eligible=users.filter(u=>!u.alreadyAssigned);
 if(commit&&!eligible.length)throw Error(users.length?'Tất cả nhân sự phù hợp đã được giao; giữ nguyên tiến độ và hạn cũ.':'Không có nhân sự phù hợp.');
 const assignments=commit?eligible.map(u=>assign(d,u.id,x.pathId,x.end)):[];
 return {users,missing,eligibleCount:eligible.length,existingCount:users.length-eligible.length,assignments};
}
module.exports={action};
