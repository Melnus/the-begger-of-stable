let S=null;
const $=id=>document.getElementById(id);
const kn=w=>(S.v[w]||0)>=3;
const known=()=>Object.keys(S.v).filter(kn).length;
const lvl=()=>{const k=known();let l=0;for(let i=0;i<LV.length;i++)if(k>=LV[i])l=i;return l};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function fresh(){const o=ORIGINS[Math.floor(Math.random()*ORIGINS.length)],ct=RCITIES[Math.floor(Math.random()*RCITIES.length)];return{v:{},c:0,st:100,hu:80,t:Date.now(),log:[{p:"目が覚めたらローマ帝国の"+ct+"だった。シングラフォスは盗賊に奪われ、馬屋の藁の中に隠れている。ラテン語が分からない。"}],tc:0,age:20,gen:1,bf:{},doom:0,study:0,ph:0,L:{e:0,f:0,s:0,a:0},year:1,origin:o,culture:ORIGIN_CULT[o]||"roman",house:pickHouse(ORIGIN_CULT[o]||"roman"),city:ct,pname:genName(o,"m"),sex:"m",traits:["まぬけ","社交的","努力家"],cand:null,caff:0,goods:{},goodsCost:0,away:null,trip:null,people:[],sel:0,raised:[],rsel:null,pat:null,home:null,spouse:null,dep:null,cand:null,job:"物乞い",ui:"en",children:[],lineage:[],settled:null,lang:'lat',langs:{}}}
function save(){S.t=Date.now();try{localStorage.setItem("stable-beggar3",JSON.stringify(S))}catch(e){}}
function load(){try{const r=localStorage.getItem("stable-beggar3");if(r)return JSON.parse(r)}catch(e){}return null}
function say(o){S.log.unshift(o);if(S.log.length>30)S.log.pop()}
function hear(silent){
 const i=Math.floor(Math.random()*Math.min(LINES.length,4+known(),S.p==='sis'?6:99));
 LINES[i].forEach(t=>{S.v[t[0]]=(S.v[t[0]]||0)+1});
 if(!silent)say({li:i});
}
function lineHtml(li){
 const L=LINES[li];let all=true;const en=S&&S.ui==="en";
 const gl=w=>(en&&typeof GLOSS_EN!=="undefined"&&GLOSS_EN[w[0]])?GLOSS_EN[w[0]]:w[1];
 const h=L.map(t=>{if(kn(t[0]))return '<span class="kn">'+t[0]+"<small>("+gl(t)+")</small></span>";all=false;return '<span class="fx">'+t[0]+"</span>"}).join(" ");
 return "<p>"+h+"<br>"+(all?(en?L.map(gl).join(" "):JP[li]):t("意味が分からない部分がある。"))+"</p>";
}

function payCopper(n){let g=0;while(S.c<n&&g++<60){if((S.sv||0)>=1){S.sv--;S.c+=20}else if((S.gd||0)>=1){S.gd--;S.sv=(S.sv||0)+10}else break}if(S.c>=n){S.c-=n;return true}return false}

function maxSt(){return 100+(S.fit||0)}

function spouseWord(){return S.sex==="f"?"夫":"妻"}
