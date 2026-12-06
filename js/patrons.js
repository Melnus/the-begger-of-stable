const PT={
sis:{n:'優しいお姉さん',t:'ただ面倒見のいい女の人だった。甘やかしてくれるが、話しかけてくる言葉はいつも同じで、新しい単語はなかなか増えない。',f(){S.hu=clamp(S.hu+12,0,100);S.money+=(1);S.bf['栄養']=3;hear()},need:0,cost:0},
mad:{n:'奥様',t:'身なりのいい女の人は、家に住まわせて何でも買い与えてくれる。ただ、帰る時間を決めたがり、目当ては若い話し相手らしい。',f(){S.hu=clamp(S.hu+14,0,100);S.money+=(3);S.bf['栄養']=3},need:10,cost:0},
yan:{n:'少女',t:'年下の少女が片時も離れず世話を焼く。ほかの人と話すと、急に機嫌が悪くなる。',f(){S.hu=clamp(S.hu+4,0,100);S.st=clamp(S.st-2,0,maxSt());hear()},need:14,cost:0},
kind:{n:'優しい男',t:'面倒見のいい男だった。仕事を回してくれて、言葉も根気よく教えてくれる。',f(){S.money+=(1);S.hu=clamp(S.hu+5,0,100);S.bf['学習']=3;hear();hear()},need:0,cost:0},
dv:{n:'荒れた男',t:'機嫌が悪いと殴られる。そのかわり日銭はくれる。',f(){S.money+=(2);S.hu=clamp(S.hu+2,0,100);S.st=clamp(S.st-12,0,maxSt())},need:8,cost:0},
con:{n:'下働きの契約',t:'寝床と飯の代わりに、読めない契約書に印を押していた。借金が増えていく。',f(){S.hu=clamp(S.hu+10,0,100);S.debt=(S.debt||0)+2},need:12,cost:0},
fro:{n:'盗賊の表の顔',t:'親切な男の正体は、盗賊の仲間だった。使い走りとして働かされる。',f(){S.money+=(2);hear()},need:12,cost:3},
inn:{n:'宿屋の女将',t:'宿屋の女将が、下働きを条件に屋根を貸してくれた。口は悪いが、約束は守る人だ。',f(){S.money+=(2);S.hu=clamp(S.hu+8,0,100);hear()},need:0,cost:0},
herbw:{n:'薬師の老婆',t:'薬草を煎じている老婆に拾われた。病人の世話を手伝うと、薬の知識を少しずつ分けてくれる。',f(){S.hu=clamp(S.hu+6,0,100);S.study=Math.min(40,(S.study||0)+(Math.random()<.2?1:0));if(S.doom>0&&Math.random()<.5){S.doom=0;delete S.bf['深傷'];delete S.bf['重病'];say({p:'老婆の薬で命拾いした。'})}hear()},need:0,cost:0},
nun:{n:'修道女',t:'修道院の修道女が、粗末な食事と寝床、そして文字の読み方を教えてくれる。見返りは祈りと掃除だ。',f(){S.hu=clamp(S.hu+6,0,100);hear();hear()},need:0,cost:0},
schol:{n:'女学者',t:'学術区の女学者が、助手として拾ってくれた。無愛想だが、質問には必ず答えてくれる。',f(){S.hu=clamp(S.hu+7,0,100);S.study=Math.min(40,(S.study||0)+(Math.random()<.3?1:0));hear();hear()},need:0,cost:0},
peddler:{n:'行商人',t:'行商人の荷運びとして雇われた。街から街へ渡り歩く男で、損得には正直だ。',f(){S.money+=(2);if(Math.random()<.15)S.money=(S.money||0)+(1)*20;S.hu=clamp(S.hu+6,0,100);hear()},need:0,cost:0},
sage:{n:'老学者',t:'学術区の老学者の弟子として置いてもらった。机と本と、気まぐれな講義がある。',f(){S.hu=clamp(S.hu+6,0,100);S.study=Math.min(40,(S.study||0)+(Math.random()<.35?1:0));hear();hear()},need:0,cost:0},
priest:{n:'神父',t:'神父が、寺男として置いてくれた。説教の言葉は難しいが、聞き慣れると意味が取れてくる。',f(){S.hu=clamp(S.hu+7,0,100);hear()},need:0,cost:0},
guard:{n:'衛兵',t:'見回りの衛兵が、使い走りとして使ってくれた。盗賊の噂話をよくしている。',f(){S.money+=(1);S.hu=clamp(S.hu+6,0,100);hear();if(known()>=14&&Math.random()<.1){S.lead=(S.lead||0)+1;say({p:'衛兵の雑談から、盗賊の動きを聞き出せた。(手がかり+1)'})}},need:0,cost:0}};
const PT_TRAITS={sis:["家庭的","愛情深い","忍耐強い"],mad:["支配的","浪費家","美形"],yan:["愛情深い","病的","強迫観念"],kind:["努力家","正直","家庭的"],dv:["短気","支配的","酒好き"],con:["狡猾","商才","倹約家"],fro:["狡猾","勇敢","放浪癖"],inn:["現実主義","倹約家","努力家"],herbw:["博識","愛情深い","忍耐強い"],nun:["信仰深い","禁欲的","愛情深い"],schol:["博識","寡黙","現実主義"],peddler:["商才","社交的","放浪癖"],sage:["博識","教育熱心","寡黙"],priest:["信仰深い","正直","忍耐強い"],guard:["勇敢","正直","頑健"]};
const PT_AGE={sis:[22,35],mad:[30,45],yan:[18,24],herbw:[55,70],nun:[20,40],inn:[35,50],schol:[25,45],kind:[25,40],dv:[25,45],con:[30,50],fro:[25,40],peddler:[30,50],sage:[55,75],priest:[35,60],guard:[20,35]};
function mkPat(k,sex){const ar=PT_AGE[k]||[18,42];return{name:genName(S?S.origin:null,sex),sex:sex,age:ar[0]+Math.floor(Math.random()*(ar[1]-ar[0]+1)),job:PT[k].n,traits:PT_TRAITS[k].slice(),aff:1,pt:k}}
const POOL={f:[
[['sis',25],['mad',15],['yan',15],['herbw',25],['nun',10],[0,10]],
[['sis',20],['mad',15],['yan',10],['inn',25],['herbw',10],['nun',15],[0,5]],
[['sis',10],['mad',15],['yan',10],['nun',15],['schol',30],['herbw',10],[0,10]]],
m:[
[['kind',25],['dv',20],['con',15],['fro',15],['peddler',15],[0,10]],
[['kind',15],['dv',10],['con',15],['fro',15],['peddler',20],['guard',20],[0,5]],
[['kind',10],['dv',5],['con',10],['fro',10],['sage',30],['priest',15],['guard',15],[0,5]]]};
function roll(w){const P=POOL[w][S.dist||0];let r=Math.random()*P.reduce((a,x)=>a+x[1],0);for(const x of P){r-=x[1];if(r<0)return x[0]||null}return null}
function rely(w){
 S.st-=5;const cand=[];let tries=0;
 while(cand.length<3&&tries<30){tries++;const k=roll(w);if(!k)continue;const q=REQ[k];if(q&&(S.L[q[0]]||0)<q[1])continue;if(cand.some(c=>c.pt===k))continue;cand.push(mkPat(k,w))}
 const aff=(typeof JOB_AFFINITY!=='undefined')?JOB_AFFINITY[S.job||'物乞い']:null;if(aff&&cand.length&&Math.random()<.8){const pool=aff.filter(k=>!cand.some(c=>c.pt===k)&&(!REQ[k]||(S.L[REQ[k][0]]||0)>=REQ[k][1]));if(pool.length)cand.unshift(mkPat(pool[Math.floor(Math.random()*pool.length)],w))}
 if(!cand.length){say({p:'優しそうに見えたが、相手にされなかった。'});S.cand=null;return}
 S.cand=cand;S.csel=0;say({p:'声をかけてくれそうな人が'+cand.length+'人いる。誰についていくか、よく見て選ぼう。(候補は家系の欄に出る)'});
}
function candHtml(){if(!S.cand||!S.cand.length)return "";return "<p>"+t("頼る候補:")+S.cand.map((c,i)=>(i===(S.csel||0)?"▶":"")+c.name+"("+c.age+"歳・"+c.job+"、特徴:"+c.traits.join("、")+")").join(" / ")+"</p>"}
function leave(){
 const P=PT[S.p];
 if(known()<P.need+(S.p==='mad'?Math.floor((S.L.e||0)/2):0)){say({p:'断りたいのに、言い出す言葉が足りない。'});return}
 if(S.p==='con'){if((S.money||0)<((S.debt||0))){say({p:'借金を返す銅貨が足りない。'});return}S.money-=(S.debt||0);S.debt=0}else if((S.money||0)>=(P.cost))S.money-=(P.cost);
 S.p=null;S.pat=null;say({p:'言葉を選んで話し、その人のもとを離れた。'});
}
