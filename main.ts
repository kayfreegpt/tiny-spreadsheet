import f from'node:fs'
const E=c=>({e:c}),e1=E('#VALUE!'),e2=E('#NUM!'),e3=E('#DIV/0!'),e4=E('#REF!'),e5=E('#N/A'),e6=E('#NAME?'),e7=E('#CIRC!'),X=v=>v&&v.e,F=x=>Number.isFinite(x)?x:e2,Z=(a,l,h)=>a.length<l||a.length>h,Y='TRUE',J='FALSE'
const TRE=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|.))/y
function K(s){const o=[];let a=0;for(;;){TRE.lastIndex=a;const m=TRE.exec(s);if(!m)break;a=TRE.lastIndex;o.push(m[1]!=null?['n',+m[1]]:m[2]!=null?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]!=null?['r',m[3].replaceAll('$','')]:m[4]!=null?['w',m[4].toUpperCase()]:['o',m[5]])}return o}
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const ro=n=>n[0]==='R'?n:n[0]==='r'?['R',n[1],n[2],n[1],n[2]]:0
const LV=['<>=<=','&','+-','*/','^']
function P(t){const s=K(t),rt=[];let i=0;const oo=()=>s[i]&&s[i][0]==='o'&&s[i][1],op=v=>oo()===v
const pr=()=>{const q=s[i++];if(!q)throw 0;if(q[0]==='n'||q[0]==='s')return['l',q[1]];if(q[0]==='r'){const p=q[1].split(':'),A=C(p[0]),B=C(p[1]||p[0]),n=p[1]?['R',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]:['r',A[0],A[1]];rt.push(ro(n));return n}if(q[0]==='w'){if(op('(')){i++;const a=[];while(!op(')')){a.push(ep(0));i+=op(',')}i++;return['f',q[1],a]}if(q[1]===Y||q[1]===J)return['l',q[1]===Y];return['N',q[1]]}if(q[0]==='o'){const e=ep(0);i++;return e}throw 0}
const un=()=>op('-')||op('+')?['u',s[i++][1],un()]:pr()
const ep=d=>{let a=d>5?un():ep(d+1);if(d===5)for(;op('%');a=['p',a])i++;for(;d<5&&LV[d].includes(oo());a=['b',s[i++][1],a,ep(d+1)]);return a}
return[ep(0),rt]}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>typeof v==='number'?v:v==null?0:X(v)?v:typeof v==='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):e1)(NR.exec(v))
const W=n=>String(+n.toPrecision(15))
const T=v=>typeof v==='string'?v:v==null?'':X(v)?v:typeof v==='boolean'?v?Y:J:W(v)
const B=v=>typeof v==='string'?(v=v.toUpperCase())===Y?true:v===J?false:e1:X(v)?v:v==null?false:!!v
const R=v=>v===+v?0:typeof v==='string'?1:2
const D=(a,b)=>a??[0,'',false][R(b)]
const O=(a,b)=>{a=D(a,b);b=D(b,a);const x=R(a),y=R(b);if(x-y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const DS=-2209161600000
const U=s=>s[0]=="'"?s.slice(1):s===Y?true:s===J?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
function M(cs){const at=new Map();for(const c of cs){c.f=c.content[0]==='=';if(c.f)[c.a,c.rt]=P(c.content.slice(1));c.v=c.f?null:U(c.content);at.set(c.r*32+c.c,c)}const fs=[...at.values()].filter(x=>x.f);for(const c of fs){c.dp=[];for(const q of c.rt)for(const g of fs)if(!(g.c<q[1]||g.c>q[3]||g.r<q[2]||g.r>q[4]))c.dp.push(g)}const rc=(w,t,s)=>{for(const x of w.dp)if(x===t||!s.has(x)&&s.add(x)&&rc(x,t,s))return 1;return 0};for(const c of fs)if(rc(c,c,new Set))c.ci=1
const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.ci)return e7;if(x.v==null){try{x.v=ev(x.a)??0}catch(e){x.v=e}}return x.v}
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o}
const ns=(a,f)=>{const o=[];for(const x of a){const q=ro(x);if(q){for(const v of co(q))if(v===+v||X(v))o.push(v)}else o.push(N(ev(x)))}for(const v of o)if(X(v))return v;return f(o)}
const lk=(v,l,t)=>{let f=-1,k=0;for(const x of l){if(x!=null&&!X(x)&&R(x)===R(v)){const o=O(x,v);if(!t&&!o)return k;if(t){if(t<0?o>=0:o<=0)f=k;else break}}k++}return f}
const wn=x=>{const v=N(ev(x));if(X(v))throw v;return Math.trunc(v)}
const G={__proto__:null}
G.SUM=a=>ns(a,x=>F(x.reduce((s,v)=>s+v,0)))
G.AVERAGE=a=>ns(a,x=>x.length?F(x.reduce((s,v)=>s+v,0)/x.length):e3)
G.MIN=a=>ns(a,x=>x.length?Math.min(...x):0)
G.MAX=a=>ns(a,x=>x.length?Math.max(...x):0)
G.COUNT=a=>{let n=0;for(const x of a){const q=ro(x);if(q){for(const v of co(q))if(v===+v)n++}else{let v;try{v=ev(x)}catch{}if(v===+v||typeof v==='boolean'||typeof v==='string'&&!X(N(v)))n++}}return n}
G.IF=a=>Z(a,2,3)?e1:(c=>X(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false)(B(ev(a[0])))
G.VLOOKUP=a=>{if(Z(a,3,4))return e1;const v=ev(a[0]);if(X(v))return v;if(v==null)return e5;const q=ro(a[1]);if(!q)return e1;const c=wn(a[2]);const p=a.length===4?B(ev(a[3])):true;if(X(p))return p;if(c<1)return e1;if(c>q[3]-q[1]+1)return e4;const k=lk(v,co(['R',q[1],q[2],q[1],q[4]]),p);return k<0?e5:cv(q[1]+c-1,q[2]+k)}
G.INDEX=a=>{if(Z(a,2,3))return e1;const q=ro(a[0]);if(!q)return e1;let r=wn(a[1]);let c=1;if(a.length===3)c=wn(a[2]);else if(q[2]===q[4]&&q[3]-q[1]){c=r;r=1}if(r<1||c<1)return e1;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return e4;return cv(q[1]+c-1,q[2]+r-1)}
G.MATCH=a=>{if(Z(a,2,3))return e1;const v=ev(a[0]);if(X(v))return v;if(v==null)return e5;const q=ro(a[1]);if(!q)return e1;let t=a.length===3?wn(a[2]):1;if(q[2]-q[4]&&q[1]-q[3])return e5;const k=lk(v,co(q),t);return k<0?e5:k+1}
G.CONCAT=a=>{let s='';for(const x of a)for(const v of ro(x)?co(ro(x)):[ev(x)]){if(X(v))return v;s+=T(v)}return s}
const sd=(a,l)=>Z(a,1,2)?e1:(t=>X(t)?t:(n=>n<0?e1:l?t.slice(0,n):n===0?'':t.slice(-n))(a.length===2?wn(a[1]):1))(T(ev(a[0])))
G.LEFT=a=>sd(a,1);G.RIGHT=a=>sd(a,0)
G.LEN=a=>Z(a,1,1)?e1:(t=>X(t)?t:t.length)(T(ev(a[0])))
const SC=n=>n<61||n>2958465?e2:n
G.DATE=a=>{if(Z(a,3,3))return e1;const[y,m,d]=a.map(wn);return y<1900||y>9999?e2:SC((Date.UTC(y,m-1,d)-DS)/864e5)}
const pt=(a,k)=>{if(Z(a,1,1))return e1;let n=wn(a[0]);if(X(n=SC(n)))return n;const d=new Date(DS+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
G.YEAR=a=>pt(a,0);G.MONTH=a=>pt(a,1);G.DAY=a=>pt(a,2)
const V={l:n=>n[1],r:n=>cv(n[1],n[2]),R:()=>e1,N:()=>e6,u:n=>{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return X(x)?x:-x||0},p:n=>{const x=N(ev(n[1]));return X(x)?x:x/100},f:n=>{const g=G[n[1]];return g?g(n[2]):e6},b:n=>{const o=n[1],a=ev(n[2]),b=ev(n[3]);if(o==='&'){const s=T(a);if(X(s))return s;const t=T(b);return X(t)?t:s+t}if(LV[0].includes(o)){if(X(a))return a;if(X(b))return b;const c=O(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;if(o==='^'){if(x===0&&y===0)return e2;if(x===0&&y<0)return e3;const p=Math.pow(x,y);return Number.isNaN(p)?e2:F(p)}if(o==='/')return y===0?e3:F(x/y);return F(o==='+'?x+y:o==='-'?x-y:x*y)}}
const ev=n=>V[n[0]](n)
return(c,r)=>cv(c,r)}
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env
for(const id of f.readdirSync(IN)){const cs=[];for(const l of f.readFileSync(IN+'/'+id+'/workbook.txt','utf8').split('\n')){const t=l.indexOf('\t');if(t<1)continue;const r=l.slice(0,t),q=C(r);cs.push({ref:r,c:q[0],r:q[1],content:l.slice(t+1)})}const v=M(cs),o=[];for(const c of cs)if(c.f){const x=v(c.c,c.r);o.push(c.ref+'\t'+(X(x)||(typeof x==='boolean'?(x?Y:J):typeof x==='string'?JSON.stringify(x):String(x)))+'\n')}f.mkdirSync(OU+'/'+id,{recursive:true});f.writeFileSync(OU+'/'+id+'/values.txt',o.join(''))}
