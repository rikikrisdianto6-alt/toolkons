"use strict";
const $=s=>document.querySelector(s);
if($("#tool-search")){
 const tiles=[...document.querySelectorAll(".tile[data-cat]")],filters=[...document.querySelectorAll(".filter")];
 let cat="All";
 function update(){const q=$("#tool-search").value.trim().toLowerCase();let count=0;for(const t of tiles){const show=(cat==="All"||t.dataset.cat===cat)&&t.textContent.toLowerCase().includes(q);t.hidden=!show;t.style.display=show?"flex":"none";count+=show}$("#count").textContent=count+(count===1?" tool":" tools");$("#empty").hidden=!!count}
 $("#tool-search").addEventListener("input",update);filters.forEach(f=>f.addEventListener("click",()=>{cat=f.dataset.filter;filters.forEach(x=>{x.classList.toggle("active",x===f);x.setAttribute("aria-pressed",x===f)});update()}));update();
}
const id=document.body.dataset.tool;
const val=k=>$("#"+k).value, num=k=>{const s=val(k);if(s.trim()===""||!Number.isFinite(+s))throw Error("Enter a valid number.");return +s};
function requireRange(n,min,max){if(n<min||n>max)throw Error("Enter a value between "+min+" and "+max+".");return n}
const format=n=>Number.isFinite(n)?new Intl.NumberFormat("en-US",{maximumFractionDigits:8}).format(n):(()=>{throw Error("Result is outside the supported range.")})();
const utcDate=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw Error("Choose a valid date.");const d=new Date(s+"T00:00:00Z");if(!Number.isFinite(+d))throw Error("Choose a valid date.");return d};
function randomInt(max){const a=new Uint32Array(1),limit=Math.floor(4294967296/max)*max;do{crypto.getRandomValues(a)}while(a[0]>=limit);return a[0]%max}
let objectURL, resultText="";
const imageIds=["image-compressor","image-resizer","image-converter"];
async function execute(){
 const out=$("#result");out.classList.remove("error");out.textContent="Working…";resultText="";$("#copy").hidden=true;$("#download").hidden=true;if(objectURL){URL.revokeObjectURL(objectURL);objectURL=undefined}
 try{
 let r;
 switch(id){
 case "word-counter":{let t=val("text"),w=t.trim()?t.trim().split(/\s+/u).length:0;r="Words: "+w+"\nCharacters: "+[...t].length+"\nCharacters (without whitespace): "+[...t.replace(/\s/g,"")].length+"\nLines: "+(t?t.split(/\r?\n/).length:0)+"\nEstimated reading time: "+Math.ceil(w/200)+" min";break}
 case "case-converter":{let t=val("text");r=val("mode")==="upper"?t.toUpperCase():val("mode")==="lower"?t.toLowerCase():t.toLowerCase().replace(/(^|\s)(\p{L})/gu,(_,a,b)=>a+b.toUpperCase());break}
 case "text-cleaner":r=val("text").split(/\r?\n/).map(x=>x.trim().replace(/[ \t]+/g," ")).filter(x=>x.length).join("\n");break;
 case "line-sorter":{let a=val("text").split(/\r?\n/).filter(x=>x.trim());if($("#unique").checked)a=[...new Set(a)];r=a.sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})*(val("mode")==="desc"?-1:1)).join("\n");break}
 case "percentage-calculator":{let a=num("a"),b=num("b");if(val("mode")==="of")r=format(a*b/100);else{if(!b)throw Error("The reference value cannot be zero.");r=format((val("mode")==="change"?(a-b):a)/b*100)+"%"}break}
 case "discount-calculator":{let p=requireRange(num("price"),0,1e15),d=requireRange(num("percent"),0,100);r="Final price: "+format(p*(1-d/100))+"\nSavings: "+format(p*d/100);break}
 case "age-calculator":{let b=utcDate(val("birth")),a=utcDate(val("asof"));if(a<b)throw Error("The reference date must be on or after the birth date.");let y=a.getUTCFullYear()-b.getUTCFullYear();if(a.getUTCMonth()<b.getUTCMonth()||(a.getUTCMonth()===b.getUTCMonth()&&a.getUTCDate()<b.getUTCDate()))y--;r=y+" completed years\n"+format((a-b)/86400000)+" days elapsed";break}
 case "date-difference":{let a=utcDate(val("start")),b=utcDate(val("end")),n=(b-a)/86400000;r=format(n)+" days\n"+format(n/7)+" weeks";break}
 case "length-converter":{let m={mm:.001,cm:.01,m:1,km:1000,in:.0254,ft:.3048,yd:.9144,mi:1609.344};r=format(num("amount")*m[val("from")]/m[val("to")])+" "+val("to");break}
 case "temperature-converter":{let n=num("amount"),f=val("from"),t=val("to"),c=f==="F"?(n-32)*5/9:f==="K"?n-273.15:n;if(c< -273.150001)throw Error("Temperature cannot be below absolute zero.");r=format(t==="F"?c*9/5+32:t==="K"?c+273.15:c)+" "+t;break}
 case "weight-converter":{let m={mg:.000001,g:.001,kg:1,oz:.028349523125,lb:.45359237};r=format(num("amount")*m[val("from")]/m[val("to")])+" "+val("to");break}
 case "data-converter":{let m={B:1,kB:1e3,MB:1e6,GB:1e9,TB:1e12,KiB:1024,MiB:1048576,GiB:1073741824};r=format(num("amount")*m[val("from")]/m[val("to")])+" "+val("to");break}
 case "json-formatter":r=JSON.stringify(JSON.parse(val("text")),null,val("mode")==="min"?0:2);break;
 case "base64-converter":{let t=val("text");if(val("mode")==="encode"){let b=new TextEncoder().encode(t);r=btoa(Array.from(b,x=>String.fromCharCode(x)).join(""))}else{r=new TextDecoder("utf-8",{fatal:true}).decode(Uint8Array.from(atob(t),c=>c.charCodeAt(0)))}break}
 case "url-encoder":r=val("mode")==="encode"?encodeURIComponent(val("text")):decodeURIComponent(val("text"));break;
 case "password-generator":{let n=requireRange(num("length"),8,128);if(!Number.isInteger(n))throw Error("Length must be a whole number.");let sets=[["lower","abcdefghijklmnopqrstuvwxyz"],["upper","ABCDEFGHIJKLMNOPQRSTUVWXYZ"],["digits","0123456789"],["symbols","!@#$%^&*_-+=?"]].filter(([k])=>$("#"+k).checked).map(x=>x[1]);if(!sets.length)throw Error("Select at least one character set.");let pool=sets.join(""),a=sets.map(s=>s[randomInt(s.length)]);while(a.length<n)a.push(pool[randomInt(pool.length)]);for(let i=a.length-1;i>0;i--){let j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}r=a.join("");break}
 case "color-converter":{let h=val("hex").trim().replace(/^#/,"");if(/^[0-9a-f]{3}$/i.test(h))h=[...h].map(c=>c+c).join("");if(!/^[0-9a-f]{6}$/i.test(h))throw Error("Enter a valid 3- or 6-digit hex color.");let [a,b,c]=h.match(/../g).map(x=>parseInt(x,16));r="#"+h.toUpperCase()+"\nrgb("+a+", "+b+", "+c+")";out.style.borderLeft="12px solid #"+h;break}
 default:if(imageIds.includes(id)){let f=$("#file").files[0];if(!f||!["image/png","image/jpeg","image/webp"].includes(f.type))throw Error("Choose a PNG, JPEG or WebP image.");if(f.size>30*1024*1024)throw Error("Choose an image under 30 MB.");let im=await createImageBitmap(f);try{let w=im.width,h=im.height;if(id==="image-resizer"){w=requireRange(num("width"),1,4096);h=$("#keep").checked?Math.max(1,Math.round(im.height*w/im.width)):requireRange(num("height"),1,4096);if(h>4096)throw Error("The calculated height exceeds 4096 pixels.");if(!Number.isInteger(w)||!Number.isInteger(h))throw Error("Dimensions must be whole numbers.")}if(w*h>20000000)throw Error("Image exceeds 20 megapixels. Try the resizer.");let canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;let ctx=canvas.getContext("2d");let mime=val("format");if(mime==="image/jpeg"){ctx.fillStyle="#fff";ctx.fillRect(0,0,w,h)}ctx.drawImage(im,0,0,w,h);let q=id==="image-compressor"?requireRange(num("quality"),1,100)/100:.9;let blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error("Image conversion failed.")),mime,q));if(blob.type!==mime)throw Error("This browser does not support the selected output format.");objectURL=URL.createObjectURL(blob);r=w+" × "+h+" px\nOriginal: "+format(f.size/1024)+" KiB\nOutput: "+format(blob.size/1024)+" KiB"+(blob.size>=f.size?"\nOutput is not smaller than the original.":"");out.textContent=r;let preview=document.createElement("img");preview.src=objectURL;preview.alt="Processed image preview";out.append(preview);let dl=$("#download");dl.href=objectURL;dl.download="toolkons-"+id+"."+(mime==="image/jpeg"?"jpg":mime.split("/")[1]);dl.hidden=false;return}finally{im.close()}}else throw Error("Unknown tool.");
 }
 resultText=String(r);out.textContent=resultText||"(Empty result)";$("#copy").hidden=!resultText;
 }catch(e){out.classList.add("error");out.textContent=e.message}
}
if(id){$("#form").addEventListener("submit",e=>{e.preventDefault();execute()});$("#copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(resultText);$("#copy").textContent="Copied";setTimeout(()=>$("#copy").textContent="Copy result",1500)}catch{$("#result").textContent=resultText+"\nCopy manually from this result."}});$("#reset").addEventListener("click",()=>{$("#form").reset();$("#result").textContent="Your result will appear here.";$("#result").classList.remove("error");$("#copy").hidden=true;$("#download").hidden=true;resultText="";if(objectURL){URL.revokeObjectURL(objectURL);objectURL=undefined}});const today=new Date();const date=today.getFullYear()+"-"+String(today.getMonth()+1).padStart(2,"0")+"-"+String(today.getDate()).padStart(2,"0");if($("#asof"))$("#asof").value=$("#asof").defaultValue=date}
