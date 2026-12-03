function progress(a,lessons=a.path.courses.flatMap(c=>c.lessons)){
 const required=lessons.filter(l=>l.required!==false),done=required.filter(l=>a.done.includes(l.id)).length;
 return {requiredCount:required.length,completedCount:done,progress:required.length?Math.round(done/required.length*100):0};
}
function courses(a){return a.path.courses.map((c,index)=>{
 const p=progress(a,c.lessons),locked=a.path.courses.slice(0,index).some(prev=>prev.lessons.some(l=>l.required!==false&&!a.done.includes(l.id))),complete=p.requiredCount>0&&p.completedCount===p.requiredCount,started=c.lessons.some(l=>a.done.includes(l.id))||!!a.lastLessons?.[c.id]||c.lessons.some(l=>l.id===a.lastLessonId);
 return {id:c.id,...p,locked,status:locked?'Chưa mở khóa':complete?'Đã hoàn thành':started?'Đang học':'Sẵn sàng học',reason:locked?`Hoàn thành các khóa trước (đến khóa ${index}) để mở khóa học này.`:''};
})}
function canOpenCourse(a,lesson){const c=a.path.courses.find(c=>c.lessons.some(l=>l.id===lesson.id));return !!c&&!courses(a).find(x=>x.id===c.id).locked}
module.exports={progress,courses,canOpenCourse};
