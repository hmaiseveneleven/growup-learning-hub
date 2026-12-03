// Reuse the existing notification records; additions are compatible with old rows.
function list(d,u){return d.notifications.filter(n=>n.userId===u.id).map(n=>{
 const badge=n.badgeId?d.isp.badges.find(b=>b.userId===u.id&&b.id===n.badgeId):d.isp.badges.find(b=>b.userId===u.id&&n.title==='Danh hiệu mới: '+b.title);
 return {...n,...(badge?{kind:'badge',badgeId:badge.id,badgeTitle:badge.title}:{}),readAt:n.readAt||null};
 }).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')))}
function update(d,u,x,kind){const n=d.notifications.find(n=>n.id===x.id&&n.userId===u.id);if(!n)throw Object.assign(Error('Không tìm thấy thông báo.'),{status:404});if(kind==='read')n.readAt??=new Date().toISOString();else {const row=list(d,u).find(v=>v.id===n.id);if(row.kind!=='badge')throw Error('Thông báo không phải danh hiệu.');n.popupSeenAt??=new Date().toISOString()};return {ok:true}}
function assigned(d,u,a){d.notifications.push({id:require('node:crypto').randomUUID(),userId:u.id,kind:'assignment',assignmentId:a.id,title:`Bạn có một hành trình học tập mới! Lộ trình ${a.path.title} đã sẵn sàng để bạn khám phá.`,date:new Date().toISOString()})}
function earned(d,uid,id,title){d.notifications.push({id:require('node:crypto').randomUUID(),userId:uid,kind:'badge',badgeId:id,title:`Chúc mừng bạn đã đạt danh hiệu ${title}! Mỗi bước tiến đều đáng tự hào.`,date:new Date().toISOString()})}
function completed(d,a){d.notifications.push({id:require('node:crypto').randomUUID(),userId:a.userId,kind:'completion',assignmentId:a.id,title:`Chúc mừng bạn đã hoàn thành ${a.path.title}! Cùng nhìn lại những gì bạn đã đạt được nhé.`,date:a.completedAt})}
module.exports={list,update,assigned,earned,completed};
