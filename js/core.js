const VERSION="0.3.0";
let S=null;
const $=id=>document.getElementById(id);
const kn=w=>(S.v[w]||0)>=3;
const known=()=>Object.keys(S.v).filter(kn).length;
const lvl=()=>{const k=known();let l=0;for(let i=0;i<LV.length;i++)if(k>=LV[i])l=i;return l};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function fresh(){const o=ORIGINS[Math.floor(Math.random()*ORIGINS.length)],ct=RCITIES[Math.floor(Math.random()*RCITIES.length)];return{v:{},money:0,st:100,hu:80,t:Date.now(),log:[{p:"目が覚めたらローマ帝国の"+ct+"だった。シングラフォスは盗賊に奪われ、馬屋の藁の中に隠れている。ラテン語が分からない。"}],tc:0,age:20,gen:1,bf:{},doom:0,study:0,ph:0,L:{e:0,f:0,s:0,a:0},year:1,origin:o,culture:ORIGIN_CULT[o]||"roman",house:pickHouse(ORIGIN_CULT[o]||"roman"),city:ct,pname:genName(o,"m"),sex:"m",traits:["まぬけ","社交的","努力家"],cand:null,caff:0,tech:[],rp:0,goods:{},goodsCost:0,away:null,trip:null,people:[],sel:0,raised:[],rsel:null,pat:null,home:null,spouse:null,dep:null,cand:null,job:"物乞い",ui:"en",children:[],lineage:[],settled:null,lang:'lat',langs:{}}}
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
 const gl=w=>(en&&glossOf(w[0]))?glossOf(w[0]):w[1];
 const h=L.map(t=>{if(kn(t[0]))return '<span class="kn">'+t[0]+"<small>("+gl(t)+")</small></span>";all=false;return '<span class="fx">'+t[0]+"</span>"}).join(" ");
 return "<p>"+h+"<br>"+(all?(en?L.map(gl).join(" "):JP[li]):t("意味が分からない部分がある。"))+"</p>";
}

function payCopper(n){if((S.money||0)>=n){S.money-=n;return true}return false}
function migrateMoney(o){if(o&&o.money==null)o.money=(o.c||0)+(o.sv||0)*20+(o.gd||0)*200;if(o){delete o.c;delete o.sv;delete o.gd}return o}

function maxSt(){return 100+(S.fit||0)}

function spouseWord(){return S.sex==="f"?"夫":"妻"}

async function buildOffline(){
 const name="the-begger-of-stable-v"+VERSION.replace(/\./g,"_")+".html";
 function dl(text){const b=new Blob([text],{type:"text/html"});const u=URL.createObjectURL(b);const a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
 const scripts=[...document.querySelectorAll("script[src]")];
 if(!scripts.length){dl("<!DOCTYPE html>\n"+document.documentElement.outerHTML);return}
 try{
  let html=await (await fetch(location.href)).text();
  const cssLink=document.querySelector('link[rel="stylesheet"]');
  if(cssLink){const css=await (await fetch(cssLink.getAttribute("href"))).text();html=html.replace(/<link[^>]*>/,"<style>\n"+css+"</style>")}
  let combined="";
  for(const sc of scripts){combined+=await (await fetch(sc.getAttribute("src"))).text()+"\n"}
  let first=true;
  html=html.replace(/<script src="[^"]+"><\/script>/g,()=>{if(first){first=false;return "<script>\n"+combined.replace(/\$/g,"$$$$")+"<\/script>"}return ""});
  if(html.includes("<scr"+"ipt src="))throw new Error("inline failed");
  dl(html);
 }catch(e){alert(t("オフライン版を作れませんでした"))}
}
