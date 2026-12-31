const fs=require('fs'),vm=require('vm'),assert=require('assert'),{webcrypto}=require('crypto');
const source=fs.readFileSync('dist/app.js','utf8');
const cases={
'word-counter':[{text:'A useful tool'},'Words: 3'],
'case-converter':[{text:'hello',mode:'upper'},'HELLO'],
'text-cleaner':[{text:' a  b\n\n c '},'a b\nc'],
'line-sorter':[{text:'item 10\nitem 2',mode:'asc'},'item 2\nitem 10'],
'percentage-calculator':[{mode:'of',a:'15',b:'200'},'30'],
'discount-calculator':[{price:'100',percent:'20'},'Final price: 80'],
'age-calculator':[{birth:'2000-06-15',asof:'2026-06-14'},'25 completed years'],
'date-difference':[{start:'2026-01-01',end:'2026-01-08'},'7 days'],
'length-converter':[{amount:'1',from:'m',to:'cm'},'100 cm'],
'temperature-converter':[{amount:'0',from:'C',to:'F'},'32 F'],
'weight-converter':[{amount:'1',from:'kg',to:'g'},'1,000 g'],
'data-converter':[{amount:'1',from:'GiB',to:'MiB'},'1,024 MiB'],
'json-formatter':[{text:'{"a":1}',mode:'pretty'},'"a": 1'],
'base64-converter':[{text:'Hello',mode:'encode'},'SGVsbG8='],
'url-encoder':[{text:'A & B',mode:'encode'},'A%20%26%20B'],
'password-generator':[{length:'20',lower:true,upper:true,digits:true,symbols:true},/^.{20}$/],
'color-converter':[{hex:'#FFF'},'rgb(255, 255, 255)'],
'text-to-pdf':[{text:'Test PDF\nHello (world).',size:'12'},'PDF ready'],
'remove-duplicate-lines':[{text:'a\nb\na'},'a\nb'],
'find-replace':[{text:'Draft draft',find:'draft',replacement:'final',ignorecase:true},'final final'],
'reverse-text':[{text:'abc',mode:'chars'},'cba'],
'slug-generator':[{text:'A Guide to JPG & PNG!'},'a-guide-to-jpg-png'],
'average-calculator':[{text:'2, 4, 9'},'Mean: 5'],
'fraction-simplifier':[{a:'24',b:'36'},'2/3'],
'tip-calculator':[{price:'80',percent:'15',people:'2'},'Each: 46'],
'rounding-calculator':[{amount:'12.34567',places:'2'},'12.35'],
'area-converter':[{amount:'1',from:'ha',to:'m²'},'10,000 m²'],
'volume-converter':[{amount:'1',from:'US gal',to:'L'},'3.78541178 L'],
'speed-converter':[{amount:'60',from:'mph',to:'km/h'},'96.56064 km/h'],
'time-converter':[{amount:'90',from:'min',to:'h'},'1.5 h'],
'html-escape':[{text:'<hello>',mode:'encode'},'&lt;hello&gt;'],
'number-base-converter':[{value:'255',from:'10',to:'16'},'FF'],
'csv-to-json':[{text:'name,age\n"Ada, A",32'},'"name": "Ada, A"'],
'uuid-generator':[{amount:'1'},/^[0-9a-f-]{36}$/],
'random-number':[{min:'6',max:'6',amount:'2'},'6\n6'],
'list-shuffler':[{text:'x'},'x'],
'rgb-to-hex':[{red:'255',green:'128',blue:'0'},'#FF8000'],
'contrast-checker':[{foreground:'#000',background:'#fff'},'21.00:1'],
'sha256-generator':[{text:'hello'},'2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824'],
'reading-time':[{text:'one two',reading:'2',speaking:'1'},'Reading: 1 min'],
'work-hours':[{start:'09:00',end:'17:30',break:'30'},'8 hours'],
'date-adder':[{start:'2026-12-31',days:'1'},'2027-01-01'],
};
const jpeg=Buffer.from([255,216,255,217]); // mocked canvas output: validates image processing branches, not pixels or JPEG encoding.
for(const id of ['image-compressor','image-resizer','image-converter','image-rotator','image-flipper','grayscale-image','image-cropper','image-to-pdf']){
 cases[id]=[{file:{files:[{type:'image/jpeg',size:1000}]},format:'image/jpeg',quality:'75',width:'5',height:'5',angle:'90',mode:'horizontal',x:'0',y:'0',keep:true},id==='image-to-pdf'?'PDF ready':/px/];
}
(async()=>{let total=0;for(const [id,[data,expect]] of Object.entries(cases)){let elements={},blobs=[],ctx={fillRect(){},drawImage(){},translate(){},rotate(){},scale(){},getImageData(){return {data:new Uint8ClampedArray(16)}},putImageData(){}},doc={body:{dataset:{tool:id}},querySelector(s){if(['#tool-search','#article-search','#asof'].includes(s)&&!(s.slice(1) in data))return null;let k=s.slice(1);if(!elements[k]){let v=data[k];elements[k]={value:typeof v==='boolean'?'':String(v??''),checked:v===true,files:v?.files??[],style:{},classList:{remove(){},add(){this.error=true}},textContent:'',addEventListener(){},append(){}}}return elements[k]},createElement(tag){if(tag==='canvas')return {getContext:()=>ctx,toBlob(cb,mime){cb(new Blob([jpeg],{type:mime}))}};return {}}};
let sandbox={document:doc,crypto:webcrypto,TextEncoder,TextDecoder,Blob,URL:{createObjectURL(b){blobs.push(b);return 'blob:test'},revokeObjectURL(){}},createImageBitmap:async()=>({width:10,height:10,close(){}}),btoa,atob,Intl,Date,console,RegExp,Math,Number,Uint8Array,Uint32Array,Set,Map,BigInt,Promise};vm.createContext(sandbox);vm.runInContext(source,sandbox);if(data.asof)elements.asof.value=data.asof;await vm.runInContext('execute()',sandbox);let result=elements.result.textContent;assert(!elements.result.classList.error,id+': '+result);assert(typeof expect==='string'?result.includes(expect):expect.test(result),id+': '+result);if(id==='text-to-pdf')fs.writeFileSync('/tmp/toolkons-test.pdf',Buffer.from(await blobs[0].arrayBuffer()));total++}console.log('PASS '+total+' smoke tests (42 text/calculation/PDF-text branches + 8 mock canvas branches).')})().catch(e=>{console.error(e);process.exit(1)});
