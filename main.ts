import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const M=Math,X={};for(const c of'#DIV/0!,#VALUE!,#REF!,#NAME?,#N/A,#NUM!,#CIRC!'.split(','))X[c]={e:c};
const V=X['#VALUE!'],DV=X['#DIV/0!'],NA=X['#N/A'],NM=X['#NUM!'],NE=X['#NAME?'],RF=X['#REF!'];
const e=v=>v!==null&&typeof v==='object'&&typeof v.e==='string';
const F=x=>isFinite(x)?x:NM;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function N(v){if(v===null)return 0;if(e(v)||typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);return m?(m[2]?+m[1]/100:+m[1]):V}
function T(v){if(e(v)||typeof v==='string')return v;if(v===null)return'';if(typeof v==='boolean')return v?'TRUE':'FALSE';return v===0?'0':String(Number(v.toPrecision(15)))}
function B(v){if(e(v)||typeof v==='boolean')return v;if(v===null)return false;if(typeof v==='number')return v!==0;v=v.toUpperCase();return v==='TRUE'?true:v==='FALSE'?false:V}
function od(a,b){if(a===null||b===null){if(a===null&&b===null)return 0;const w=x=>typeof x==='number'?0:typeof x==='string'?'':false;if(a===null)a=w(b);else b=w(a)}const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}const p=Number(a),q=Number(b);return p<q?-1:p>q?1:0}
const W=v=>e(v)?v:M.trunc(v);
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
function parse(src){
const ts=[],S=[],Q=[];let at=0;
for(;;){TR.lastIndex=at;const m=TR.exec(src);if(!m)break;at=TR.lastIndex;const g=m[1]?0:m[2]?1:m[3]?2:m[4]?3:4;ts.push({t:g,v:g===0?+m[1]:g===1?m[2].slice(1,-1).replaceAll('""','"'):g===2?m[3].replaceAll('$',''):g===3?m[4].toUpperCase():m[5]})}
let i=0;
const op=v=>ts[i]&&ts[i].t===4&&ts[i].v===v;
function bp(l){if(l===5){const u=()=>op('-')||op('+')?{k:'u',o:ts[i++].v,a:u()}:prim();let a=u();while(op('%')){i++;a={k:'p',a}}return a}let a=bp(l+1);while(ts[i]&&ts[i].t===4&&LV[l].includes(ts[i].v)){const o=ts[i++].v;a={k:'b',o,a,b:bp(l+1)}}return a}
function prim(){const t=ts[i++];if(t.t<2)return{k:'v',v:t.v};if(t.t===2){const s=t.v.split(':'),A={c:s[0].charCodeAt(0)-64,r:+s[0].slice(1)};if(s[1]===undefined){const R={k:'r',...A};S.push(R);return R}const B={c:s[1].charCodeAt(0)-64,r:+s[1].slice(1)},G={k:'g',c1:M.min(A.c,B.c),r1:M.min(A.r,B.r),c2:M.max(A.c,B.c),r2:M.max(A.r,B.r)};Q.push(G);return G}if(t.t===3){if(op('(')){i++;const a=[];if(!op(')'))for(;;){a.push(bp(0));if(!op(','))break;i++}i++;return{k:'f',n:t.v,a}}return{k:'n',v:t.v}}const x=bp(0);i++;return x}
const a=bp(0);return[a,S,Q]}function run(text){
const at=new Map();for(const line of text.split('\n')){if(!line)continue;const tb=line.indexOf('\t'),r0=line.slice(0,tb),ct=line.slice(tb+1),c={ref:r0,c:r0.charCodeAt(0)-64,r:+r0.slice(1),f:ct[0]==='='};if(c.f)[c.a,c.s,c.q]=parse(ct.slice(1));else c.k=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;at.set(c.r*32+c.c,c)}
const forms=[...at.values()].filter(x=>x.f);
for(const f of forms){const out=new Set();for(const x of f.s){const g=at.get(x.r*32+x.c);if(g&&g.f)out.add(g)}for(const g of forms)for(const b of f.q)if(g.c>=b.c1&&g.c<=b.c2&&g.r>=b.r1&&g.r<=b.r2)out.add(g);f.d=[...out]}
for(const f of forms){const seen=new Set(),stack=[...f.d];while(stack.length){const x=stack.pop();if(x===f){f.x=1;break}if(seen.has(x))continue;seen.add(x);for(const y of x.d)stack.push(y)}}
function cv(c,r){const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.k;if(x.x)return X['#CIRC!'];if(x.v===undefined)x.v=ev(x.a)??0;return x.v}
const R=n=>n.k==='g'?n:n.k==='r'?{c1:n.c,r1:n.r,c2:n.c,r2:n.r}:null;
function C(q){const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o}
function ns(A){const o=[];for(const a of A){const q=R(a);if(q){for(const v of C(q)){if(e(v))throw v;if(typeof v==='number')o.push(v)}}else{const v=N(ev(a));if(e(v))throw v;o.push(v)}}return o}
function lk(v,list,t){let f=-1;for(let k=0;k<list.length;k++){const x=list[k];if(x===null||e(x)||typeof x!==typeof v)continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f}
const FN=Object.create(null);const G=(A,a,b)=>A.length<a||A.length>b;
const cv2=(A,i,f)=>{const v=f(ev(A[i]));if(e(v))throw v;return v};
const WA=(A,i)=>cv2(A,i,v=>W(N(v))),NV=(A,i)=>cv2(A,i,N),BA=(A,i)=>cv2(A,i,B);
const hd=A=>{const v=cv2(A,0,v=>v);if(v===null)throw NA;const q=R(A[1]);if(!q)throw V;return[v,q]};
const sm=A=>{const x=ns(A);let s=0;for(const v of x)s+=v;return[x,s]};
const mm=(A,g)=>{const x=ns(A);let m=x.length?x[0]:0;for(const v of x)if(g?v>m:v<m)m=v;return m};
const side=(A,l)=>{if(G(A,1,2))return V;const t=T(ev(A[0]));if(e(t))return t;const n=A.length===2?WA(A,1):1;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(A,k)=>{if(G(A,1,1))return V;const n=M.floor(NV(A,0));if(n<61||n>2958465)return NM;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
Object.assign(FN,{
SUM:A=>F(sm(A)[1]),
AVERAGE:A=>{const[x,s]=sm(A);return x.length?F(s/x.length):DV},
MIN:A=>mm(A,0),MAX:A=>mm(A,1),
COUNT:A=>{let n=0;for(const a of A){const q=R(a);if(q){for(const v of C(q))n+=typeof v==='number';continue}const v=ev(a),tv=typeof v;if(tv==='number'||tv==='boolean'||(tv==='string'&&!e(N(v))))n++}return n},
IF:A=>{if(G(A,2,3))return V;const c=BA(A,0);return c?ev(A[1]):A.length===3?ev(A[2]):false},
VLOOKUP:A=>{if(G(A,3,4))return V;const[v,q]=hd(A),col=WA(A,2),ap=A.length===4?BA(A,3):true;if(col<1)return V;if(col>q.c2-q.c1+1)return RF;const k=lk(v,C({...q,c2:q.c1}),ap?1:0);return k<0?NA:cv(q.c1+col-1,q.r1+k)},
INDEX:A=>{if(G(A,2,3))return V;const q=R(A[0]);if(!q)return V;let row=WA(A,1),col=1;if(A.length===3)col=WA(A,2);else if(q.r1===q.r2&&q.c2>q.c1){col=row;row=1}if(row<1||col<1)return V;if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return RF;return cv(q.c1+col-1,q.r1+row-1)},
MATCH:A=>{if(G(A,2,3))return V;const[v,q]=hd(A);let t=1;if(A.length===3)t=M.sign(WA(A,2));if(q.r1!==q.r2&&q.c1!==q.c2)return NA;const k=lk(v,C(q),t);return k<0?NA:k+1},
CONCAT:A=>{let s='';for(const a of A){const q=R(a);for(const v of q?C(q):[ev(a)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:A=>side(A,1),RIGHT:A=>side(A,0),
LEN:A=>{if(G(A,1,1))return V;const t=T(ev(A[0]));return e(t)?t:t.length},
DATE:A=>{if(G(A,3,3))return V;const p=[WA(A,0),WA(A,1),WA(A,2)];if(p[0]<1900||p[0]>9999)return NM;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?NM:s},
YEAR:A=>pt(A,0),MONTH:A=>pt(A,1),DAY:A=>pt(A,2)});
function ev(n){switch(n.k){case'v':return n.v;case'r':return cv(n.c,n.r);case'g':return V;case'n':return n.v==='TRUE'?true:n.v==='FALSE'?false:NE;case'u':{const v=ev(n.a);if(n.o==='+')return v;const x=N(v);return e(x)?x:x===0?0:-x}case'p':{const x=N(ev(n.a));return e(x)?x:x/100}case'f':{const f=FN[n.n];if(!f)return NE;try{return f(n.a)}catch(x){if(e(x))return x;throw x}}case'b':return bo(n)}}
function bo(n){const a=ev(n.a),b=ev(n.b),o=n.o;if(o==='&'){const s=T(a),t=T(b);return e(s)?s:e(t)?t:s+t}if('+-*/^'.includes(o)){const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;return o==='+'?F(x+y):o==='-'?F(x-y):o==='*'?F(x*y):o==='/'?(y===0?DV:F(x/y)):x===0?(y===0?NM:y<0?DV:0):(p=>isNaN(p)?NM:F(p))(M.pow(x,y))}if(e(a))return a;if(e(b))return b;const d=od(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
return forms.map(x=>{const v=cv(x.c,x.r);return x.ref+'\t'+(e(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':String(v))+'\n'}).join('')}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
for(const id of rd(I).sort()){mk(OU+'/'+id,{recursive:!0});wf(OU+'/'+id+'/values.txt',run(rf(I+'/'+id+'/workbook.txt','utf8')))}
