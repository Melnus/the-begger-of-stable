// 職業: 区域ごとに就ける仕事が違い、仕事で稼ぎと頼れる相手が変わる。
const JOBLIST=[
{n:"物乞い",dist:-1,cond:()=>true,fx:"仕事なし。物乞いと馬の世話が日銭になる。"},
{n:"馬番",dist:0,cond:()=>(S.horse||0)>=8,fx:"馬の世話が有給(銅貨+2)になり、馬屋に寝泊まりできる。"},
{n:"盗人",dist:0,cond:()=>(S.lead||0)>=1,fx:"物乞いのふりでスリができる。探る時の危険も減る。"},
{n:"荷運び",dist:1,cond:()=>true,fx:"市場で働くの稼ぎ+3。"},
{n:"薬売り",dist:1,cond:()=>has("herb")||(S.study||0)>=10,fx:"薬が安く買える。市場で薬も売れる。"},
{n:"商人の手伝い",dist:1,cond:()=>(S.money||0)>=(1)*20||(S.traits||[]).includes("商才"),fx:"市場で働くの稼ぎ+2。両替が割安になる。"},
{n:"写本工",dist:2,cond:()=>(S.rd||0)>=2,fx:"写本の仕事の稼ぎ+銀貨1。"},
{n:"通訳",dist:2,cond:()=>known()>=20,fx:"通訳の仕事が安定する。"},
{n:"家庭教師",dist:2,cond:()=>(S.study||0)>=25,fx:"教えることで自分の知能も伸びる。裕福な家の相手と縁ができやすい。"},
{n:"農夫",dist:3,cond:()=>true,fx:"農作業の稼ぎが増え、畑仕事で満腹が保てる。"},
{n:"貴族教師",dist:4,cond:()=>(S.study||0)>=30,fx:"貴族の子弟を教える高給の仕事に就ける。"}];
const JOB_AFFINITY={"馬番":["guard","inn"],"盗人":["fro","dv"],"荷運び":["peddler","kind"],"薬売り":["herbw","schol"],"商人の手伝い":["peddler","con"],"写本工":["schol","sage"],"通訳":["sage","priest"],"家庭教師":["mad","sis","yan"]};
function jobDef(){return JOBLIST.find(j=>j.n===(S.job||"物乞い"))||JOBLIST[0]}
JOBLIST.forEach(j=>{if(j.n==="物乞い")return;ACTS.push({n:j.n+"になる",d:"仕事 / "+j.fx,lock:()=>(S.dist||0)!==j.dist||S.job===j.n,ok:()=>j.cond(),run(){S.job=j.n;say({p:j.n+"になった。"+j.fx})}})});
ACTS.push({n:"仕事を辞める",d:"物乞いに戻る",lock:()=>!S.job||S.job==="物乞い",ok:()=>true,run(){say({p:S.job+"を辞めた。また物乞いだ。"});S.job="物乞い"}});
Object.assign(ACAT,{"馬番になる":"work","盗人になる":"work","荷運びになる":"work","薬売りになる":"work","商人の手伝いになる":"work","写本工になる":"work","通訳になる":"work","家庭教師になる":"work","仕事を辞める":"work"});

Object.assign(ACAT,{"農夫になる":"work","貴族教師になる":"work"});
Object.assign(JOB_AFFINITY,{"農夫":["kind","inn"],"貴族教師":["con","schol"]});
