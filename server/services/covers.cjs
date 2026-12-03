const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
function upload(root,x){
 const match=/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(x.data||''));if(!match)throw Error('Chọn ảnh PNG, JPEG hoặc WebP.');
 const bytes=Buffer.from(match[2],'base64');if(!bytes.length||bytes.length>2*1024*1024)throw Error('Ảnh bìa tối đa 2 MB.');
 const valid=match[1]==='png'?bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])):match[1]==='jpeg'?bytes[0]===255&&bytes[1]===216&&bytes[2]===255:bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP';
 if(!valid)throw Error('Nội dung ảnh không đúng định dạng.');const dir=process.env.COVERS_DIRECTORY||path.join(root,'data','covers');fs.mkdirSync(dir,{recursive:true});const name=crypto.randomUUID()+'.'+match[1];fs.writeFileSync(path.join(dir,name),bytes,{flag:'wx'});return {url:'/media/covers/'+name};
}
function filename(root,url){return /^\/media\/covers\/[a-f0-9-]{36}\.(png|jpeg|webp)$/.test(url)?path.join(process.env.COVERS_DIRECTORY||path.join(root,'data','covers'),path.basename(url)):null}
module.exports={upload,filename};
