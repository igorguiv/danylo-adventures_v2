const noop=()=>{};const ctx=new Proxy({},{get:(t,k)=>k=='createRadialGradient'||k=='createLinearGradient'?()=>({addColorStop:noop}):k=='drawImage'?noop:(t[k]===undefined?noop:t[k]),set:(t,k,v)=>{t[k]=v;return true}});
const els={};const mk=()=>({getContext:()=>ctx,addEventListener:noop,style:{},dataset:{},innerHTML:'',textContent:'',hidden:true,className:'',value:'',getBoundingClientRect:()=>({left:0,top:0,width:180,height:270}),toDataURL:()=>'x',width:0,height:0,offsetWidth:0,disabled:false});
let clickH;global.document={querySelector:s=>els[s]||(els[s]=mk()),addEventListener:(t,f)=>{if(t=='click')clickH=f},createElement:()=>mk()};
global.window={};global.localStorage={getItem:()=>null,setItem:noop,removeItem:noop};global.requestAnimationFrame=noop;global.btoa=s=>s;global.confirm=()=>true;global.setTimeout=(f,t)=>{};
const fs=require('fs');let src=fs.readFileSync(require('path').join(__dirname,'../www/game.js'),'utf8')+`
let errs=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m);errs++}};
const click=ds=>clickH({target:{closest:()=>({dataset:ds})}});
const HS=(l,id)=>LOC[l].hs.find(h=>h.id==id);
const take=(l,id)=>{S.loc=l;act(HS(l,id))};
const pick=(n,lab)=>{const c=n.c.find(c=>c[0].includes(lab));ok(c,'choice '+lab);return c[1]()};
const craft=o=>{const r=R.find(x=>x[0]==o)[1];ok(Object.entries(r).every(([k,n])=>(S.inv[k]||0)>=n),'craft '+o);click({cr:o})};
start(newS());
// all scenes render
for(const k in LOC){S.loc=k;S.seen[k]=1;S.f={lit:1,libLit:1,power:1,stairs:1,v3:1};for(let i=0;i<3;i++)scene(.03);LOC[k].hs.forEach(h=>{if(h.d&&D[h.d]){let n=D[h.d]();(n.c||[]).forEach(c=>{try{let r=c[1]&&c[1]();if(r&&r.c)(r.c||[]).forEach(cc=>cc[1]&&cc[1].length==0&&0)}catch(e){console.log('topicERR',k,c[0],e.message);errs++}})}})}
menuScene(.03);
// bot playthrough
start(newS());ok(task()[1].includes('Розділ 1'),'t1');
['dust','branch','prints'].forEach(i=>take('plaza',i));
['s1','s2','w1','p1'].forEach(i=>take('farm',i));D.chicken();let f=D.farmer();f=pick(f,'шахту');f=f.c[0][1]();f=pick(f,'Допомогти');
craft('stairs');S.loc='plaza';HS('plaza','e3').use.stairs();ok(S.f.stairs,'stairs');
take('ledge','w1');take('ledge','mill');['c1','c2','c3','r1','r2'].forEach(i=>take('mine',i));
S.loc='mine';click({lv:'r'});click({lv:'g'});click({lv:'b'});ok(S.f.keyDone&&has('key'),'levers');
craft('campfire');S.loc='alley';HS('alley','dark').use.campfire();ok(S.f.lit,'fire');take('alley','hid');take('alley','st');
['bolt','w1','st','tr'].forEach(i=>take('forest',i));S.loc='ledge';HS('ledge','golem').use.bolt();ok(S.f.gdone&&has('gear'),'golem');
craft('torch');S.loc='mine';HS('mine','crack').use.torch();ok(S.clues.includes('d4'),'d4');craft('device');craft('torch');
ok(task()[1].includes('Відчини вежу'),'task tower '+task()[1]);
S.loc='tower';HS('tower','door').use.key();ok(S.f.tin,'tin');
['h1','h2','h3','h4','h5'].forEach(i=>take('work',i));ok(has('parts'),'parts');
HS('work','gen').use.parts();HS('work','gen').use.device();ok(S.f.power,'power');
take('work','safe');DL.v=[7,4,1,3];click({do:1});ok(S.f.pearl,'safe');
HS('work','vd').use.pearl();ok(S.f.vop,'vop');
S.loc='cata';take('cata','cr');SQ=['r','g','b','y','r'];SI=0;sqLock=false;SQ.forEach(c=>click({sq:c}));ok(S.f.r2,'simon');
S.loc='library';HS('library','dark').use.torch();ok(S.f.libLit,'libLit');['b1','b2','b3','b4','b5','b6','b7','b8'].forEach(i=>take('library',i));ok(S.inv.rune==2,'rune lib '+S.inv.rune);
S.loc='observ';take('observ','tel');DL.v=[3,2,1,0];click({do:1});ok(S.f.r3&&S.inv.rune==3&&S.f.v3,'observ');
for(const k in D){const n=D[k]();}
S.loc='cata';ok(task()[1].includes('Розділ 4'),'task4 '+task()[1]);S.seen.vault=1;
let n=D.final();n=pick(n,'я?!');n=pick(n,'кросівки');n=pick(n,'готовий');n=pick(n,'Взяти');
ok(S.f.done,'ending');ok(task()[3]=='vault','final task');
hint();console.log('stats: clues',S.clues.length,'inv',JSON.stringify(S.inv));
console.log(errs?'ERRORS '+errs:'ALL OK');`;
eval(src);
