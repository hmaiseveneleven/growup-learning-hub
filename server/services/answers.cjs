const types=['read','video','document','single','multi','boolean','short','matching','ordering','scenario','open','pre','post'];
const reading=t=>['read','video','document'].includes(t);
const normalize=v=>String(v??'').normalize('NFKC').trim().toLocaleLowerCase('vi').replace(/\s+/g,' ').replace(/\s*%$/,'%').replace(',','.');
function validate(l,pass=70){
 if(!types.includes(l.type))throw Error('Loại hoạt động chưa hỗ trợ.');
 if(!String(l.title||'').trim())throw Error('Nhập tên hoạt động.');
 if(!Number.isFinite(Number(l.pass??pass))||Number(l.pass??pass)<1||Number(l.pass??pass)>100)throw Error('Điểm đạt phải từ 1 đến 100.');
 if(reading(l.type)){if(!l.body?.trim())throw Error('Nhập nội dung bài học.');return}
 if(l.type==='open'){if(!l.body?.trim()||!l.rubric?.trim())throw Error('Tự luận cần yêu cầu và rubric.');return}
 if(!l.question?.trim())throw Error('Nhập câu hỏi.');if(!l.explanation?.trim())throw Error('Câu chấm tự động cần giải thích đáp án.');
 if(l.type==='short'){if(!l.acceptedAnswers?.length||l.acceptedAnswers.some(a=>!normalize(a)))throw Error('Điền ngắn cần đáp án được chấp nhận.');return}
 if(!Array.isArray(l.options)||l.options.length<2||l.options.some(o=>typeof o!=='string'||!o.trim()))throw Error('Cần ít nhất hai lựa chọn.');
 if(!Array.isArray(l.correct)||!l.correct.length||l.correct.some(i=>!Number.isInteger(i)||i<0||i>=l.options.length))throw Error('Cần cấu hình đáp án hợp lệ.');
 if(l.type!=='matching'&&new Set(l.correct).size!==l.correct.length)throw Error('Đáp án không được trùng.');
 if(l.type==='matching'&&(!l.prompts?.length||l.prompts.length!==l.correct.length))throw Error('Ghép cặp cần một đáp án cho mỗi vế.');
 if(l.type==='ordering'&&(l.correct.length!==l.options.length||new Set(l.correct).size!==l.options.length))throw Error('Sắp xếp cần đủ vị trí, không trùng.');
 if(l.type==='boolean'&&(l.options.length!==2||l.correct.length!==1))throw Error('Đúng/sai cần hai lựa chọn và một đáp án.');
 if(['single','scenario','pre','post'].includes(l.type)&&l.correct.length!==1)throw Error('Câu một đáp án chỉ chọn một đáp án đúng.');
}
function grade(l,x){
 if(l.type==='short'){let text=String(x.text||'').slice(0,2000);if(!normalize(text))throw Error('Nhập câu trả lời.');return {score:l.acceptedAnswers.some(v=>normalize(v)===normalize(text))?100:0,text}}
 let a=x.selected;if(!Array.isArray(a)||!a.length||a.some(i=>!Number.isInteger(i)||i<0||i>=l.options.length))throw Error('Chọn câu trả lời hợp lệ.');
 if(['matching','ordering'].includes(l.type)){
  let n=l.type==='matching'?l.prompts.length:l.options.length;if(a.length!==n||(l.type==='ordering'&&new Set(a).size!==n))throw Error('Hoàn thành đủ các vị trí.');
  return {score:Math.round(a.filter((v,i)=>v===l.correct[i]).length/n*100),selected:a};
 }
 if(new Set(a).size!==a.length|| (l.type!=='multi'&&a.length!==1))throw Error('Câu trả lời không hợp lệ.');
 return {score:[...a].sort().join(',')===[...l.correct].sort().join(',')?100:0,selected:a};
}
function redact(l){for(const k of ['correct','acceptedAnswers','feedbacks','explanation'])delete l[k];return l}
module.exports={types,reading,normalize,validate,grade,redact};
