const BED={beg:['藁の上',35,'藁のにおいの中で眠った。'],sis:['ふかふかのベッド',55,'お姉さんが毛布をかけてくれた。ぐっすり眠れた。'],mad:['天蓋つきの寝台',65,'絹のシーツの上で、夢も見ずに眠った。'],yan:['寝袋',20,'寝袋の中で眠った。少女がずっと枕元で見ている。'],kind:['簡素な寝台',45,'硬いが清潔な寝台で眠った。'],dv:['土間の隅',18,'土間の隅で、足音におびえながら浅く眠った。'],con:['二段ベッドの下段',40,'狭い下段で、いびきの中で眠った。'],fro:['屋根裏の布団',30,'屋根裏の薄い布団で眠った。'],inn:['屋根裏の小部屋',42,'宿の屋根裏の小部屋で、階下の酔客の声を聞きながら眠った。'],herbw:['薬草の匂いの寝床',45,'乾かした薬草の匂いに包まれて眠った。'],nun:['修道院の簡素な寝台',40,'鐘の音を子守歌に、簡素な寝台で眠った。'],schol:['研究室の長椅子',38,'本の山の隣の長椅子で眠った。'],peddler:['荷馬車の荷台',32,'揺れる荷馬車の荷台で眠った。'],sage:['書庫の隅の寝台',42,'古い紙のにおいの中で眠った。'],priest:['礼拝堂の長椅子',35,'静まり返った礼拝堂の長椅子で眠った。'],guard:['詰所の簡易寝台',40,'詰所の簡易寝台で、交代の足音を聞きながら眠った。']};
function bedFor(){if(S.home==="big")return["大きな家の寝台",70+(S.furn||0)*3,"家族の声を聞きながら、大きな家の寝台で眠った。"];if(S.home==="own")return["自分の家の寝台",60+(S.furn||0)*3,"自分の家の寝台で、落ち着いて眠った。"];if(S.home==="rent")return["借家の寝台",50,"借りた家の寝台で眠った。"];if(S.p&&S.spouse){const ab=BED[S.p];if(ab)return ab}if(S.spouse){const sb=BED[S.spouse.pt];if(sb)return[sb[0],sb[1],sb[2],"sp"];return["配偶者の家の寝台",45,"配偶者の隣で眠った。","sp"]}if(S.conc&&!S.spouse)return["妾との寝床",42,"妾の隣で眠った。"];if(S.job==="馬番")return["乾いた藁",40,"馬番として、馬屋の隅に寝泊まりした。"];return BED[S.p||"beg"]}
const SPINCOME={sis:3,mad:10,yan:0,kind:4,dv:2,con:4,fro:3,inn:5,herbw:4,nun:1,schol:7,peddler:5,sage:7,priest:2,guard:4};
const ROLE_L={supported:"あなたを養ってくれている",both:"共働き",provider:"あなたが養っている"};
function spouseIncome(){if(!S.spouse)return 0;return SPINCOME[S.spouse.pt]!==undefined?SPINCOME[S.spouse.pt]:2}
function familyRole(){if(!S.spouse)return null;const inc=spouseIncome();if(inc===0)return"provider";const pow=Math.floor(iq()/6)+(S.dist||0)*2+homeRank();if(inc>=7&&pow<=inc)return"supported";if(pow>=inc+4)return"provider";return"both"}
function familyTick(){if(!S.spouse)return;S.ft=(S.ft||0)+1;if(S.ft%20)return;const r=familyRole();if(r==="supported"){S.money+=(2);S.hu=clamp(S.hu+6,0,100);if(Math.random()<.25)say({p:"配偶者が家計を支えてくれている。"})}else if(r==="both"){S.money+=(1);S.hu=clamp(S.hu+4,0,100)}else{if((S.money||0)>=(1)){S.money-=(1);S.hu=clamp(S.hu+8,0,100);if(Math.random()<.25)say({p:"稼いだ金で配偶者を養っている。家には温かい食事がある。"})}else{S.hu=clamp(S.hu-2,0,100);if(Math.random()<.2)say({p:"稼ぎが足りず、食卓が寂しい。"})}}}
function layerOf(){if(S.dep)return t("上層")+" ― "+S.dep.name+t("を養っている");if(S.spouse)return t("中層")+" ― "+S.spouse.name+t("と暮らしている");if(S.conc)return t("中層")+" ― "+S.conc.name+t("と暮らしている");if(S.p)return t("下層")+" ― "+(S.pat?S.pat.name:"")+t("に頼っている");return t("無層")+" ― "+t("一人で生きている")}
function childTick(){
 S.ct=(S.ct||0)+1;if(S.ct%20)return;
 {const nk=S.children?S.children.length:0;const extra=Math.max(0,nk-3);
  if(extra>0){if((S.money||0)>=(extra))S.money-=(extra);else if((S.money||0)>=(1)*20)S.money-=(1)*20;
   else{S.hu=clamp(S.hu-6,0,100);if(Math.random()<.3)say({p:"子の数が多く、食わせる金が足りない。腹を空かせた子たちが泣いている。"});
    if(nk>4){const ix=S.children.findIndex(c2=>(S.year-c2.bornYear)>=14);if(ix>0){const lv=S.children.splice(ix,1)[0];S.raised=S.raised||[];if(S.raised.length<20)S.raised.push({name:lv.name,sex:lv.sex,age:S.year-lv.bornYear,job:"独立した子",traits:lv.traits,aff:1,pt:"kind"});say({p:lv.name+"は食うために家を出た。口減らしだ。"})}}}}
  const cap=[2,4,6,8,14][homeRank()]||2;const souls=1+nk+(S.slaveList?S.slaveList.length:0)+(S.dep?1:0)+(S.conc?1:0)+(S.spouse?1:0);
  if(souls>cap){S.st=clamp(S.st-1,0,maxSt());if(Math.random()<.15)say({p:"家が人で溢れている。寝場所も足りない。(この住まいの定員 "+cap+")"})}
  const ret=(S.people?S.people.length:0)+(S.raised?S.raised.length:0);
  if(ret>6){const cost=ret-6;if((S.money||0)>=(cost))S.money-=(cost);else if(S.people&&S.people.length){let li=0;S.people.forEach((pp,i2)=>{if((pp.aff||0)<=(S.people[li].aff||0))li=i2});const gone=S.people.splice(li,1)[0];if((S.sel||0)>=S.people.length)S.sel=0;S.rsel=null;say({p:"世話が回らず、"+gone.name+"が離れていった。人を侍らせるには金がかかる。"})}}
 }
 if(S.children){const g=gradeOf();const off=S.childLabor===false;
  for(const ch of S.children.slice()){const age=S.year-ch.bornYear;if(ch.sex===undefined)ch.sex="m";
   if(age>=7&&!ch.st7){ch.st7=1;say({p:ch.name+"が「自分も働きたい」と言い出した。"})}
   if(age>=14&&!ch.role){ch.role=(g==="E"||g==="D")?"盗み":g==="C"?"奉公":g==="B"?"職人見習い":(ch.sex==="f"?"手縫い教室":"商売見習い");say({p:ch.name+"は"+ch.role+"を始めた。(家のグレードは"+g+")"})}
   if(age>=18&&!ch.adult){ch.adult=1;if(ch.sex==="f"&&(g==="C"||g==="D"||g==="E")){ch.role="主婦";say({p:ch.name+"は主婦として家を回すようになった。仕送りと家事で家を支えている。"})}else say({p:ch.name+"は成人した。"+(ch.role||"")+"を続けている。"})}
   if(off){if(age>=14){ch.grum=(ch.grum||0)+1;if(ch.grum>=3){ch.grum=0;const ix=S.children.indexOf(ch);if(ix>0&&Math.random()<.4){S.children.splice(ix,1);S.raised=S.raised||[];if(S.raised.length<20)S.raised.push({name:ch.name,sex:ch.sex,age:age,job:"家出人",traits:ch.traits,aff:1,pt:"kind"});say({p:ch.name+"が「働かせてもらえない家に用はない」と家を出た。"})}else say({p:ch.name+"が不満を漏らしている。「働きたいのに」"})}}}
   else if(age>=7&&age<14){if(Math.random()<.5)S.money+=(1)}
   else if(age>=14&&ch.role&&!ch.roleCd){
    if(ch.role==="盗み"){if(Math.random()<.5){S.money+=(4);if(Math.random()<.2)say({p:ch.name+"がどこからか食べ物や小銭を盗んできた。"})}if(Math.random()<.12){if((S.money||0)>=(1)*20)S.money-=(1)*20;else S.money=Math.max(0,(S.money||0)-10);ch.roleCd=2;say({p:ch.name+"の盗みが見つかり、罰金を取られた。しばらくおとなしくしている。"})}}
    else if(ch.role==="奉公")S.money+=(5);
    else if(ch.role==="職人見習い"){S.money+=(4);if(Math.random()<.2)S.study=(S.study||0)+1}
    else if(ch.role==="手縫い教室"){S.money+=(3);if(Math.random()<.35)S.money=(S.money||0)+(1)*20;if(Math.random()<.2){S.L=S.L||{e:0,f:0,s:0,a:0};S.L.f+=1}}
    else if(ch.role==="商売見習い"){S.money+=(6);if(Math.random()<.25)S.money=(S.money||0)+(1)*20}
    else if(ch.role==="主婦"){S.hu=clamp(S.hu+4,0,100);S.money+=(1)}
   }
   if(age>=20&&!off&&!ch.adopted){const ix2=S.children.indexOf(ch);if(ix2>0&&Math.random()<.08){S.children.splice(ix2,1);S.raised=S.raised||[];if(S.raised.length<20)S.raised.push({name:ch.name,sex:ch.sex,age:age,job:ch.role==="手縫い教室"?"教室の主宰":ch.role==="主婦"?"主婦":"独立した子",traits:ch.traits,aff:2,pt:"kind"});say({p:ch.name+"が独立して家を出た。育てた子が、一人前になっていく。"})}}
   if(ch.roleCd)ch.roleCd--;
  }}
 if(S.conc){S.hu=clamp(S.hu+3,0,100);
  if(S.spouse&&Math.random()<.15){S.anger=(S.anger||0)+2;const an=S.anger;const cn=S.conc.name;S.conc=null;
   if(an>=3){S.spouse=null;S.anger=0;say({p:cn+"との関係が"+spouseWord()+"にバレた。けちょんけちょんにされ、"+spouseWord()+"は出ていった。"})}
   else say({p:cn+"との関係が"+spouseWord()+"にバレた。けちょんけちょんにされ、"+cn+"は追い出された。(怒り "+an+"/3)"})}}
}
function concRisk(nm){if(S.spouse&&Math.random()<.4){S.anger=(S.anger||0)+2;const an=S.anger;if(an>=3){S.spouse=null;S.anger=0;S.conc=null;say({p:nm+"とのことが早速"+spouseWord()+"にバレた。けちょんけちょんにされ、"+spouseWord()+"は出ていき、"+nm+"も去った。"})}else say({p:nm+"とのことが"+spouseWord()+"にバレた。けちょんけちょんに言い負かされた。(怒り "+an+"/3)"})}}
function wealthTick(){S.wt=(S.wt||0)+1;if(S.wt%20)return;
 {const NF2=[10,20,35,55,80];const o2=S.office||0;if(o2<5&&(S.fame||0)>=NF2[o2]&&S.fh!==o2){S.fh=o2;say({p:"名声が"+offices()[o2+1]+"に届くほどになった。「場所」のコマンド『元老院の階段を上る』から官職を求められる。"})}}

 if(S.land){S.money+=(S.land*6);if(S.land>=2&&Math.random()<.15)S.money=(S.money||0)+(1)*20;if(Math.random()<.02){S.land--;say({p:"戦火と荒天で、土地を1区画失った。"})}}
 if(S.rent){let ri=0;for(let i=0;i<S.rent;i++){if(Math.random()<.08)continue;ri++}S.money=(S.money||0)+(ri)*20;if(Math.random()<.03){S.rent--;say({p:"賃貸物件が火事で焼けた。残ったのは焼け跡だけだ。"})}}
 if(S.loans&&S.loans.length){for(const ln of S.loans.slice()){ln.t--;if(ln.t<=0){S.loans.splice(S.loans.indexOf(ln),1);const r=Math.random();if(ln.gd){if(r<.55){S.money=(S.money||0)+(4)*200;say({p:ln.name+"が大口の借金を利子つきで返した。金貨4枚。"})}else if(r<.8){S.money=(S.money||0)+(3)*200;say({p:ln.name+"は元本だけ返した。金貨3枚。"})}else say({p:ln.name+"は大口の借金を踏み倒した。金貨3枚が消えた。"})}else if(r<.6){S.money=(S.money||0)+(4)*20;say({p:ln.name+"が借金を利子つきで返した。銀貨4枚。"})}else if(r<.85){S.money=(S.money||0)+(1)*20;say({p:ln.name+"は借金の一部だけ返した。銀貨1枚。"})}else say({p:ln.name+"は借金を踏み倒して街を出た。貸した金は戻らない。"})}}}
 if(S.trade){S.trade.t--;if(S.trade.t<=0){S.trade=null;const tr=Math.random();if(tr<.55){S.money=(S.money||0)+(1)*200;say({p:"交易船が戻った。積み荷が高く売れ、金貨1枚の儲け。"})}else if(tr<.8){S.money=(S.money||0)+(8)*20;say({p:"交易船が戻った。儲けは銀貨8枚。"})}else say({p:"交易船が沈んだ。積み荷もろとも全損だ。"})}}
 if(S.tax){const T=S.tax;T.t--;const take=3+Math.floor(Math.random()*4);S.money=(S.money||0)+(take)*20;T.heat=(T.heat||0)+Math.random()*2;
  if(Math.random()<.06+T.heat*.02){S.tax=null;if(Math.random()<.5){if((S.money||0)>=(1)*200)S.money-=(1)*200;say({p:"徴税請負に帝国の査察が入った。過剰な取り立てが咎められ、罰金と契約没収。保証金も戻らない。"})}else{S.st=clamp(S.st-10,0,maxSt());say({p:"重い徴税に属州民が暴動を起こした。契約は破棄され、あなたも石を投げられた。"})}}
  else if(T.t<=0){S.tax=null;const tb=T.heat<4?1:0;S.money=(S.money||0)+(3+tb)*200;say({p:"徴税請負の任期が終わった。保証金の一部が戻り、差し引き儲けが出た。"+(tb?"穏当な徴税が評価され、報奨の金貨1枚。":"")})}}
 if(S.villa){const staff=((S.slaveList&&S.slaveList.length)||S.servant)?1:0;const mgr=S.biz?1.5:1;const vsv=Math.max(1,Math.round((3+S.villa*2)*mgr*(staff?1:.5)));S.money=(S.money||0)+(vsv)*20;S.money+=(10*S.villa);if(Math.random()<.25)S.money=(S.money||0)+(2)*20;
 if(S.villa>=2&&Math.random()<.08){S.money=(S.money||0)+(1)*200;say({p:"荘園の葡萄酒と油が遠方へ売れ、金貨で支払われた。"})}if(Math.random()<.02&&S.villa>1){S.villa--;say({p:"荘園で奴隷の反乱と火事があり、施設を一部失った。(荘園 "+S.villa+")"})}
 else if(Math.random()<.03){S.money=Math.max(0,(S.money||0)-60);say({p:"荘園は不作だった。蓄えから補填した。"})}}
 if(S.office){S.money=(S.money||0)+(S.office*2)*20;if(S.office>=2)S.money=(S.money||0)+(Math.min(4,1+Math.floor((S.fame||0)/20)))*20;if(S.office>=3&&Math.random()<.03){S.fame=Math.max(0,(S.fame||0)-3);say({p:"収賄の噂が立ち、名声が傷ついた。"})}}
if(S.servant){S.hu=clamp(S.hu+6,0,100);if(Math.random()<.2)say({p:"使用人が食事を用意してくれた。"})}if(S.slaveList&&S.slaveList.length){const keep=[];for(const sl of S.slaveList){if(Math.random()<.05){say({p:"奴隷の"+sl.name+"が逃げた。追う手立てもない。"})} else if(Math.random()<.03&&(S.money||0)>=(1)*20){S.money-=(1)*20;say({p:"奴隷の"+sl.name+"が銀貨を持って逃げた。"})} else{keep.push(sl);S.money+=((sl.age<14?1:sl.age<18?3:5));S.hu=clamp(S.hu-1,0,100);if(sl.traits.includes("努力家")&&Math.random()<.3)S.money+=(2);if(sl.traits.includes("家庭的"))S.hu=clamp(S.hu+3,0,100)}}S.slaveList=keep;S.slaves=keep.length}
 if(S.venture){const V=S.venture;V.t--;if(V.t<=0){S.venture=null;const g=V.traits.filter(x=>["商才","努力家","倹約家","正直"].includes(x)).length;const b=V.traits.filter(x=>["浪費家","狡猾","短気","酒好き"].includes(x)).length;if(b>g&&Math.random()<.55){const ix=(S.people||[]).findIndex(pp=>pp.name===V.name);if(ix>=0){S.people.splice(ix,1);if((S.sel||0)>=S.people.length)S.sel=0}say({p:"事業の金を持って、"+V.name+"が夜逃げした。残ったのは貸し棚と借用書だけだった。"})}else if(Math.random()<.45+.15*(g-b)){const gain=5+Math.floor(Math.random()*5);S.money=(S.money||0)+(gain)*20;say({p:V.name+"との事業が当たった。銀貨"+gain+"枚の儲けが入った。"})}else{S.money=(S.money||0)+(2)*20;say({p:V.name+"との事業は、とんとんに終わった。銀貨2枚だけ戻ってきた。"})}}}
 if(S.firm){const F=S.firm,FT=FIRMS[F.type];const wages=Math.ceil(F.emp/2);if((S.money||0)>=(wages)*20){S.money-=(wages)*20;let inc=FT.sv*F.lv*(1+0.4*F.emp+(F.skill||0));inc*=techMult();if(F.type===0&&S.villa)inc*=1.5;S.money+=(Math.round(inc))*20;if(FT.c)S.money+=(Math.round(FT.c*F.lv*(F.type===4&&(S.land||0)>=2?1.5:1)));if(F.type===3&&Math.random()<.1)S.fame=(S.fame||0)+1}else{F.emp=Math.max(0,F.emp-1);F.skill=Math.max(0,(F.skill||0)-0.2);say({p:"賃金が払えず、従業員が一人辞めた。事業は人と金で回っている。"})}}
 if(S.farm){S.money=(S.money||0)+(S.farm||0)*3;S.hu=clamp(S.hu+(S.farm||0)*2,0,100)}
 if(S.colony){if(S.colony.lv>=5&&!S.colony.state){if((S.colony.recog||0)>=3){S.colony.state="independent";S.colony.rank=0;say({p:"集めた独立文書が実を結んだ。列国に認められた独立国家になった。"})}else{S.colony.state="envoy";say({p:"近くの大国の使者が開拓地に到着した。対面パネルで応じよう。"})}}let ci=Math.floor(S.colony.pop/5)+S.colony.lv;if(S.colony.state==="vassal")ci=Math.floor(ci/2);if(S.colony.state==="independent")ci+=(S.colony.rank||0)*3;S.money=(S.money||0)+ci*20;if(Math.random()<.25)say({p:"開拓地("+colonyWord()+")から銀貨"+ci+"枚の収穫が届いた。"})}
 if(S.biz){let bg=0;for(let i=0;i<S.biz;i++)if(Math.random()<.3)bg++;if(bg){S.money=(S.money||0)+(bg)*20;if(Math.random()<.3)say({p:"育てた事業家たちから、銀貨"+bg+"枚の分け前があった。"})}}
 if(S.invest){let gain=0;for(let i=0;i<S.invest;i++)if(Math.random()<.35)gain++;if(gain){S.money=(S.money||0)+(gain)*20;if(Math.random()<.3)say({p:"投資した商売から、銀貨"+gain+"枚の配当があった。"})}if(Math.random()<.08){S.invest--;say({p:"投資先の商売が傾き、出資を1口失った。"})}}}
function depTick(){if(!S.dep)return;S.dt=(S.dt||0)+1;if(S.dt%20)return;if((S.money||0)>=(1)){S.money-=(1);S.hu=clamp(S.hu+4,0,100);const tr=S.dep.traits||[];if(tr.includes("努力家")||tr.includes("商才")||tr.includes("家庭的"))S.money+=(2);else if(Math.random()<.3)S.money+=(1)}else if(Math.random()<.15){say({p:"養いきれず、"+S.dep.name+"は出ていった。"});S.dep=null}}
function slaveAdult(sl){
 const good=(sl.care||0)>=4&&(sl.traits.includes("商才")||sl.traits.includes("努力家")||Math.random()<.3);
 if(good){S.slaveList=S.slaveList.filter(x=>x!==sl);S.slaves=S.slaveList.length;S.biz=(S.biz||0)+1;
  S.raised=S.raised||[];if(S.raised.length<20)S.raised.push({name:sl.name,sex:sl.sex,age:18,job:"事業家",traits:sl.traits.includes("商才")?sl.traits:sl.traits.concat(["商才"]),aff:3,pt:"peddler"});
  say({p:sl.name+"は成人し、育てた恩と学んだ才で小さな事業を興した。解放され、今では取引相手だ。(事業家の知己 "+S.biz+")"})}
 else say({p:sl.name+"は成人した。一人前の働き手だ。"})}
function servantHtml(){if(!S.servantP)return "";return "<p>"+t("使用人:")+S.servantP.name+"("+S.servantP.age+t("歳")+")</p>"}
const OFFICES_BY={senate:["なし","クァエストル","アエディリス","プラエトル","コンスル","元老院議員"],
thing:["なし","自由民","長老","首長","大首長","王"],
court:["なし","従士","騎士","男爵","伯爵","公爵"]};
const OFFICES=OFFICES_BY.senate;
function offices(){const c=(typeof CULT!=="undefined"&&CULT[S.culture])||null;return OFFICES_BY[c?c.asm:"senate"]}
function titleOf(){if(S.office>0)return offices()[S.office];const f=S.fame||0;return f>=30?"街の顔役":f>=15?"広場の弁士":f>=5?"顔の知れた男":""}
function assetHtml(){const a=[];const _thing=(typeof CULT!=="undefined"&&CULT[S.culture]&&CULT[S.culture].asm==="thing");
if(S.villa)a.push(t("荘園")+"×"+S.villa);if(S.land)a.push(t("土地")+"×"+S.land);if(S.rent)a.push(t("賃貸")+"×"+S.rent);if(S.loans&&S.loans.length)a.push(t("貸付")+"×"+S.loans.length);if(S.tax)a.push(t("徴税請負中")+"("+t("残り")+S.tax.t+")");if(S.farm)a.push(t("農地")+"×"+S.farm);if(S.colony)a.push(t("開拓地")+":"+t(S.colony.state?stateWord():colonyWord())+"・"+t("人口")+S.colony.pop);if(S.tech&&S.tech.length)a.push(t("技術")+":"+S.tech.map(id=>{const T2=TECHS.find(x=>x.id===id);return T2?t(T2.n):id}).join("・"));if(S.biz)a.push(t("事業家の知己")+"×"+S.biz);if(S.firm)a.push(t("事業:")+t(FIRMS[S.firm.type].n)+" Lv"+S.firm.lv+"・"+t("従業員")+S.firm.emp);if(S.order)a.push(t(_thing?"従士団":"騎士団")+" Lv"+S.order.lv+"・"+t(_thing?"従士":"騎士")+S.order.knights);if(S.cult)a.push(S.cult.church?t(templeWord())+" Lv"+S.cult.lv+"・"+t("支部")+(S.cult.branches||0)+"・"+t("信者")+S.cult.followers:t("教団")+" Lv"+S.cult.lv+"・"+t("信者")+S.cult.followers);if(S.army!=null)a.push(t("軍務:")+t(ARMY_RANKS[S.army]));if(!a.length&&!(S.office>0)&&!(S.fame>0))return "";const NF=[10,20,35,55,80],NG=[2,3,5,8,12];const no=S.office||0;return (S.rival?("<p>"+t("宿敵:")+subNames(S.rival.name)+t("家")+"("+t("名声")+(S.rival.fame||0)+"・"+t(WEALTHWORD[S.rival.wealth||2])+"・"+t("因縁")+(S.rival.grudge||0)+(S.rival.ally?"・"+t("同盟中"):"")+")</p>"):"")+"<p>"+t("資産:")+a.join(" / ")+((S.office>0)?" / "+t("官職:")+t(offices()[S.office]):"")+" / "+t("名声:")+(S.fame||0)+(no<5?" / "+t("次の官職:")+t(offices()[no+1])+"("+t("名声")+NF[no]+"・"+t("金貨")+NG[no]+")":"")+"</p>"}
function slaveHtml(){if(!S.slaveList||!S.slaveList.length)return "";return "<p>"+t("奴隷:")+S.slaveList.map(sl=>sl.name+"("+sl.age+t("歳")+(sl.age<18?"・"+t("育成")+(sl.care||0):"")+"、"+sl.traits.map(t).join(", ")+")").join(" / ")+"</p>"}
function depHtml(){if(!S.dep)return "";return "<p>"+t("養っている人:")+S.dep.name+"("+t(S.dep.job)+t("、特徴:")+(S.dep.traits||[]).map(t).join(", ")+")</p>"}
function homeRank(){return S.home==="big"?4:S.home==="own"?3:S.home==="rent"?2:S.spouse?1:0}
const MEAL={sis:'お姉さんが温かいスープとパンを出してくれた。「いい子ね」ばかり言われる。',mad:'奥様が肉料理と果物を並べてくれた。',yan:'少女がまたホットドッグを持ってきた。三日連続だ。',kind:'男が簡素だが栄養のある飯を分けてくれた。',dv:'男の食べ残しを床に投げられた。',con:'硬いパンと薄いスープが配られた。',fro:'見張りの合間に、干し肉を渡された。',inn:'女将が残り物のシチューを黙って置いていった。',herbw:'老婆が薬草入りの粥を食べさせてくれた。苦いが体が温まる。',nun:'修道女が祈りのあとに、黒パンと豆のスープをくれた。',schol:'女学者が研究の合間に、黙ってパンを差し出した。',peddler:'行商人が荷を解きながら、干し果物を分けてくれた。',sage:'老学者が自分の昼食を半分分けてくれた。',priest:'神父が施しのパンを多めによそってくれた。',guard:'衛兵が詰所の飯を一緒に食べさせてくれた。'};
function patronTick(){
 if(!S.p)return;
 S.pt=(S.pt||0)+1;
 if(S.pt%20)return;
 const P=PT[S.p];
 if(!S.pr){S.pr=1;say({p:P.t})}
 P.f();
 const q=PL[S.p];
 if(q){S.L=S.L||{e:0,f:0,s:0,a:0};S.L[q[0]]=(S.L[q[0]]||0)+q[1]}
 if(Math.random()<.3)say({p:MEAL[S.p]});
 if(S.p==='yan'&&S.pat){
  const male=S.pat.sex==='m';
  if(Math.random()<.3){S.L=S.L||{e:0,f:0,s:0,a:0};S.L.e=clamp((S.L.e||0)+2,0,100);S.st=clamp(S.st-6,0,maxSt());S.yanN=(S.yanN||0)+1;say({p:male?S.pat.name+'が夜中に忍び込んできて、朝まで抱きついて離れなかった。':S.pat.name+'が夜這いに来た。朝まで傍を離れなかった。'})}
  const rivals=(S.people||[]).filter(pp=>pp.sex!==(S.sex||'m')&&(pp.aff||0)>=2);
  if(rivals.length&&Math.random()<.35){const v=rivals[0];S.people.splice(S.people.indexOf(v),1);say({p:male?S.pat.name+'が'+v.name+'を追い払った。「僕のものだ」と言い張っている。':S.pat.name+'が'+v.name+'をしっしっと追い払った。「あたしだけ見てればいいの」'})}
 }
 if(S.spouse){
  const dc=(S.p==='mad'||S.p==='yan')?0.3:0.22;
  if(Math.random()<dc){
   S.L=S.L||{e:0,f:0,s:0,a:0};
   ['e','f','s','a'].forEach(k=>{S.L[k]=Math.max(0,(S.L[k]||0)-8)});
   S.st=clamp(S.st-15,0,maxSt());
   S.anger=(S.anger||0)+2;
   const an=S.anger;
   S.p=null;S.pat=null;
   if(an>=3){S.spouse=null;S.anger=0;say({p:'浮気が'+spouseWord()+'にバレた。泣き喚き、物を投げ、近所中に聞こえる声で罵られた挙句、'+spouseWord()+'は出ていった。愛の四種すべてが、粉々に砕けた気がした。'})}
   else say({p:'浮気が'+spouseWord()+'にバレた。けちょんけちょんに言い負かされ、平手が飛んだ。愛の四種すべてが大きく下がった。(怒り '+an+'/3)'});
  }
 }
}
const FUN={
beg:{t:'身寄りのない乞食は、簀巻きにされて焼かれただけだった。',leg:0},
sis:{t:'お姉さんが泣きながら、ささやかな葬式を開いてくれた。',leg:.3},
kind:{t:'男は仲間と酒を酌み交わして送ってくれた。',leg:.3},
mad:{t:'奥様は立派な墓を建てた。誰を送ったのかは、本人にも分からないようだった。',leg:.2},
yan:{t:'少女は亡骸を離そうとしなかった。葬式は何日も延びた。',leg:.1},
dv:{t:'荒れた男は舌打ちして、別の誰かを探しに行った。',leg:.05},
con:{t:'借金の帳消しと引き換えに、共同墓地へ入れられた。',leg:.1},
fro:{t:'盗賊たちは路地裏に埋めて、それきり話題にもしなかった。',leg:.05},
inn:{t:'女将は店を一日休んで、ぶっきらぼうに見送ってくれた。',leg:.3},
herbw:{t:'老婆は薬草を一束添えて、静かに土に還してくれた。',leg:.4},
nun:{t:'修道女たちが祈りの中で見送ってくれた。',leg:.4},
schol:{t:'女学者は、書きかけの論文の余白に名前を書き留めた。',leg:.5},
peddler:{t:'行商人は次の街で、道端に小さな石を積んでくれた。',leg:.2},
sage:{t:'老学者は教え子たちを集め、あなたの学びを講義で語った。',leg:.6},
priest:{t:'神父は鐘を鳴らして見送ってくれた。',leg:.4},
guard:{t:'衛兵たちは簡素ながら礼を尽くして見送ってくれた。',leg:.3}};
function iq(){return known()+(S.study||0)}
function svPay(n){const x=n*(1+Math.min(1,iq()/100));const f=Math.floor(x);return f+(Math.random()<x-f?1:0)}
function sick(k){
 if(k==='風邪'){if(!S.bf[k]){S.bf[k]=4;say({p:'風邪をひいた。しばらく体力が削られる。'})}return}
 S.bf[k]=999;
 if(!S.doom){S.doom=hasTech("antibiotics")?4:hasTech("germ")?3:2;say({p:'『'+k+'』を患った。薬を飲まなければ、次のターン後に終わりが来る。'})}
}
function turn(){
 const b=S.bf;for(const k in b){if(b[k]<900){b[k]--;if(b[k]<=0)delete b[k]}}
 if(b['風邪'])S.st=clamp(S.st-1.5,0,maxSt());
 if(b['栄養'])S.st=clamp(S.st+1.5,0,maxSt());
 if(b['学習']&&Math.random()<.5)hear();
 if(S.hu<=0&&Math.random()<.08)sick('重病');
 if(S.st<=0&&Math.random()<.08)sick('重病');
 if(S.p==='dv'&&Math.random()<.08)sick('深傷');
 if(Math.random()<.015)sick('風邪');
 attract();
 if(S.doom>0){S.doom--;if(S.doom<=0)die()}
}
function aging(){S.ag=(S.ag||0)+1;if(S.ag>=45){S.ag=0;S.age++;S.year=(S.year||1)+1;if(S.year===1800&&S.slaveList&&S.slaveList.length){const freed=S.slaveList.slice();S.slaveList=[];S.slaves=0;freed.forEach(sl=>{S.raised=S.raised||[];if(S.raised.length<20)S.raised.push({name:sl.name,sex:sl.sex,age:sl.age,job:"解放奴隷",traits:sl.traits,aff:2,pt:"kind"})});say({p:"奴隷解放令が出た。あなたの奴隷たちは自由の身になり、恩義ある者は近くに残った。以後、人は金で買えない。"})}if(typeof eraEvent==='function')eraEvent(S.year);if(typeof evolveCulture==='function')evolveCulture();if(S.slaveList)for(const sl of S.slaveList.slice()){sl.age++;if(sl.age===18)slaveAdult(sl)}if(S.conc)S.conc.age=(S.conc.age||25)+1;if(S.spouse){S.spouse.age=(S.spouse.age||30)+1;if(S.spouse.age>60&&Math.random()<(S.spouse.age-60)*0.03){say({p:S.spouse.name+"が亡くなった。死別だ。残されたのは、あなたと子たち。"});S.spouse=null;S.st=clamp(S.st-20,0,maxSt())}}if(S.year>=2000&&!S.y2k){S.y2k=1;say({p:'――西暦2000年。あなたの家系はここまで続いた。今、末裔は'+S.city+'で暮らしている。【到達】'})}if(S.age>=(hasCombo('頑健な家系')?75:65)+(hasTech('medicine')?5:0)+(hasTech('germ')?5:0))die()}}
function funeralOf(){
 if((S.office||0)>=4)return{t:'元老院の議決で、葬列はフォルムを通った。家名は街に刻まれ、市民が頭を垂れた。'};
 if((S.office||0)>=1)return{t:'官職者の葬式が営まれた。同僚と市民が見送った。'};
 if(S.villa||S.order||S.cult||S.firm||(S.land||0)>=2)return{t:'立派な墓が建てられ、葬列には家中の者と知己が連なった。'};
 if(S.spouse||(S.children&&S.children.length)||S.home==='own'||S.home==='big')return{t:'家族に看取られ、温かな葬式で送られた。'};
 if(S.p&&FUN[S.p])return FUN[S.p];
 if((S.money||0)>=100)return{t:'蓄えで小さな墓が用意され、知人が送ってくれた。'};
 return FUN.beg}
function die(){const F=funeralOf();if(S.children&&S.children.length)nextGen('【葬式】'+F.t+' 子が跡を継いだ。');else lineageEnd('【葬式】'+F.t+' しかし跡継ぎはいなかった。')}
function reborn(leg,msg){
 const n=fresh(),ks=Object.keys(S.v).filter(x=>S.v[x]>=3);
 n.gen=S.gen+1;n.rd=Math.floor((S.rd||0)*leg);Object.keys(n.L).forEach(k=>{n.L[k]=Math.floor((S.L[k]||0)*leg)});
 n.log=[{p:msg},{p:leg>0?'目が覚めると、また馬屋の藁の中だった。前の人生で覚えた言葉が、ぼんやりと残っている。':'目が覚めると、また馬屋の藁の中だった。何も覚えていない。最初からだ。'}];
 ks.sort(()=>Math.random()-.5).slice(0,Math.floor(ks.length*leg)).forEach(w=>{n.v[w]=3});
 S=n;mk();render();save();
}

const ARMY_RANKS=["兵士","伍長","百人隊長","軍事護民官","軍団長"];
function armyTick(){if(S.army==null)return;S.at=(S.at||0)+1;if(S.at%20)return;const r=S.army;S.money=(S.money||0)+((r+1)*2)*20;
 if(Math.random()<.05){if(Math.random()<.5){S.money=(S.money||0)+(3)*20;say({p:"戦闘で手柄を立て、戦利品の分け前にあずかった。"})}else{sick("深傷");say({p:"戦闘で傷を負った。軍医に縫ってもらったが、深傷だ。"})}}
 if(!S.armyPromo&&r<4&&Math.random()<.15){S.armyPromo=true;say({p:"軍で昇進の打診が来た。対面パネルで、どう出るか選べる。"})}}
function promoSafe(){if(!S.armyPromo)return;S.armyPromo=false;S.army++;S.fame=(S.fame||0)+1;say({p:"堅実な務めが認められ、"+ARMY_RANKS[S.army]+"に昇進した。"});mk();render();save()}
function promoRisk(){if(!S.armyPromo)return;S.armyPromo=false;if(Math.random()<.5){S.army++;S.fame=(S.fame||0)+4;S.money=(S.money||0)+(1)*200;say({p:"危険な任務で大きな手柄を立て、"+ARMY_RANKS[S.army]+"に昇進した。戦利品の金貨も手に入れた。"})}else{sick("深傷");S.st=clamp(S.st-20,0,maxSt());say({p:"危険な任務で深傷を負い、昇進は見送られた。"})}mk();render();save()}
function cultCap(){const C=S.cult;return C?C.lv*20+(C.branches||0)*30:0}
function pathTick(){S.pt2=(S.pt2||0)+1;if(S.pt2%20)return;
 if(S.order){S.money=(S.money||0)+(S.order.lv*2+Math.floor(S.order.knights/2))*20;if(Math.random()<.1)S.fame=(S.fame||0)+1}
 if(S.cult){const C=S.cult;S.money+=(C.followers);if(Math.random()<.3)S.money=(S.money||0)+(1)*20;if(C.followers<cultCap()&&Math.random()<.2)C.followers++;if(Math.random()<.1){S.L=S.L||{e:0,f:0,s:0,a:0};S.L.a+=1}
  if(C.church){S.money=(S.money||0)+((C.branches||0)+Math.floor(C.followers/20))*20;
   const gp=.03+(C.priests||0)*.012+(C.branches||0)*.008;
   if(Math.random()<gp){const r=Math.random();
    if(r<.4&&(S.land||0)<5){S.land=(S.land||0)+1;say({p:"信者の寄進で、"+templeWord()+"に土地が寄せられた。(土地×"+S.land+")"})}
    else if(r<.65&&(S.rent||0)<3){S.rent=(S.rent||0)+1;say({p:"寄進で貸家が"+templeWord()+"のものになった。(賃貸×"+S.rent+")"})}
    else if(r<.85&&S.firm&&S.firm.lv<10){S.firm.lv++;say({p:templeWord()+"の寄進が事業に回り、規模が大きくなった。(事業Lv"+S.firm.lv+")"})}
    else if(!S.firm&&(C.branches||0)>=2){S.firm={type:3,lv:1,emp:0,skill:0};say({p:templeWord()+"が巡礼者のための宿屋を始めた。事業がひとつ増えた。"})}
    else{S.money=(S.money||0)+(1)*200;say({p:"裕福な信者から大きな寄進があった。(金貨+1)"})}}}}}

function allowanceTick(){S.alt=(S.alt||0)+1;if(S.alt%20)return;if(S.p&&S.pat){const base={mad:8,yan:3,sis:3,kind:4,inn:5,herbw:3,sage:4,schol:5,peddler:4,guard:3,priest:2,nun:1,dv:3,con:4,fro:3}[S.p]||3;const amt=base+Math.floor(S.pat.aff||0);S.money=(S.money||0)+(amt);if(Math.random()<.5)say({p:S.pat.name+"がお小遣いをくれた。(銅貨+"+amt+")"});return}if(S.spouse&&familyRole()==="supported"){const inc=spouseIncome();const amt=4+Math.floor(inc/2);S.money=(S.money||0)+(amt);if(inc>=7&&Math.random()<.15){S.money=(S.money||0)+(1)*20;say({p:spouseWord()+"がお小遣いと、こっそり銀貨をくれた。(銅貨+"+amt+"・銀貨+1)"})}else if(Math.random()<.5)say({p:spouseWord()+"がお小遣いをくれた。(銅貨+"+amt+")"})}}

function yanSpouseTick(){
 if(!S.spouse||!(S.spouse.traits||[]).includes("病的"))return;
 S.yt=(S.yt||0)+1;if(S.yt%20)return;
 const wife=S.spouse.sex==="f";
 if(S.yanPurge!==S.spouse.name){S.yanPurge=S.spouse.name;const sw=wife?"妻":"夫";
  if(S.servantP){say({p:sw+"の"+S.spouse.name+"が使用人の"+S.servantP.name+"を家から追い出した。「この家に余計な人間はいらない」"});S.servantP=null}
  if(S.conc){say({p:sw+"の"+S.spouse.name+"が愛人の"+S.conc.name+"を家から追い出した。"});S.conc=null}
  if(S.slaveList&&S.slaveList.length){S.slaveList.forEach(sl=>{S.raised=S.raised||[];if(S.raised.length<20)S.raised.push({name:sl.name,sex:sl.sex,age:sl.age,traits:sl.traits,job:"解放奴隷"})});S.slaveList=[];S.slaves=0;say({p:sw+"の"+S.spouse.name+"が奴隷たちを解放して家から追い出した。"})}}
 if(wife){
  if(S.servantP&&Math.random()<.4){say({p:"妻が使用人の"+S.servantP.name+"を追い出した。"});S.servantP=null}
  if(S.slaveList&&S.slaveList.length&&Math.random()<.3){const sl=S.slaveList.shift();S.slaves=S.slaveList.length;S.raised=S.raised||[];if(S.raised.length<20)S.raised.push({name:sl.name,sex:sl.sex,age:sl.age,traits:sl.traits,job:"解放奴隷"});say({p:"妻が奴隷の"+sl.name+"を解放して追い出した。"})}
  if(S.children&&S.children.length&&(S.edu||0)<12&&(S.money||0)>=40&&Math.random()<.4){S.money-=40;S.edu=(S.edu||0)+1;say({p:"妻が勝手に子どもを教育に通わせた。「この子のためなの」"})}
 }else{
  S.yanDom=(S.yanDom||0)+1;const lv=Math.min(3,1+Math.floor(S.yanDom/6));
  if(Math.random()<.3)say({p:"夫の"+S.spouse.name+"が「子は多い方がいい」と迫ってくる。"});
  if(S.firm&&Math.random()<.3){const r=Math.random();
   if(r<.4){S.firm.skill=Math.round(((S.firm.skill||0)+0.1)*10)/10;say({p:"夫が事業に口を出した。珍しく、それが当たった。"})}
   else if(r<.7&&(S.money||0)>=20){S.money-=20;say({p:"夫が勝手に事業の金を使い込んだ。支配は年々強くなっている。"})}
   else say({p:"夫が従業員に指図して、現場が混乱した。"})}
  if(lv>=3&&Math.random()<.2)say({p:"夫の支配はいまや家全体に及んでいる。誰も逆らえない。"});
 }
}
