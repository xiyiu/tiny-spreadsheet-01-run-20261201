import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,D,R,N,A,U,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const E=v=>v?.e!==undefined;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const fi=x=>Number.isFinite(x)?x:U;
const H=-2209161600000;
function P(s){let t=[],m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=[6,t[i++][5],a,n()];return a};
const q=()=>{const z=t[i++];
if(z[1])return[0,+z[1]];
if(z[2])return[0,z[2].slice(1,-1).replaceAll('""','"')];
if(z[3]){const[p,w=p]=z[3].replaceAll('$','').split(':').map(at);return[1,[Math.min(p[0],w[0]),Math.min(p[1],w[1]),Math.max(p[0],w[0]),Math.max(p[1],w[1])],p===w]}
if(z[4]){const w=z[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(c());i++;return[2,w,a]}if(w==='TRUE'||w==='FALSE')return[0,w==='TRUE'];return[3,w]}
const e=c();i++;return e};
const u=()=>{let a=o('-')||o('+')?[4,t[i++][5],u()]:q();for(;o('%');i++)a=[5,a];return a};
const c=b(b(b(b(b(u,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return c()}
function W(s){
const M=new Map(),O2=[];
for(const l of s.split('\n')){if(!l)continue;const[rf,ct]=l.split('\t'),[c,r]=at(rf),x={c,r,rf};
if(ct[0]==='='){x.a=P(ct.slice(1));O2.push(x)}else x.v=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
M.set(r*32+c,x)}
// lazy cycles: re-entering a cell on stack K marks K[i..] cyclic (G)
const G=new Set(),K=[];
const get=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.v!==undefined)return x.v;const i=K.indexOf(x);if(i>=0){for(let j=i;j<K.length;j++)G.add(K[j]);return C}if(G.has(x))return C;K.push(x);try{x.v=ev(x.a)}catch(e){x.v=E(e)?e:V}if(x.v===null)x.v=0;K.pop();if(G.has(x))x.v=C;return x.v};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(E(v))throw v;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);if(m===null)throw V;return m[2]==='%'?+m[1]/100:+m[1]};
const tt=v=>{if(typeof v=='string')return v;if(typeof v=='number')return''+(+v.toPrecision(15)||0);if(v===null)return'';if(E(v))throw v;return v?'TRUE':'FALSE'};
const tb=v=>typeof v=='boolean'?v:E(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:V)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,t)=>v===null?(t===0?0:t===1?'':false):v;
const od=(a,b)=>{a=bl(a,rk(b));b=bl(b,rk(a));const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rc=x=>x[0]===1?x[1]:null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of al(q)){if(E(v))return v;if(typeof v=='number')o.push(v)}}else o.push(n(ev(x)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x===null||E(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return j}else if(t===1?o<=0:o>=0)f=j;else break}return f};
const ix=a=>Math.trunc(n(ev(a)));
const ar=(a,b,c)=>a.length<b||a.length>c;
const S=f=>a=>{const x=nm(a);return E(x)?x:f(x)},sm=x=>x.reduce((s,y)=>s+y,0);
const sd=(a,lf)=>{if(ar(a,1,2))return V;const t=tt(ev(a[0]));const m=a.length===2?ix(a[1]):1;if(m<0)return V;return lf?t.slice(0,m):m===0?'':t.slice(-m)};
const pt=(a,j)=>{if(ar(a,1,1))return V;let m=n(ev(a[0]));m=Math.floor(m);if(m<61||m>2958465)return U;const t=new Date(m*864e5+H);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][j]};
const F={
SUM:S(x=>fi(sm(x))),
AVERAGE:S(x=>x.length?fi(sm(x)/x.length):D),
MIN:S(x=>x.length?Math.min(...x):0),
MAX:S(x=>x.length?Math.max(...x):0),
COUNT:a=>{let m=0;for(const x of a){const q=rc(x);if(q){for(const v of al(q))if(typeof v=='number')m++;continue}try{const v=ev(x);if(typeof v=='number')m++;else if(typeof v!='object'&&v!==null&&!E(n(v)))m++}catch(e){}}return m},
IF:a=>{if(ar(a,2,3))return V;const c=tb(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(ar(a,3,4))return V;const v=ev(a[0]);if(E(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const cl=ix(a[2]);const ap=a.length===4?tb(ev(a[3])):true;if(E(ap))return ap;if(cl<1)return V;if(cl>q[2]-q[0]+1)return R;const j=lk(v,al([q[0],q[1],q[0],q[3]]),ap?1:0);return j<0?A:get(q[0]+cl-1,q[1]+j)},
INDEX:a=>{if(ar(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let rw=ix(a[1]);let cl=1;if(a.length===3){cl=ix(a[2])}else if(q[1]===q[3]&&q[2]>q[0]){cl=rw;rw=1}if(rw<1||cl<1)return V;if(rw>q[3]-q[1]+1||cl>q[2]-q[0]+1)return R;return get(q[0]+cl-1,q[1]+rw-1)},
MATCH:a=>{if(ar(a,2,3))return V;const v=ev(a[0]);if(E(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3)t=Math.sign(ix(a[2]));if(q[1]!==q[3]&&q[0]!==q[2])return A;const j=lk(v,al(q),t);return j<0?A:j+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)])s+=tt(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ar(a,1,1))return V;return tt(ev(a[0])).length},
DATE:a=>{if(ar(a,3,3))return V;const[y,m,d]=a.map(ix);if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)-H)/864e5;return s<61||s>2958465||s!==s?U:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(x){const k=x[0];
if(k===0)return x[1];
if(k===1)return x[2]?get(x[1][0],x[1][1]):V;
if(k===3)return N;
if(k===4){const v=ev(x[2]);if(x[1]==='+')return v;const y=n(v);return y===0?0:-y}
if(k===5)return n(ev(x[1]))/100;
if(k===2){const f=F[x[1]];return f===undefined?N:f(x[2])}
if(k===6){const o=x[1],a=ev(x[2]),b=ev(x[3]);
if(o==='&')return tt(a)+tt(b);
if(o[0]==='='||o[0]==='<'||o[0]==='>'){if(E(a))return a;if(E(b))return b;const d=od(a,b);return o==='='?d===0:o==='<>'?d!==0:(o[0]==='>'?d:-d)>=(o[1]==='='?0:1)}
const m=n(a),y=n(b);
if(o==='/')return y===0?D:fi(m/y);
if(o!=='^')return fi(o==='+'?m+y:o==='-'?m-y:m*y);
if(m===0&&y===0)return U;
if(m===0&&y<0)return D;
const p=Math.pow(m,y);return Number.isNaN(p)?U:fi(p)}
return V}
const fm=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0);
return O2.map(x=>x.rf+'\t'+fm(get(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
