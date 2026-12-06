const DN=['貧民街','市場区','学術区','農区','貴族区'];
const BK=[
{id:'wd',n:'絵つきの単語帳',rd:1,s:1,g:0,t:'覚えた言葉が絵と結びつき、知能が上がった。',fx(){S.study=(S.study||0)+5}},
{id:'acct',n:'市場の帳簿の書き方',rd:2,s:2,g:0,t:'数と取引の書き方を学び、市場の稼ぎが増える。',fx(){}},
{id:'herb',n:'薬草の本',rd:3,s:3,g:0,t:'薬草の調合を覚え、薬が安く作れる。',fx(){}},
{id:'law',n:'法と契約の書',rd:4,s:5,g:0,t:'契約書の落とし穴が読める。下働きや盗賊の罠を見抜ける。',fx(){}},
{id:'star',n:'星と暦の書',rd:5,s:0,g:1,t:'月が二つある理由と、転送ステーションの位置が書かれていた。',fx(){S.study=(S.study||0)+10}}];
function has(id){return !!(S.bk&&S.bk.includes(id))}
function nextBk(){return BK.find(b=>!has(b.id)&&!(S.un||[]).includes(b.id))}
function mc(){return (has('herb')||S.job==='薬売り')?3:8}
function freeT(){return ['kind','sis','nun','schol','sage','priest'].includes(S.p)}
function canTeach(){return freeT()||((S.dist||0)>=2&&(S.money||0)>=(1)*20)}
function payT(){if(!freeT())S.money-=20}
const REQ={mad:['e',4],yan:['f',4],nun:['a',4],priest:['a',4]};
const LN4={e:'エロス(情愛)',f:'フィリア(友愛)',s:'ストルゲ(家族愛)',a:'アガペー(人類愛)'};
const LOVE={'馬の世話を手伝う':['s',1],'市場で働く':['f',1],'通訳をする':['f',1],'人に質問する':['f',1],'世間話をする':['f',2],'子どもと遊ぶ':['s',2],'施しをする':['a',2],'笑いかける':['e',2]};
const WK=['馬の世話を手伝う','物乞いをする','市場で働く','通訳をする','写本の仕事','街を歩く'];
const PL={mad:['e',1],yan:['f',1],sis:['s',1],inn:['s',.5],nun:['a',1],priest:['a',1],kind:['f',1],herbw:['a',.5]};
function love(n){const m=LOVE[n];if(m){S.L=S.L||{e:0,f:0,s:0,a:0};S.L[m[0]]=(S.L[m[0]]||0)+m[1]}}
function attract(){
 if(S.p||S.dep)return;
 const c=[['e','mad','奥様'],['f','yan','少女'],['a','nun','修道女'],['s','sis','お姉さん']].filter(x=>(S.L[x[0]]||0)>=8);
 if(c.length&&Math.random()<.05){const x=c[Math.floor(Math.random()*c.length)];S.p=x[1];S.pt=0;S.pr=0;S.pat=mkPat(x[1],'f');say({p:S.spouse?'あなたの振る舞いに惹かれてか、'+x[2]+'のほうから声をかけてきた。'+spouseWord()+'がいるのに、そのまま関係を持ってしまった。バレたら、ただでは済まない。':'あなたの振る舞いに惹かれてか、'+x[2]+'のほうから声をかけてきた。そのまま世話になることにした。'})}
}
function unk(){const m={};LINES.slice(0,4+known()).forEach(L=>L.forEach(t=>{if(!kn(t[0]))m[t[0]]=t}));return Object.values(m)}

const GOODS=[{n:"葡萄酒",base:8},{n:"オリーブ油",base:6},{n:"穀物",base:3},{n:"布",base:10},{n:"塩",base:5},{n:"香辛料",base:14}];
function priceOf(city,g){let h=0;const s=city+g.n;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return Math.max(1,Math.round(g.base*(0.6+(h%11)*0.1)))}
function goodsCount(){if(!S.goods)return 0;return Object.values(S.goods).reduce((a,b)=>a+(b||0),0)}
function pickTrip(i){const w=S.trip&&S.trip[i];if(!w)return;S.trip=null;if(!payCopper(5)){say({p:"旅費が足りない。"});mk();render();save();return}S.st=clamp(S.st-20,0,maxSt());S.away={city:w.n,lang:w.lang,home:S.city,homeLang:S.lang};setLang(w.lang);S.dist=0;if(Math.random()<.1){const lost=Math.min(Math.floor(S.money||0),5);S.money-=(lost);say({p:"街道で盗賊に遭い、銅貨"+lost+"枚を奪われた。"})}say({p:w.n+"へ旅立った。家は"+S.city+"に残っている。市場の品は、家より安いものと高いものがある。"});mk();render();save()}
function cancelTrip(){S.trip=null;mk();render();save()}
function buyGood(i){const g=GOODS[i];if(!S.away||!g)return;if(goodsCount()>=cargoCap()){say({p:"荷物がいっぱいだ。(" + cargoCap() + "まで)"});render();save();return}const p=priceOf(S.away.city,g);if(!payCopper(p)){say({p:"金が足りない。"});render();save();return}S.goods=S.goods||{};S.goods[g.n]=(S.goods[g.n]||0)+1;S.goodsCost=(S.goodsCost||0)+p;say({p:g.n+"を銅貨"+p+"枚で買った。(家の街なら"+priceOf(S.away.home,g)+"枚)"});mk();render();save()}
function goHome(){if(!S.away)return;const back=S.away;S.away=null;S.st=clamp(S.st-10,0,maxSt());setLang(back.homeLang);S.dist=0;if(goodsCount()>0&&Math.random()<.1){const ks=Object.keys(S.goods).filter(k=>S.goods[k]>0);const k=ks[Math.floor(Math.random()*ks.length)];S.goods[k]--;say({p:"帰り道、盗賊に"+k+"を1つ奪われた。"})}say({p:back.home+"へ帰ってきた。"+(goodsCount()>0?"荷物は「家で荷を売る」で現金化できる。":"手ぶらの帰宅だ。")});mk();render();save()}
