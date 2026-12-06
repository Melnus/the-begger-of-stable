// 時代イベント: その年になると発火する。場所(ゾーン)が合うと実害/恩恵、合わなければ噂として流れる。
const CITYZONE={
"ローマ":["italy","rome","west","empire"],"オスティア":["italy","west","empire"],"カプア":["italy","west","empire"],
"ポンペイ":["italy","pompeii","west","empire"],"ラヴェンナ":["italy","north","west","empire"],"メディオラヌム":["italy","north","west","empire"],
"アテナイ":["east","empire"],"アレクサンドリア":["east","egypt","empire"],"メンフィス":["east","egypt","empire"],
"エルサレム":["east","empire"],"アンティオキア":["east","empire"],"クテシフォン":["east"],
"パータリプトラ":["asia"],"長安":["asia"],"洛陽":["asia"],
"ガリア":["north","west","empire"],"ゲルマニア":["north","empire"],"ブリタニア":["north","britain","west","empire"],
"ヒスパニア":["west","empire"],"エジプト":["east","egypt","empire"],"シリア":["east","empire"],"ギリシア":["east","empire"],
"ヌミディア":["west","empire"],"ダキア":["north","empire"],"小アジア":["east","empire"],"テノティティトラン":["americas"],"クスコ":["americas"],"カホキア":["americas"],"イグルーリク":["americas"],"グアナハニ":["americas"],"マナオス":["americas"],"リュテティア":["north","west","empire","gaul"],"マッティウム":["north","germania"],"カウパング":["north","norse"],"アレラーテ":["north","west","empire","gaul"],"タラッコ":["west","empire"],"ロンディニウム":["north","britain","west","empire"],"キルタ":["west","empire"],"サルミゼゲトゥサ":["north","empire"],"エフェソス":["east","empire"],"バグダード":["east"],"カラコルム":["north"],"トンブクトゥ":["west"],"アンコール":["asia"],"京都":["asia"],"奈良":["asia"],"北方":["north","norse"]};
const EVENTS=[
{y:9,  n:"トイトブルクの戦い", z:["north"], k:"war", t:"ゲルマン人が森でローマ3個軍団を全滅させた。北方は騒然とし、街道は焼かれている。"},
{y:14, n:"アウグストゥス死去", z:["empire"], k:"news", t:"初代皇帝アウグストゥスが死に、ティベリウスが継いだ。帝国の空気が少し変わる。"},
{y:43, n:"ブリタニア侵攻", z:["britain"], k:"war", t:"クラウディウス帝の軍がブリタニアに上陸した。島は戦場になる。"},
{y:64, n:"ローマ大火", z:["rome"], k:"fire", t:"ローマで大火。街の大部分が焼けた。"},
{y:69, n:"四皇帝の年", z:["empire"], k:"war", t:"皇帝が1年で4人替わる内乱の年。各地で軍が動き、街道は危ない。"},
{y:79, n:"ヴェスヴィオ噴火", z:["pompeii"], k:"destroy", t:"ヴェスヴィオ山が噴火し、ポンペイが灰に埋まった。"},
{y:122,n:"ハドリアヌスの長城", z:["britain"], k:"boon", t:"ブリタニア北部に長城が築かれ、国境の守りが固まった。少し安心できる。"},
{y:166,n:"アントニヌスの疫病", z:["empire"], k:"plague", t:"東方から疫病が帝国に広がっている。人混みが危ない。"},
{y:212,n:"全自由人への市民権", z:["empire"], k:"boon", t:"カラカラ帝が帝国の全自由人にローマ市民権を与えた。異邦人でも無名ではなくなる。"},
{y:250,n:"3世紀の危機", z:["empire"], k:"war", t:"皇帝が次々と替わり、国境のあちこちで戦が起きる。物価も跳ね上がる。"},
{y:313,n:"キリスト教の公認", z:["empire"], k:"boon", t:"ミラノ勅令でキリスト教が公認された。教会や修道院が人を拾いやすくなる。"},
{y:330,n:"コンスタンティノープル建設", z:["east"], k:"boon", t:"東方に新しい都コンスタンティノープルが築かれた。東の街々が活気づく。"},
{y:395,n:"帝国の東西分裂", z:["empire"], k:"news", t:"ローマ帝国が東西に分かれた。西と東で運命が分かれていく。"},
{y:410,n:"西ゴート族のローマ略奪", z:["rome"], k:"war", t:"西ゴート族がローマに入り、3日間略奪した。永遠の都も永遠ではない。"},
{y:476,n:"西ローマ帝国滅亡", z:["west"], k:"war", t:"西ローマ皇帝が廃位された。西では帝国の看板が下り、各地の王が実力で治める時代になる。"},
{y:541,n:"ユスティニアヌスの疫病", z:["east","west"], k:"plague", t:"港町から疫病が広がった。人が密集する街ほど危ない。"},
{y:751,n:"タラス河畔の戦い", z:["asia"], k:"news", t:"中央アジアで唐とアッバース朝が衝突した。製紙法が西へ伝わったという噂がある。"},
{y:800,n:"カール大帝の戴冠", z:["west"], k:"news", t:"フランク王カールが皇帝として戴冠した。西に新しい秩序が生まれつつある。"},
{y:1066,n:"ノルマン・コンクエスト", z:["britain"], k:"war", t:"ノルマンディー公ウィリアムがイングランドを征服した。島の言葉と支配者が入れ替わる。"},
{y:1096,n:"第1回十字軍", z:["east"], k:"war", t:"十字軍が東方へ向かった。エルサレム周辺は戦場になる。"},
{y:1204,n:"コンスタンティノープル陥落", z:["east"], k:"war", t:"第4回十字軍がコンスタンティノープルを略奪した。東の都が燃えている。"},
{y:1347,n:"黒死病", z:["west","east","italy","north","britain","egypt"], k:"plague", t:"黒死病が港から広がった。街の3分の1が死ぬとも言われる。"},
{y:1453,n:"コンスタンティノープル陥落(オスマン)", z:["east"], k:"war", t:"オスマン帝国がコンスタンティノープルを落とした。千年の帝国が終わった。"},
{y:1492,n:"コロンブスの大西洋横断", z:["west"], k:"news", t:"コロンブスが大西洋を渡り、新しい土地に着いたという。海の向こうの話が増えていく。"},
{y:1644,n:"明の滅亡", z:["asia"], k:"war", t:"明が滅び、清が中国を治め始めた。都は混乱している。"},
{y:1789,n:"フランス革命", z:["west"], k:"war", t:"パリで革命が起きた。王が捕らえられ、身分の秩序が揺れている。"},
{y:1914,n:"第一次世界大戦", z:["west","east","north","britain","italy","egypt"], k:"war", t:"ヨーロッパ中で大戦が始まった。若い男が次々と戦場へ送られる。"},
{y:1939,n:"第二次世界大戦", z:["west","east","north","britain","italy","egypt","asia"], k:"war", t:"再び世界大戦。空から爆弾が落ちる時代になった。"},
{y:800, n:"カール大帝の戴冠", z:["west","north"], k:"news", t:"フランク王カールが皇帝に戴冠した。西ヨーロッパに新しい秩序が生まれようとしている。"},
{y:1066,n:"ノルマン征服", z:["britain"], k:"war", t:"ノルマンディー公がブリタニアを征服した。島の言葉も支配者も替わっていく。"},
{y:1096,n:"第1回十字軍", z:["east"], k:"war", t:"西方の騎士たちが聖地へ向けて進軍を始めた。東方の街々は戦雲に覆われる。"},
{y:1206,n:"モンゴル帝国の建国", z:["steppe","asia","east"], k:"war", t:"テムジンがモンゴルを統一し、チンギス・カンとなった。草原の向こうで世界が動き始める。"},
{y:1492,n:"大陸への到達", z:["americas"], k:"war", t:"海の向こうから、見たこともない船と人々がやって来た。世界は二度と元には戻らない。"},
{y:1520,n:"天然痘の流行", z:["americas"], k:"plague", t:"新しく来た人々と共に、未知の疫病が広がった。村々が静まり返っていく。"},
{y:1521,n:"テノティティトラン陥落", z:["americas"], k:"war", t:"アステカの都テノティティトランが陥落した。湖の都は新しい支配者の手に落ちた。"},
{y:1533,n:"クスコ陥落", z:["americas"], k:"war", t:"インカの都クスコが陥落した。山の帝国は内乱と外敵に裂かれた。"}];
function inZone(zs){const cz=CITYZONE[S.city]||[];return zs.some(z=>cz.includes(z))}
function eraEvent(year){
 const ev=EVENTS.find(e=>e.y===year);if(!ev)return;
 if(!inZone(ev.z)){say({p:'――歴史('+year+'年):'+ev.n+'。遠い土地の話として、噂だけが届いた。'});return}
 say({p:'――歴史('+year+'年):'+ev.n+'。'+ev.t});
 if(ev.k==="news")return;
 if(ev.k==="boon"){S.money+=(3);say({p:'世の動きが味方して、銅貨を少し拾う機会があった。'})}
 if(ev.k==="fire"){const loss=Math.floor((S.money||0)*.5);S.money-=(loss);S.st=clamp(S.st-15,0,maxSt());say({p:'火事で持ち物の多くを失った。(銅貨-'+loss+')'})}
 if(ev.k==="war"){S.st=clamp(S.st-12,0,maxSt());const loss=Math.floor((S.money||0)*.3);S.money-=(loss);if(Math.random()<.3)sick('深傷');say({p:'戦乱に巻き込まれた。(銅貨-'+loss+')'})}
 if(ev.k==="plague"){if(Math.random()<.5)sick('重病');S.st=clamp(S.st-8,0,maxSt());say({p:'疫病の影が街を覆っている。'})}
 if(ev.k==="destroy"){const loss=S.money||0;S.money=0;S.st=clamp(S.st-25,0,maxSt());const from=S.city;S.city="ローマ";setLang("lat");S.dist=0;if(Math.random()<.4)sick('深傷');say({p:from+'にはもう住めない。すべてを失い、命からがらローマへ逃げた。'})}
}
