const TRAITS=["まぬけ","社交的","努力家","愛情深い","支配的","病的","強迫観念","商才","信仰深い","禁欲的","忍耐強い","短気","酒好き","博識","頑健","虚弱","長命の血","短命の血","器用","不器用","美形","無骨","勇敢","臆病","正直","狡猾","楽天家","陰気","芸術肌","現実主義","冒険好き","家庭的","放浪癖","教育熱心","浪費家","倹約家","多弁","寡黙"];
const CONTRA=[["社交的","対人恐怖"],["禁欲的","放浪癖"],["倹約家","浪費家"],["頑健","虚弱"],["長命の血","短命の血"],["多弁","寡黙"],["正直","狡猾"],["楽天家","陰気"]];
const COMBOS=[
{n:"多産",need:["愛情深い","支配的","病的"],fx:"子を多く授かる(上限7人)。絶えにくい家系になる代わり、資産は子に分散する。"},
{n:"家業拡大",need:["努力家","社交的","商才"],fx:"働く行動の稼ぎが増える。"},
{n:"敬虔な家",need:["信仰深い","禁欲的","忍耐強い"],fx:"修道女・神父に拾われやすくなり、病気の進行が遅れる。"},
{n:"学者の家",need:["博識","教育熱心","努力家"],fx:"考えを整理する効果が上がり、子が博識を受け継ぎやすい。"},
{n:"頑健な家系",need:["頑健","長命の血","家庭的"],fx:"体力の減りが緩やかになり、長生きしやすい。"},
{n:"放浪の家系",need:["冒険好き","放浪癖","勇敢"],fx:"移住と帰国の機会が増えるが、定住しにくい。"}];
const ORIGINS=["ガリア","ゲルマニア","ヒスパニア","エジプト","シリア","ギリシア","ブリタニア","ヌミディア","ダキア","小アジア","北方","草原","アフリカ","インド","インドシナ","日本","北極","北米","メキシコ","カリブ","アンデス","アマゾン"];
const RCITIES=["ローマ","オスティア","カプア","ポンペイ","ラヴェンナ","メディオラヌム"];
const NM={m:["Marcus","Lucius","Gaius","Titus","Quintus","Sextus","Aulus","Decimus","Publius","Gnaeus"],f:["Livia","Julia","Claudia","Aemilia","Cornelia","Valeria","Aurelia","Fausta","Octavia","Drusilla"]};

// 文化: 出身で決まり、時代と土地で細分化する。相続(inh)と成り上がりの場(asm)が文化で変わる。
const CULT={
roman:{n:"ローマ",inh:"roman",asm:"senate"},greek:{n:"ギリシア",inh:"equal",asm:"senate"},
germanic:{n:"ゲルマン",inh:"partible",asm:"thing"},norse:{n:"ノルス",inh:"odal",asm:"thing"},
frankish:{n:"フランク",inh:"partible",asm:"thing"},french:{n:"フランス",inh:"partible",asm:"court"},
german:{n:"ドイツ",inh:"partible",asm:"thing"},danish:{n:"デーン",inh:"odal",asm:"thing"},
italian:{n:"イタリア",inh:"roman",asm:"senate"},spanish:{n:"スペイン",inh:"roman",asm:"court"},
byzantine:{n:"ビザンツ",inh:"equal",asm:"senate"},english:{n:"イングランド",inh:"roman",asm:"court"},
islamic:{n:"イスラム",inh:"faraid",asm:"court"},
nomadic:{n:"遊牧民",inh:"ultimo",asm:"thing"},african:{n:"アフリカ",inh:"matri",asm:"court"},
indian:{n:"インド",inh:"partible",asm:"court"},indochinese:{n:"インドシナ",inh:"equal",asm:"court"},
japanese:{n:"日本",inh:"ie",asm:"court"},
inuit:{n:"イヌイット",inh:"equal",asm:"thing"},plains:{n:"北米平原",inh:"partible",asm:"thing"},
aztec:{n:"アステカ",inh:"ie",asm:"court"},carib:{n:"カリブ",inh:"matri",asm:"thing"},
inca:{n:"インカ",inh:"ie",asm:"court"},amazon:{n:"アマゾン",inh:"matri",asm:"thing"}};
const ORIGIN_CULT={"ガリア":"roman","ゲルマニア":"germanic","ヒスパニア":"roman","エジプト":"greek","シリア":"greek","ギリシア":"greek","ブリタニア":"roman","ヌミディア":"roman","ダキア":"roman","小アジア":"greek","北方":"norse","草原":"nomadic","アフリカ":"african","インド":"indian","インドシナ":"indochinese","日本":"japanese","北極":"inuit","北米":"plains","メキシコ":"aztec","カリブ":"carib","アンデス":"inca","アマゾン":"amazon"};
const CITY_REGION={"ローマ":"italy","オスティア":"italy","カプア":"italy","ポンペイ":"italy","ラヴェンナ":"italy","メディオラヌム":"italy","リュテティア":"gaul","マッティウム":"germania","カウパング":"norse","アレラーテ":"gaul","タラッコ":"hispania","ロンディニウム":"britain","キルタ":"west","サルミゼゲトゥサ":"north","エフェソス":"east","バグダード":"east","カラコルム":"steppe","トンブクトゥ":"africa","アンコール":"asia","京都":"asia","奈良":"asia","アテナイ":"east","アレクサンドリア":"egypt","メンフィス":"egypt","エルサレム":"east","アンティオキア":"east","クテシフォン":"east","パータリプトラ":"asia","長安":"asia","洛陽":"asia","イグルーリク":"americas","カホキア":"americas","テノティティトラン":"americas","グアナハニ":"americas","クスコ":"americas","マナオス":"americas"};
const ORIGIN_REGION={"ガリア":"gaul","ゲルマニア":"germania","ヒスパニア":"hispania","エジプト":"egypt","シリア":"east","ギリシア":"east","ブリタニア":"britain","ヌミディア":"west","ダキア":"north","小アジア":"east","北方":"norse","草原":"steppe","アフリカ":"africa","インド":"asia","インドシナ":"asia","日本":"asia","北極":"americas","北米":"americas","メキシコ":"americas","カリブ":"americas","アンデス":"americas","アマゾン":"americas"};
const TECHS=[
{id:"writing",n:"文字の普及",y:1,cost:3,req:null,d:"研究の進みが速くなる"},
{id:"iron",n:"鉄器の普及",y:1,cost:4,req:null,d:"盗賊退治の勝率+5%"},
{id:"sailing",n:"帆船の改良",y:700,cost:5,req:null,d:"旅の荷物上限+10"},
{id:"compass",n:"羅針盤",y:1100,cost:5,req:"sailing",d:"旅の荷物上限+10"},
{id:"gunpowder",n:"火薬",y:1250,cost:6,req:"iron",d:"盗賊退治の勝率+10%"},
{id:"banking",n:"銀行と簿記",y:1400,cost:6,req:"writing",d:"事業収入+10%"},
{id:"printing",n:"活版印刷",y:1450,cost:7,req:"writing",d:"本が半額、研究の進みが速くなる"},
{id:"medicine",n:"近代医学",y:1550,cost:7,req:null,d:"寿命+5年"},
{id:"steam",n:"蒸気機関",y:1760,cost:9,req:"iron",d:"事業収入+30%"},
{id:"railway",n:"鉄道",y:1830,cost:9,req:"steam",d:"旅の荷物上限+20"},
{id:"germ",n:"細菌論と衛生",y:1860,cost:8,req:"medicine",d:"寿命+5年、重病の進行が遅くなる"},
{id:"electricity",n:"電気",y:1880,cost:10,req:"steam",d:"事業収入+20%"},
{id:"antibiotics",n:"抗生物質",y:1928,cost:9,req:"germ",d:"重病の進行がさらに遅くなる"}];
function hasTech(id){return !!(S.tech&&S.tech.includes(id))}
function availTech(){return TECHS.filter(tk=>(S.year||1)>=tk.y&&!hasTech(tk.id)&&(!tk.req||hasTech(tk.req)))}
function techMult(){let m=1;if(hasTech("banking"))m+=0.1;if(hasTech("steam"))m+=0.3;if(hasTech("electricity"))m+=0.2;return m}
function cargoCap(){return 20+(hasTech("sailing")?10:0)+(hasTech("compass")?10:0)+(hasTech("railway")?20:0)}
function pickTech(i){const av=availTech();const tk=av[i];if(!tk)return;if((S.rp||0)<tk.cost){say({p:"研究が足りない。"});render();save();return}S.rp-=tk.cost;S.tech=S.tech||[];S.tech.push(tk.id);S.techSel=null;say({p:"技術をものにした:"+tk.n+"。"+tk.d+"。"});mk();render();save()}
function cultureOf(){return CULT[S.culture]||CULT.roman}
function templeWord(){const c=S.culture;return c==="islamic"?"モスク":c==="japanese"?"神社":(c==="germanic"||c==="norse"||c==="danish"||c==="indian"||c==="indochinese"||c==="nomadic"||c==="aztec"||c==="inca"||c==="inuit"||c==="plains"||c==="carib"||c==="amazon")?"神殿":"教会"}
function regionOf(){return CITY_REGION[S.city]||ORIGIN_REGION[S.origin]||"italy"}
function evolveCulture(){
 const c=S.culture||"roman",y=S.year||1,r=regionOf();let n=null;
 if(r==="americas"){if(c==="aztec"&&y>=1521)n="spanish";else if(c==="inca"&&y>=1533)n="spanish";else if(c==="carib"&&y>=1560)n="spanish";else if(c==="amazon"&&y>=1600)n="spanish";else if(c==="inuit"&&y>=1721)n="danish";else if(c==="plains"&&y>=1860)n="english"}
 if(!n&&(S.city==="奈良"&&y>=710||S.city==="京都"&&y>=794)&&c!=="japanese")n="japanese";
 else if(S.city==="アンコール"&&y>=802&&c!=="indochinese")n="indochinese";
 else if(S.city==="トンブクトゥ"&&y>=1100&&c!=="african")n="african";
 else if(S.city==="カラコルム"&&y>=1206&&c!=="nomadic")n="nomadic";
 else if(S.city==="パータリプトラ"&&c==="indian"&&y>=1206)n="islamic";
 else if(S.city==="パータリプトラ"&&c!=="indian"&&c!=="islamic"&&y>=320)n="indian";
 if(c==="germanic"){if(r==="gaul"&&y>=481)n="frankish";else if(r==="italy"&&y>=800)n="italian";else if(y>=843)n="german"}
 else if(c==="roman"){if(r==="gaul"&&y>=481)n="frankish";else if(r==="italy"&&y>=800)n="italian";else if(r==="hispania"&&y>=711)n="islamic";else if(r==="britain"&&y>=1000)n="english";else if((r==="east"||r==="egypt")&&y>=476)n="byzantine"}
 else if(c==="greek"&&y>=476)n="byzantine";
 else if(c==="byzantine"&&y>=750&&(r==="egypt"||["アンティオキア","エルサレム","クテシフォン","バグダード"].includes(S.city)))n="islamic";
 else if(c==="islamic"&&r==="hispania"&&y>=1492)n="spanish";
 else if(c==="frankish"&&y>=843)n="french";
 else if(c==="norse"&&y>=1000)n="danish";
 if(n&&n!==c){S.culture=n;say({p:"時代が下り、あなたの家は"+CULT[n].n+"の文化に染まっていった。相続の習わしも、成り上がりの場も変わる。"});if(typeof mk==="function")mk()}
}
function heirOf(){const cs=S.children||[];if(!cs.length)return null;
 const _inh0=cultureOf().inh;
 if(_inh0==="odal"||_inh0==="faraid"||_inh0==="ie"){const son=cs.find(c=>c.sex==="m");if(son)return son}
 if(_inh0==="ultimo"){const sons=cs.filter(c=>c.sex==="m");return sons.length?sons[sons.length-1]:cs[cs.length-1]}
 if(_inh0==="matri"){const d=cs.find(c=>c.sex==="f");if(d)return d}
 return cs[0]}
const NAMES={
greek:{m:["Alexandros","Demetrios","Nikias","Theron","Leon","Miltiades","Kleon","Lysias","Philon","Zenon"],f:["Helena","Aspasia","Chloe","Daphne","Irene","Kallisto","Lydia","Melissa","Phoebe","Xenia"]},
germanic:{m:["Armin","Sigmar","Dietrich","Wulf","Bruno","Otto","Konrad","Heinrich","Friedrich","Ludwig"],f:["Brunhild","Kriemhild","Hildegard","Mathilde","Adelheid","Gisela","Gertrud","Hedwig","Irmgard","Walburga"]},
norse:{m:["Bjorn","Erik","Leif","Olaf","Harald","Sigurd","Gunnar","Ragnar","Thorstein","Einar"],f:["Astrid","Freydis","Gudrid","Sigrid","Ingrid","Helga","Ragnhild","Thora","Yrsa","Aud"]},
frankish:{m:["Clovis","Charles","Pepin","Louis","Lothar","Carloman","Drogo","Grimoald","Arnulf","Childeric"],f:["Clotilde","Bertha","Hildegard","Fastrada","Judith","Gisela","Rotrude","Ermengard","Adela","Begga"]},
french:{m:["Henri","Philippe","Louis","Charles","Jean","Pierre","Guillaume","Robert","Hugues","Etienne"],f:["Marie","Jeanne","Marguerite","Blanche","Isabelle","Catherine","Agnes","Alix","Mathilde","Eleanor"]},
german:{m:["Otto","Heinrich","Friedrich","Konrad","Ludwig","Wilhelm","Karl","Ernst","Rudolf","Albrecht"],f:["Mathilde","Adelheid","Gisela","Hildegard","Kunigunde","Beatrix","Agnes","Gertrud","Hedwig","Irmgard"]},
danish:{m:["Knud","Svend","Harald","Valdemar","Erik","Niels","Absalon","Magnus","Olaf","Christoffer"],f:["Margrete","Ingeborg","Dagmar","Estrid","Thyra","Gunhild","Ragnhild","Sofie","Kirsten","Bodil"]},
italian:{m:["Marco","Giovanni","Lorenzo","Francesco","Alessandro","Matteo","Luca","Andrea","Filippo","Cosimo"],f:["Giulia","Lucrezia","Isabella","Caterina","Beatrice","Francesca","Alessandra","Maria","Elena","Sofia"]},
spanish:{m:["Fernando","Alfonso","Rodrigo","Diego","Gonzalo","Sancho","Pedro","Juan","Garcia","Lope"],f:["Isabel","Maria","Juana","Leonor","Beatriz","Catalina","Teresa","Urraca","Blanca","Elvira"]},
english:{m:["William","Henry","Edward","Richard","John","Robert","Thomas","Geoffrey","Hugh","Walter"],f:["Matilda","Eleanor","Margaret","Alice","Joan","Isabel","Maud","Cecily","Agnes","Emma"]},
nomadic:{m:["Temujin","Batu","Subutai","Jebe","Mongke","Kublai","Berke","Hulagu","Ogedei","Chagatai"],f:["Borte","Sorghaghtani","Khutulun","Mandukhai","Toregene","Chabi","Oghul","Yesui","Alakhai","Checheyigen"]},
african:{m:["Sundiata","Mansa","Askia","Sonni","Shaka","Kofi","Kwame","Jaja","Osei","Idris"],f:["Amina","Nzinga","Yaa","Makeda","Kahina","Abla","Efua","Zuri","Nia","Imani"]},
indian:{m:["Ashoka","Chandragupta","Vikramaditya","Harsha","Samudra","Raja","Arjun","Vijay","Kumar","Dev"],f:["Lakshmi","Indira","Priya","Ananya","Kavita","Meera","Radha","Sita","Asha","Divya"]},
indochinese:{m:["Jayavarman","Suryavarman","Indravarman","Yasovarman","Rajendravarman","Harshavarman","Udayaditya","Dharanindra","Nripatindra","Tribhuvanaditya"],f:["Indradevi","Jayadevi","Kambuja","Soma","Mera","Vijaya","Ratna","Chanda","Malini","Kalyani"]},
japanese:{m:["Yoritomo","Nobunaga","Ieyasu","Hideyoshi","Masamune","Shingen","Kenshin","Yoshitsune","Musashi","Hiroshige"],f:["Murasaki","Sei","Tomoe","Masako","Yodo","Atsuhime","Chacha","Oichi","Kasuga","Matsuko"]},
inuit:{m:["Iqaluk","Nuka","Sirmiq","Tulok","Amaruq","Qillaq","Iggi","Tornaq"],f:["Sedna","Aput","Panik","Nuka","Iggy","Sassuma","Arnaq","Kublu"]},
plains:{m:["Tatanka","Mato","Tashunka","Wicasa","Sunkawakan","Hinhan","Kangi","Wambli"],f:["Winyan","Anpetu","Zintkala","Tacan","Wichapi","Maka","Hoye","Sina"]},
aztec:{m:["Moctezuma","Cuauhtemoc","Itzcoatl","Nezahualcoyotl","Axayacatl","Tizoc","Ahuitzotl","Cuitlahuac"],f:["Atotoztli","Citlali","Yolotli","Malinali","Xochitl","Tlalli","Izel","Nelli"]},
carib:{m:["Kai","Yuma","Tam","Bara","Wai","Oro","Loko","Sere"],f:["Kari","Yara","Mai","Ona","Lari","Bina","Suli","Amana"]},
inca:{m:["Pachacuti","Tupac","Huayna","Atahualpa","Manco","Viracocha","Sinchi","Rumi"],f:["Mamaquilla","Cori","Quilla","Sisa","Awa","Nusta","Kusi","Urpi"]},
amazon:{m:["Aba","Pira","Juma","Kara","Tupa","Arua","Boa","Sama"],f:["Jaci","Iara","Ara","Potira","Maira","Cuna","Aline","Taina"]},
islamic:{m:["Yusuf","Ibrahim","Umar","Ali","Hasan","Husayn","Khalid","Tariq","Salim","Nasir"],f:["Fatima","Aisha","Maryam","Khadija","Layla","Zaynab","Hafsa","Safiyya","Nura","Salma"]},
byzantine:{m:["Konstantinos","Ioannes","Michael","Alexios","Manuel","Andronikos","Isaakios","Theodoros","Georgios","Nikolaos"],f:["Theodora","Irene","Anna","Maria","Zoe","Eudokia","Helena","Sophia","Anastasia","Eirene"]}};
NAMES.roman=NM;
const CITY_EN={"ローマ":"Rome","オスティア":"Ostia","カプア":"Capua","ポンペイ":"Pompeii","ラヴェンナ":"Ravenna","メディオラヌム":"Mediolanum","リュテティア":"Lutetia","マッティウム":"Mattium","カウパング":"Kaupang","アレラーテ":"Arelate","タラッコ":"Tarraco","ロンディニウム":"Londinium","キルタ":"Cirta","サルミゼゲトゥサ":"Sarmizegetusa","エフェソス":"Ephesus","バグダード":"Baghdad","カラコルム":"Karakorum","トンブクトゥ":"Timbuktu","アンコール":"Angkor","京都":"Kyoto","奈良":"Nara","草原":"the Steppe","アフリカ":"Africa","インド":"India","インドシナ":"Indochina","日本":"Japan","北極":"the Arctic","北米":"North America","メキシコ":"Mexico","カリブ":"the Caribbean","アンデス":"the Andes","アマゾン":"the Amazon","イグルーリク":"Igloolik","カホキア":"Cahokia","テノティティトラン":"Tenochtitlan","グアナハニ":"Guanahani","クスコ":"Cusco","マナオス":"Manaus","アテナイ":"Athens","アレクサンドリア":"Alexandria","メンフィス":"Memphis","エルサレム":"Jerusalem","アンティオキア":"Antioch","クテシフォン":"Ctesiphon","パータリプトラ":"Pataliputra","長安":"Chang'an","洛陽":"Luoyang","ガリア":"Gaul","ゲルマニア":"Germania","ヒスパニア":"Hispania","エジプト":"Egypt","シリア":"Syria","ギリシア":"Greece","ブリタニア":"Britannia","ヌミディア":"Numidia","ダキア":"Dacia","小アジア":"Asia Minor","北方":"the North"};
function cityName(c){if(S&&S.ui==="en"&&CITY_EN[c])return CITY_EN[c];return c}
const CULT_EN={"ローマ":"Roman","ギリシア":"Greek","ゲルマン":"Germanic","ノルス":"Norse","フランク":"Frankish","フランス":"French","ドイツ":"German","デーン":"Danish","イタリア":"Italian","スペイン":"Spanish","ビザンツ":"Byzantine","イングランド":"English","イスラム":"Islamic","遊牧民":"Nomadic","アフリカ":"African","インド":"Indian","インドシナ":"Indochinese","日本":"Japanese"};
const GENS_EN={"ネツィリク":"Netsilik","イグルリク":"Iglulik","カリブー":"Caribou","銅の民":"Copper People","北極の民":"Arctic People","シャイアン":"Cheyenne","クロウ":"Crow","ポーニー":"Pawnee","アラパホ":"Arapaho","ブラックフット":"Blackfoot","テスココ":"Texcoco","トラコパン":"Tlacopan","アスカポツァルコ":"Azcapotzalco","チョルラ":"Cholula","トラスカラ":"Tlaxcala","タイノ":"Taino","アラワク":"Arawak","ガリフナ":"Garifuna","ワラオ":"Warao","ロコノ":"Lokono","チャンカ":"Chanka","チムー":"Chimu","コヤ":"Qulla","アイマラ":"Aymara","ワンカ":"Wanka","トゥピ":"Tupi","グアラニ":"Guarani","ジェ":"Ge","カリリ":"Kariri","ムンドゥルク":"Munduruku","アマル":"Amal","バルティ":"Balti","ハスディング":"Hasding","アギロルフィング":"Agilolfing","グレウング":"Greuthung","イングリング":"Yngling","スキョルドゥング":"Skjoldung","ハルヴダン":"Halvdan","ラグナル":"Ragnar","シグルズ":"Sigurd","メロヴィング":"Merovingian","カロリング":"Carolingian","ロベール":"Robert","カペー":"Capet","ヴァロワ":"Valois","ブルボン":"Bourbon","アンジュー":"Anjou","ザクセン":"Saxon","フランケン":"Franconian","バイエルン":"Bavarian","シュヴァーベン":"Swabian","ロートリンゲン":"Lotharingian","クニート":"Knut","エストリズ":"Estrid","アブサロン":"Absalon","コムネノス":"Komnenos","ドゥーカス":"Doukas","パレオロゴス":"Palaiologos","カンタクゼノス":"Kantakouzenos","メディチ":"Medici","ボルジア":"Borgia","スフォルツァ":"Sforza","エステ":"Este","トラスタマラ":"Trastamara","アルバ":"Alba","メディナ":"Medina","グスマン":"Guzman","プランタジネット":"Plantagenet","ランカスター":"Lancaster","ヨーク":"York","テューダー":"Tudor","コルネリウス":"Cornelius","ユリウス":"Julius","アエミリウス":"Aemilius","クラウディウス":"Claudius","ファビウス":"Fabius","ウァレリウス":"Valerius","ポンペイウス":"Pompeius","アントニウス":"Antonius","カッシウス":"Cassius","ブルトゥス":"Brutus","ウマイヤ":"Umayyad","アッバース":"Abbasid","ファーティマ":"Fatimid","アイユーブ":"Ayyubid","マムルーク":"Mamluk","ボルジギン":"Borjigin","ケレイト":"Keraite","ナイマン":"Naiman","メルキト":"Merkit","タタール":"Tatar","マリ":"Mali","ソンガイ":"Songhai","ガーナ":"Ghana","アシャンティ":"Ashanti","ヨルバ":"Yoruba","マウリヤ":"Maurya","グプタ":"Gupta","チョーラ":"Chola","ヴィジャヤナガラ":"Vijayanagara","ムガル":"Mughal","アンコール":"Angkor","チャンパ":"Champa","大越":"Dai Viet","アユタヤ":"Ayutthaya","パガン":"Bagan","源氏":"Minamoto","平家":"Taira","北条":"Hojo","徳川":"Tokugawa","織田":"Oda"};
const TITLE_EN={"クァエストル":"quaestor","アエディリス":"aedile","プラエトル":"praetor","コンスル":"consul","元老院議員":"senator","自由民":"free man","長老":"elder","大首長":"high chieftain","首長":"chieftain","従士団":"retinue","従士":"retainer","騎士団":"knightly order","騎士":"knight","男爵":"baron","伯爵":"count","公爵":"duke"};
function subNames(s){if(!S||S.ui!=="en")return s;let out=String(s);
for(const k in CULT_EN){out=out.split(k+" culture").join(CULT_EN[k]+" culture");out=out.split(k+" custom").join(CULT_EN[k]+" custom")}
for(const k in GENS_EN)out=out.split(k).join(GENS_EN[k]);
for(const k in TITLE_EN)out=out.split(k).join(TITLE_EN[k]);
for(const k in CITY_EN)out=out.split(k).join(CITY_EN[k]);
return out}
const JOBS=["厩務員","市場の売り子","パン職人","荷運び","衛兵","薬草売り","写本工","漁師","農夫","鍛冶屋","行商人","教師"];
function genName(o,sex){let pool=NAMES[o]||NAMES[ORIGIN_CULT[o]]||NAMES[(typeof S!=="undefined"&&S&&S.culture)||"roman"]||NM;const p=pool[sex]||pool.m;return p[Math.floor(Math.random()*p.length)]}
function pickTraits(n,avoid){const out=[];let guard=0;while(out.length<n&&guard++<200){const t=TRAITS[Math.floor(Math.random()*TRAITS.length)];if(out.includes(t))continue;if(avoid&&CONTRA.some(c=>(c[0]===t&&out.includes(c[1]))||(c[1]===t&&out.includes(c[0]))))continue;out.push(t)}return out}
const PTF=["sis","mad","yan","inn","herbw","nun","schol"],PTM=["kind","dv","con","fro","peddler","sage","priest","guard"];
function genPerson(){const sex=Math.random()<.5?"m":"f";const pool=sex==="f"?PTF:PTM;return{name:genName(S?S.origin:null,sex),sex:sex,age:18+Math.floor(Math.random()*25),job:JOBS[Math.floor(Math.random()*JOBS.length)],traits:pickTraits(3,true),aff:0,pt:pool[Math.floor(Math.random()*pool.length)]}}
function selP(){if(S.rsel!=null&&S.raised&&S.raised[S.rsel])return S.raised[S.rsel];if(!S.people||!S.people.length)return null;S.sel=Math.max(0,Math.min(S.sel||0,S.people.length-1));return S.people[S.sel]}
function faceHtml(){
 if(S.market&&S.market.list&&S.market.list.length){const M=S.market;const head=M.kind==="servant"?"使用人の候補:":M.kind==="young"?"奴隷市場(少年少女):":M.kind==="adopt"?"養子の候補:":"奴隷市場:";return "<p>"+t(head)+"</p>"+M.list.map((c,i)=>'<button onclick="pickMarket('+i+')">'+c.name+"("+c.age+t("歳")+"・"+t(c.sex==="f"?"女":"男")+t("、特徴:")+c.traits.map(t).join(", ")+") / "+(M.kind==="young"?(t("銀貨")+c.price):M.kind==="servant"?t("金貨1"):M.kind==="adopt"?t("銀貨5"):t("金貨2"))+"</button>").join("")+'<button onclick="declineMarket()">'+t("買うのをやめる")+"</button>"}
 if(S.colony&&S.colony.state==="envoy")return "<p>"+t("近くの大国の使者が来た。「我が王の軍門に下れ」。どうする？")+"</p>"+'<button onclick="submitPower()">'+t("軍門に下る(属国になる)")+"</button>"+'<button onclick="resistPower()">'+t("討伐を受ける(独立を守る)")+"</button>";
  if(S.techSel){const av=availTech();return "<p>"+t("どの技術を学ぶ？（研究")+(S.rp||0)+")</p>"+av.map((tk,i)=>'<button onclick="pickTech('+i+')">'+t(tk.n)+" ("+t("研究")+tk.cost+") ― "+t(tk.d)+"</button>").join("")+'<button onclick="cancelTech()">'+t("やめる")+"</button>"}  if(S.firmSel)return "<p>"+t("どんな事業を起こす？（銀貨5は支払い済み）")+"</p>"+FIRMS.map((f,i)=>'<button onclick="pickFirm('+i+')">'+t(f.n)+" ― "+t(f.d)+"</button>").join("");
 if(S.hire)return "<p>"+t("従業員の候補:")+"</p>"+S.hire.map((c,i)=>'<button onclick="pickHire('+i+')">'+c.name+"("+t(c.kind)+t("、特徴:")+c.traits.map(t).join(", ")+(c.cost?" / "+t("雇い入れ銀貨")+c.cost:"")+")</button>").join("")+'<button onclick="declineHire()">'+t("雇わない")+"</button>";
 if(S.armyPromo)return "<p>"+t("軍で昇進の打診が来ている:")+"</p>"+'<button onclick="promoSafe()">'+t("堅実に務めて昇進する")+"</button>"+'<button onclick="promoRisk()">'+t("危険な任務で手柄を狙う")+"</button>";
 if(S.trip)return "<p>"+t("旅の行き先を選ぶ（家は ")+cityName(S.city)+t(" に残る）")+"</p>"+S.trip.map((w,i)=>'<button onclick="pickTrip('+i+')">'+cityName(w.n)+"("+langName(w.lang)+")</button>").join("")+'<button onclick="cancelTrip()">'+t("やめる")+"</button>";
 if(S.away){const AW=S.away;let h="<p><b>"+cityName(AW.city)+"</b>"+t("に滞在中。言葉は")+langName(AW.lang)+t("。市場の相場:")+"</p>";GOODS.forEach((g,i)=>{h+='<button onclick="buyGood('+i+')">'+t(g.n)+t("を買う (現地")+priceOf(AW.city,g)+t(" / 家なら")+priceOf(AW.home,g)+")</button>"});h+="<p>"+t("荷物 ")+goodsCount()+"/20</p>"+'<button onclick="goHome()">'+t("帰宅する")+"</button>";return h}
 if(S.deal){const D=S.deal;let tx="";if(D.kind==="trade")tx=t(spouseWord())+t("の知人の商人が、取引を持ちかけてきた。銀貨")+D.amt+t("を預ければ、増えて戻るかもしれない。");else if(D.kind==="intro")tx=t(spouseWord())+t("のツテで、有力者への紹介話が来た。");else if(D.kind==="bulk")tx=t(spouseWord())+t("の知人の問屋が、荷を安く分けてくれるという。(銅貨10で荷物+5)");else if(D.kind==="engage")tx=t(spouseWord())+t("のツテで、")+D.child+t("への縁談が来た。相手は")+D.partner+"("+(D.tier==="rival"?(S.ui==="en"?"the rival "+subNames(D.from.slice(3,-1))+" house":D.from):t(D.from))+")。";return "<p>"+tx+"</p>"+'<button onclick="acceptDeal()">'+t("受ける")+'</button>'+'<button onclick="declineDeal()">'+t("断る")+'</button>'}
 if(S.meet&&S.meet.length)return "<p>"+t("広場の人たち:")+"</p>"+S.meet.map((c,i)=>'<button onclick="pickMeet('+i+')">'+c.name+"("+c.age+t("歳")+"・"+t(c.job)+t("、特徴:")+c.traits.map(t).join(", ")+")</button>").join("")+'<button onclick="declineMeet()">'+t("誰にも声をかけない")+"</button>";
 if(S.cand&&S.cand.length)return "<p>"+t("頼る候補:")+"</p>"+S.cand.map((c,i)=>'<button onclick="pickCand('+i+')">'+(i===(S.csel||0)?"▶":"")+c.name+"("+c.age+t("歳")+"・"+t(c.job)+t("、特徴:")+c.traits.map(t).join(", ")+")</button>").join("")+'<button onclick="declineCand()">'+t("候補を断る")+"</button>";
 if(S.pat)return "<p><b>"+S.pat.name+"</b>("+S.pat.age+t("歳")+"・"+t(S.pat.job)+t("、特徴:")+(S.pat.traits||[]).map(t).join(", ")+") / "+t("好感度 ")+(S.pat.aff||0)+"/3</p>"+(S.spouse?"<p>"+t(spouseWord())+t("には内緒の関係だ。")+"</p>":"")+"<p>"+t(PT[S.p].t)+"</p>";
 if(S.spouse)return "<p><b>"+S.spouse.name+"</b>("+(S.spouse.age||"?")+t("歳")+"・"+t(S.spouse.job)+t("、特徴:")+(S.spouse.traits||[]).map(t).join(", ")+") / "+t("家計:")+(t(ROLE_L[familyRole()]||""))+"</p>";
 if((S.people&&S.people.length)||(S.raised&&S.raised.length)){let h="";if(S.people&&S.people.length)h+="<p>"+t("出会った人 ")+S.people.length+"/12</p>"+S.people.map((pp,ix)=>'<button onclick="pickPerson('+ix+')">'+(ix===(S.sel||0)&&S.rsel==null?"▶":"")+pp.name+"("+pp.age+t("歳")+"・"+t(pp.job)+")</button>").join("");if(S.raised&&S.raised.length)h+="<p>"+t("育てた人 ")+S.raised.length+t("人")+"</p>"+S.raised.map((pp,ix)=>'<button onclick="pickRaised('+ix+')">'+(S.rsel===ix?"▶":"")+pp.name+"("+pp.age+t("歳")+"・"+t(pp.job)+")</button>").join("");const pp=selP();if(pp)h+="<p><b>"+pp.name+"</b>"+t("、特徴:")+pp.traits.map(t).join(", ")+" / "+t("好感度 ")+(pp.aff||0)+"/3</p>";return h}
 return "<p>"+t("今は一人だ。")+"</p>"}
function genSlave(young){const sex=Math.random()<.5?"m":"f";return{name:genName(null,sex),sex:sex,age:young?8+Math.floor(Math.random()*6):18+Math.floor(Math.random()*23),traits:pickTraits(2,true),care:0,price:young?8+Math.floor(Math.random()*5):2}}
function genServant(){return{name:genName(null,"f"),sex:"f",age:19+Math.floor(Math.random()*14),traits:pickTraits(2,true),price:1}}
function pickMarket(i){const M=S.market;if(!M||!M.list[i])return;const c=M.list[i];
 if(M.kind==="adopt"){if((S.money||0)<100){say({p:"銀貨が足りない。"});return}S.money-=(5)*20;if(c.src==="raised")S.raised.splice(c.ix,1);else if(c.src==="people"){S.people.splice(c.ix,1);if(S.sel!=null&&S.sel>=S.people.length)S.sel=null}S.children=S.children||[];S.children.push({name:c.name,sex:c.sex,bornYear:S.year-(c.age||18),traits:c.traits,adopted:true});S.market=null;say({p:c.name+"を養子に迎えた。神殿で儀式を済ませ、今日からあなたの家の子だ。"});mk();render();save();return}
 if(M.kind==="servant"){if((S.money||0)<200){say({p:"金貨が足りない。"});return}S.money-=200;S.servant=true;S.servantP={name:c.name,sex:"f",age:c.age,traits:c.traits};S.market=null;say({p:"使用人として"+c.name+"を雇った。食事の支度や掃除を引き受けてくれる。"});mk();render();save();return}
 if(M.kind==="young"){if((S.money||0)<c.price*20){say({p:"銀貨が足りない。"});return}S.money-=(c.price)*20}
 else{if((S.money||0)<400){say({p:"金貨が足りない。"});return}S.money-=(2)*200}
 S.slaveList=S.slaveList||[];S.slaveList.push({name:c.name,sex:c.sex,age:c.age,traits:c.traits,care:0});S.slaves=S.slaveList.length;S.market=null;say({p:c.name+"を買った。明日から働いてもらう。"});mk();render();save()}
function declineMarket(){S.market=null;say({p:"今日はやめておいた。"});mk();render();save()}
function pickMeet(i){const c=S.meet&&S.meet[i];if(!c)return;S.meet=null;if((S.people||[]).length<12){S.people.push(c);S.sel=S.people.length-1;say({p:c.name+"と知り合った。(出会った人 "+S.people.length+"/12)"})}mk();render();save()}
function declineMeet(){S.meet=null;say({p:"今日は誰にも声をかけなかった。"});mk();render();save()}
function pickCand(i){const c=S.cand&&S.cand[i];if(!c)return;S.csel=i;S.p=c.pt;S.pt=0;S.pr=0;S.pat=c;S.cand=null;say({p:c.name+"についていくことにした。"});mk();render();save()}
function declineCand(){S.cand=null;say({p:"声をかけてくれそうだったが、やめておいた。"});mk();render();save()}
function pickPerson(i){if(S.people&&S.people[i]){S.sel=i;S.rsel=null;mk();render();save()}}
function pickRaised(i){if(S.raised&&S.raised[i]){S.rsel=i;mk();render();save()}}
function raisedHtml(){if(!S.raised||!S.raised.length)return "";return "<p>"+t("育てた人:")+S.raised.map(pp=>pp.name+"("+pp.age+t("歳")+"・"+t(pp.job)+t("、特徴:")+pp.traits.map(t).join(", ")+")").join(" / ")+"</p>"}
function concHtml(){if(!S.conc)return "";return "<p>"+t("妾:")+S.conc.name+"("+(S.conc.age||"?")+t("歳")+"、"+(S.conc.traits||[]).map(t).join(", ")+")</p>"}
function peopleHtml(){if(!S.people||!S.people.length)return t("出会った人はいない");return t("出会った人 ")+S.people.length+"/12:"+S.people.map((pp,i)=>(i===(S.sel||0)?"▶":"")+pp.name+"("+pp.age+t("歳")+"・"+t(pp.job)+t("、特徴:")+pp.traits.map(t).join(", ")+t("、好感度 ")+(pp.aff||0)+"/3)").join(" / ")}
function coupleTraits(){const a=(S.traits||[]).slice();if(S.spouse)S.spouse.traits.forEach(t=>{if(!a.includes(t))a.push(t)});return a}
function activeCombos(){const ct=coupleTraits();return COMBOS.filter(c=>c.need.every(t=>ct.includes(t)))}
function hasCombo(n){return activeCombos().some(c=>c.n===n)}
function maxKids(){return hasCombo("多産")?7:3}
function partnerAge(){const P=S.spouse||S.conc;return P?(P.age||30):99}
function motherAge(){return S.sex==="f"?S.age:partnerAge()}
function fatherAge(){return S.sex==="f"?partnerAge():S.age}
function fertile(){const P=S.spouse||S.conc;if(!P)return false;return motherAge()<=45&&fatherAge()<=60}
function conceive(){const ma=motherAge();const yan=S.spouse&&(S.spouse.traits||[]).includes('病的');if(ma<=35)return true;if(ma<=40)return Math.random()<(yan?.9:.7);return Math.random()<(yan?.65:.4)}
function makeChild(){const dad=S.sex==="f"?S.spouse:null,mom=S.sex==="f"?null:S.spouse;const pt=(S.traits||[]),st=(S.spouse||S.conc||{traits:pt}).traits;const pool=pt.concat(st);const tr=[];tr.push(pt[Math.floor(Math.random()*pt.length)]);const t2=st[Math.floor(Math.random()*st.length)];if(!tr.includes(t2))tr.push(t2);while(tr.length<3){const t=pool[Math.floor(Math.random()*pool.length)];if(!tr.includes(t))tr.push(t)}if(Math.random()<.12){tr[Math.floor(Math.random()*3)]=TRAITS[Math.floor(Math.random()*TRAITS.length)];say({p:'その子には、両親のどちらにもない特徴が現れた。(突然変異)'})}const sex=Math.random()<.5?"m":"f";const ch={name:genName(S.culture||S.origin,sex),sex:sex,traits:tr,bornYear:S.year};S.children.push(ch);say({p:'子が生まれた。'+ch.name+'、特徴は'+tr.join('、')+'。'+(S.children.length===1?'これで家系は絶えずに済む。':'子は'+S.children.length+'人になった。')})}
function gradeOf(){const w=(S.money||0)+iq()*2;return w>=300?"S":w>=180?"A":w>=100?"B":w>=50?"C":w>=20?"D":"E"}
function nextGen(msg){migrateMoney(S);const heir=heirOf()||S.children[0];const g=gradeOf();const lin=(S.lineage||[]).concat([{gen:S.gen,name:S.pname,from:S.year-(S.age-20),to:S.year,traits:(S.traits||[]).join('、'),grade:g,place:S.settled||S.city}]);const leg=S.spouse?.4:.15;const n=fresh();n.gen=S.gen+1;n.year=S.year;n.lineage=lin;n.pname=heir.name;n.sex=heir.sex||"m";n.traits=heir.traits;n.age=Math.max(18,Math.min(40,S.year-heir.bornYear||20));n.city=S.settled||S.city;n.origin=S.origin;n.culture=S.culture||ORIGIN_CULT[S.origin]||"roman";n.house=S.house||pickHouse(n.culture);n.y2k=S.y2k||0;n.tech=S.tech||[];n.farm=S.farm||0;n.colony=S.colony||null;if(S.settled)n.city=S.settled;const _inh=(S.culture==="french"&&(S.year||1)>=1200)?"roman":cultureOf().inh;
let _pool={roman:.6,equal:.8,partible:.9,odal:.4,faraid:.75,ultimo:.5,matri:.7,ie:.4}[_inh]||.6;if(hasCombo("多産"))_pool*=.5;
const _sons=S.children.filter(c=>c.sex==="m").length;
const _div=_inh==="partible"?Math.max(1,_sons):Math.max(1,S.children.length);
const _tot=(S.money||0);
n.money=_inh==="faraid"?Math.floor(_tot*_pool*(heir.sex==="m"?2:1)/Math.max(1,_sons*2+(S.children.length-_sons)))+3:Math.floor(_tot*_pool/_div)+3;if(S.slaves)n.money+=S.slaves*8;n.home=(S.home==="own"||S.home==="big")?S.home:null;n.ui=S.ui||"en";n.furn=n.home?(S.furn||0):0;n.land=S.land||0;n.rent=S.rent||0;n.villa=S.villa||0;
if(_inh==="partible"&&_div>1){n.land=Math.floor(n.land/_div);n.rent=Math.floor(n.rent/_div)}
else if((_inh==="equal"||_inh==="faraid"||_inh==="matri")&&S.children.length>1){n.land=Math.ceil(n.land/S.children.length);n.rent=Math.ceil(n.rent/S.children.length)}
const _flv=S.firm?(_inh==="partible"&&_div>1?Math.max(1,Math.floor(S.firm.lv/_div)):(_inh==="equal"||_inh==="faraid"||_inh==="matri")&&S.children.length>1?Math.max(1,Math.ceil(S.firm.lv/S.children.length)):S.firm.lv):0;
n.firm=S.firm?{type:S.firm.type,lv:_flv,emp:Math.floor(S.firm.emp/2),skill:Math.round((S.firm.skill||0)/2*10)/10}:null;n.order=S.order||null;n.cult=S.cult||null;n.rival=S.rival?{name:S.rival.name,fame:Math.max(3,Math.round((S.rival.fame||5)*.8)),wealth:S.rival.wealth||2,grudge:Math.max(0,(S.rival.grudge||0)-1),ally:false}:null;n.fame=Math.floor((S.fame||0)*.3);n.study=(S.edu||0)*5;n.job=hasCombo("家業拡大")?(S.job||"物乞い"):"物乞い";const tgt=S.settled?(ORIGIN_LANG[S.origin]||'lat'):(S.lang||'lat');const ks=tgt===(S.lang||'lat')?Object.keys(S.v).filter(x=>S.v[x]>=3):[];ks.sort(()=>Math.random()-.5).slice(0,Math.floor(ks.length*leg)).forEach(w=>{n.v[w]=3});n.lang=tgt;n.log=[{p:msg}];if(_inh!=="roman"&&S.children.length>1)n.log.push({p:_inh==="partible"?'相続は'+cultureOf().n+'の習わしに従い、財産は息子たちで分けられた。':_inh==="odal"?'相続はオーダルの習わしに従い、土地と家は長男が継いだ。':_inh==="faraid"?'相続は法定相続分の習わしに従い、息子は娘の二倍の分け前を受けた。':_inh==="ultimo"?'相続は末子相続の習わしに従い、炉と家畜は末の息子が継いだ。':_inh==="matri"?'相続は母系の習わしに従い、家は長女が継いだ。':_inh==="ie"?'相続は家督の習わしに従い、家は長男が継いだ。':'相続は均分の習わしに従い、財産は子らで分けられた。'});n.log.push({p:'――第'+n.gen+'世代。'+heir.name+'として生まれた。父または母は、先代のあなただ。故郷は'+n.city+'。西暦'+n.year+'年、2000年まであと'+(2000-n.year)+'年。特徴は、'+heir.traits.join('、')+'。'});S=n;applyLang(tgt);mk();render();save()}
function lineageEnd(msg){const g=gradeOf();const yrs=S.year;const gens=S.gen;const n=fresh();n.log=[{p:msg},{p:'家系は絶えた。西暦'+yrs+'年、第'+gens+'世代、最終グレード '+g+'。2000年には届かなかった。――最初からやり直し。'}];S=n;mk();render();save()}

const FIRMS=[{n:"葡萄酒醸造所",sv:2,c:0,d:"銀貨2/Lv。荘園があると収入1.5倍"},{n:"織物工房",sv:2,c:4,d:"銀貨2/Lv+銅貨4/Lv"},{n:"油と香辛料の商会",sv:3,c:0,d:"銀貨3/Lv。旅の荷物が家で3割高く売れる"},{n:"宿屋",sv:2,c:0,d:"銀貨2/Lv。名声が少しずつ上がる"},{n:"パン焼き工房",sv:1,c:8,d:"銀貨1/Lv+銅貨8/Lv。土地2以上で銅貨1.5倍"}];
function pickFirm(i){if(!FIRMS[i])return;S.firm={type:i,lv:1,emp:0,skill:0};S.firmSel=null;say({p:FIRMS[i].n+"を興した。自分の事業だ。従業員を雇い、拡大すれば、代を越えて育てていける。"});mk();render();save()}
function genHire(){const list=[];const ri=(S.raised||[]).findIndex(p=>["解放奴隷","独立した子","事業家"].includes(p.job));if(ri>=0)list.push({src:"raised",ix:ri,name:S.raised[ri].name,traits:S.raised[ri].traits,cost:0,kind:"育てた人"});const pi=(S.people||[]).findIndex(p=>(p.aff||0)>=1);if(pi>=0)list.push({src:"people",ix:pi,name:S.people[pi].name,traits:S.people[pi].traits,cost:0,kind:"知人"});let guard=0;while(list.length<3&&guard++<20){const sex=Math.random()<.5?"m":"f";list.push({src:"new",name:genName(null,sex),traits:pickTraits(2,true),cost:3,kind:"自由市民"})}return list}
function pickHire(i){const c=S.hire&&S.hire[i];if(!c||!S.firm)return;if(c.cost&&(S.money||0)<c.cost*20){say({p:"雇い入れの銀貨が足りない。"});render();save();return}if(c.cost)S.money-=(c.cost)*20;if(c.src==="raised"){S.raised.splice(c.ix,1);S.rsel=null}else if(c.src==="people"){S.people.splice(c.ix,1);if((S.sel||0)>=S.people.length)S.sel=0}S.hire=null;const F=S.firm;F.emp++;let sk=0;c.traits.forEach(t2=>{if(t2==="商才"||t2==="努力家")sk+=0.2});F.skill=Math.round(((F.skill||0)+sk)*10)/10;say({p:c.name+"を事業に雇った。(従業員 "+F.emp+"人)"});mk();render();save()}
function declineHire(){S.hire=null;mk();render();save()}

const GENS=["コルネリウス","ユリウス","アエミリウス","クラウディウス","ファビウス","ウァレリウス","ポンペイウス","アントニウス","カッシウス","ブルトゥス"];
const WEALTHWORD=["貧しい","細々と","相応に","裕福","豪商","大豪族"];

const RIVAL_NAMES={germanic:["アマル","バルティ","ハスディング","アギロルフィング","グレウング"],norse:["イングリング","スキョルドゥング","ハルヴダン","ラグナル","シグルズ"],frankish:["メロヴィング","カロリング","ロベール","アギロルフィング"],french:["カペー","ヴァロワ","ブルボン","アンジュー"],german:["ザクセン","フランケン","バイエルン","シュヴァーベン","ロートリンゲン"],danish:["スキョルドゥング","クニート","エストリズ","アブサロン"],greek:["コムネノス","ドゥーカス","パレオロゴス","カンタクゼノス"],byzantine:["コムネノス","ドゥーカス","パレオロゴス","カンタクゼノス"],italian:["メディチ","ボルジア","スフォルツァ","エステ"],spanish:["トラスタマラ","アルバ","メディナ","グスマン"],english:["プランタジネット","ランカスター","ヨーク","テューダー"],islamic:["ウマイヤ","アッバース","ファーティマ","アイユーブ","マムルーク"],nomadic:["ボルジギン","ケレイト","ナイマン","メルキト","タタール"],african:["マリ","ソンガイ","ガーナ","アシャンティ","ヨルバ"],indian:["マウリヤ","グプタ","チョーラ","ヴィジャヤナガラ","ムガル"],indochinese:["アンコール","チャンパ","大越","アユタヤ","パガン"],japanese:["源氏","平家","北条","徳川","織田"],inuit:["ネツィリク","イグルリク","カリブー","銅の民","北極の民"],plains:["シャイアン","クロウ","ポーニー","アラパホ","ブラックフット"],aztec:["テスココ","トラコパン","アスカポツァルコ","チョルラ","トラスカラ"],carib:["タイノ","アラワク","ガリフナ","ワラオ","ロコノ"],inca:["チャンカ","チムー","コヤ","アイマラ","ワンカ"],amazon:["トゥピ","グアラニ","ジェ","カリリ","ムンドゥルク"]};
const ORIGIN_TOWN={"ガリア":"アレラーテ","ゲルマニア":"マッティウム","ヒスパニア":"タラッコ","エジプト":"メンフィス","シリア":"アンティオキア","ギリシア":"アテナイ","ブリタニア":"ロンディニウム","ヌミディア":"キルタ","ダキア":"サルミゼゲトゥサ","小アジア":"エフェソス","北方":"カウパング","草原":"カラコルム","アフリカ":"トンブクトゥ","インド":"パータリプトラ","インドシナ":"アンコール","日本":"奈良","北極":"イグルーリク","北米":"カホキア","メキシコ":"テノティティトラン","カリブ":"グアナハニ","アンデス":"クスコ","アマゾン":"マナオス"};
function pickHouse(culture){const pool=RIVAL_NAMES[culture]||GENS;return pool[Math.floor(Math.random()*pool.length)]}
function houseLabel(){if(!S.house)return "";const suf=cultureOf().asm==="thing"?"一族":"家";return subNames(S.house)+t(suf)}
function ensureRival(){if(S.rival)return;if(!((S.fame||0)>=5||S.firm||S.villa||(S.office||0)>=1))return;const _rp=(RIVAL_NAMES[S.culture]||GENS).filter(x=>x!==S.house);const nm=_rp[Math.floor(Math.random()*_rp.length)];S.rival={name:nm,fame:Math.max(3,(S.fame||0)+(Math.floor(Math.random()*7)-3)),wealth:(2+Math.floor(Math.random()*3)),grudge:0,ally:false};say({p:"この街で、あなたの台頭を面白く思わない家がある。"+nm+"家だ。同業の商い、名声、人の奪い合いで、これから何度もぶつかるだろう。"})}
function rivalTick(){S.rvt=(S.rvt||0)+1;if(S.rvt<20)return;S.rvt=0;ensureRival();const R=S.rival;if(!R)return;R.fame=clamp((R.fame||0)+(Math.floor(Math.random()*4)-1),0,120);if(Math.random()<.15){const d=Math.random()<.6?1:-1;const nw=clamp((R.wealth||2)+d,1,5);if(nw>R.wealth&&Math.random()<.4)say({p:R.name+"家が商いで儲け、勢力を伸ばしているらしい。"});R.wealth=nw}
 if(S.firm&&!R.ally&&R.wealth>=3&&Math.random()<.3&&(S.money||0)>=20){S.money-=(1)*20;say({p:R.name+"家の商会に客を取られた。(銀貨-1)"})}
 if(R.ally&&Math.random()<.2){S.money=(S.money||0)+(1)*20;say({p:R.name+"家との同盟が実を結び、取引を融通してもらった。(銀貨+1)"})}
 if((R.grudge||0)>=3&&!R.ally&&Math.random()<.12){if(S.firm&&(S.money||0)>=(2)*20){S.money-=(2)*20;say({p:R.name+"家の妨害工作で、事業の品が傷んだ。(銀貨-2)"})}else if((S.office||0)>=2){S.fame=Math.max(0,(S.fame||0)-2);say({p:R.name+"家が役所にあなたを密告した。名声が傷ついた。(名声-2)"})}else if(S.order&&S.order.knights>1){S.order.knights-=1;say({p:R.name+"家の私兵と騎士団が小競り合いを起こした。(騎士-1)"})}else{S.st=clamp(S.st-8,0,maxSt());say({p:R.name+"家の放った厄介者が、あなたに嫌がらせをして逃げた。(体力-8)"})}}
 if(R.fame<=0&&R.wealth<=1){say({p:R.name+"家は没落し、屋敷も売り払われた。長年の宿敵は、もういない。"});S.rival=null}}
ACTS.push(
{n:'宿敵を偵察する',d:'銅貨5 / 宿敵の名声・財力・因縁が分かる',cat:'people',lock:()=>!S.rival,ok:()=>(S.money||0)>=5,run(){payCopper(5);const R=S.rival;say({p:R.name+'家。名声'+R.fame+'、財力は「'+WEALTHWORD[R.wealth||2]+'」。因縁'+(R.grudge||0)+(R.ally?'。今は同盟中だ。':(R.grudge||0)>=3?'。かなり恨まれている。襲撃や妨害に気を付けろ。':(R.grudge||0)>=1?'。少し火種がある。':'。まだ表立った恨みはない。')})}},
{n:'商売で競り勝つ',d:'銀貨3 / 自分の事業で宿敵の商会と競う。勝てば銀貨と名声',cat:'work',lock:()=>!S.rival||!S.firm||(S.tt-(S.vcd===undefined?-999:S.vcd))<40,ok:()=>(S.money||0)>=(3)*20,run(){S.vcd=S.tt;S.money-=(3)*20;const R=S.rival;const you=S.firm.lv*2+(S.firm.skill||0)*3+Math.random()*6;const foe=(R.wealth||2)*2+Math.random()*6;let msg;if(you>=foe){S.money+=(6)*20;S.fame=(S.fame||0)+2;R.wealth=Math.max(1,(R.wealth||2)-1);R.grudge=(R.grudge||0)+1;msg='定期市で'+R.name+'家の商会と競り勝った。客はこちらの品を選んだ。(銀貨+3・名声+2) だが、恨みも買った。'}else{S.fame=Math.max(0,(S.fame||0)-1);R.grudge=(R.grudge||0)+1;msg=R.name+'家の商会に客を取られた。品揃えで負けた。(銀貨-3・名声-1)'}say({p:msg})}},
{n:'宿敵の悪評を流す',d:'体力8 / 宿敵の名声を落とす。恨みは買うし、露見すれば自分の名声も落ちる',cat:'people',lock:()=>!S.rival,ok:()=>S.st>=8,run(){S.st=clamp(S.st-8,0,maxSt());const R=S.rival;const r=Math.random();let msg;if(r<.55){R.fame=Math.max(0,R.fame-4);R.grudge=(R.grudge||0)+2;msg=R.name+'家の醜聞が広場に流れた。真偽はともかく、効いている。(宿敵の名声-4)'}else if(r<.8){S.fame=Math.max(0,(S.fame||0)-3);R.grudge=(R.grudge||0)+3;msg='噂の出所があなただと割れた。卑劣な手を使ったと、自分の名声が落ちた。(名声-3)'}else{R.grudge=(R.grudge||0)+1;msg='噂は流したが、誰も本気にしなかった。'}say({p:msg})}},
{n:'宿敵と和解する',d:'金貨1 / 酒と贈り物で因縁を解く。因縁が消えれば同盟になり、商売の邪魔も止む',cat:'people',lock:()=>!S.rival||(((S.rival.grudge||0)<=0)&&S.rival.ally),ok:()=>(S.money||0)>=(1)*200,run(){S.money-=(1)*200;const R=S.rival;R.grudge=Math.max(0,(R.grudge||0)-3);let msg;if(R.grudge===0){R.ally=true;msg=R.name+'家と杯を交わし、長年の因縁に区切りをつけた。互いの商いを邪魔しない同盟が結ばれた。'}else{msg=R.name+'家に贈り物を届けた。因縁は少し和らいだ。(因縁-3)'}say({p:msg})}},
{n:'宿敵と決闘する',d:'体力40 / 最大体力115以上。名誉を懸けた一騎打ち。勝てば名声、負ければ深傷',cat:'life',lock:()=>!S.rival||maxSt()<115||(S.tt-(S.dcd===undefined?-999:S.dcd))<80,ok:()=>S.st>=40,run(){S.dcd=S.tt;S.st=clamp(S.st-40,0,maxSt());const R=S.rival;let msg;if(Math.random()<.5+(S.fit||0)*.005){S.fame=(S.fame||0)+4;R.fame=Math.max(0,R.fame-3);R.grudge=(R.grudge||0)+2;if(Math.random()<.25){S.money=(S.money||0)+(1)*200;msg='広場での一騎打ち。あなたの剣が'+R.name+'家の跡継ぎを退けた。賭け金も手にした。(名声+4・金貨+1)'}else{msg='広場での一騎打ち。あなたの剣が'+R.name+'家の跡継ぎを退けた。(名声+4) 恨みは深まった。'}}else{S.st=clamp(S.st-20,0,maxSt());S.fame=Math.max(0,(S.fame||0)-2);R.grudge=(R.grudge||0)+1;msg='決闘に敗れ、深傷を負った。'+R.name+'家の笑い声が耳に残る。(名声-2)'}say({p:msg})}}
);

function genAdopt(){const list=[];(S.raised||[]).forEach((pp,ix)=>{if(list.length<3)list.push({src:"raised",ix:ix,name:pp.name,sex:pp.sex||"m",age:pp.age||18,traits:pp.traits||[]})});(S.people||[]).forEach((pp,ix)=>{if(list.length<3&&(pp.aff||0)>=2)list.push({src:"people",ix:ix,name:pp.name,sex:pp.sex||"m",age:pp.age||20,traits:pp.traits||[]})});while(list.length<3){const sex=Math.random()<.5?"m":"f";list.push({src:"gen",ix:-1,name:genName(null,sex),sex:sex,age:10+Math.floor(Math.random()*16),traits:pickTraits(2,true)})}S.market={kind:"adopt",list:list}}

function famList(){try{return JSON.parse(localStorage.getItem("stable-beggar3-families")||"[]")}catch(e){return[]}}
function famWatch(){if(S.spouse&&S.famMark!==S.spouse.name){S.famMark=S.spouse.name;pushFamily()}else if(!S.spouse&&S.famMark)S.famMark=null}
function pushFamily(){const cp=JSON.parse(JSON.stringify(S));["market","meet","cand","trip","firmSel","hire","armyPromo","deal"].forEach(k=>{cp[k]=null});cp.paused=false;cp.repeat=null;cp.doom=0;cp.bf={};const F=famList();F.push({gen:S.gen,year:S.year,pname:S.pname,spouse:S.spouse.name,house:S.house||null,city:S.city,state:cp});while(F.length>5)F.shift();try{localStorage.setItem("stable-beggar3-families",JSON.stringify(F))}catch(e){}say({p:"結婚した。この家族の記録を残した。(家族の記録 "+F.length+"/5)"})}
function restoreFamily(i){const rec=famList()[i];if(!rec)return;S=migrateMoney(JSON.parse(JSON.stringify(rec.state)));S.famMark=S.spouse?S.spouse.name:null;if(!S.children||!S.children.length){makeChild();const ch=S.children&&S.children[0];if(ch)ch.bornYear=S.year-(18+Math.floor(Math.random()*9))}nextGen(rec.pname+"と"+rec.spouse+"の家族は絶えなかった。その子が家を継いだ。")}

function genEngage(ci){const ch=S.children[ci];let tier,from;if(S.rival&&Math.random()<.25){tier="rival";from="宿敵・"+S.rival.name+"家"}else{const r=Math.random();if(r<.35){tier="rich";from="裕福な商人の家"}else if(r<.65){tier="official";from="官人の家"}else{tier="common";from="近所の家の子"}}S.deal={kind:"engage",child:ch.name,tier:tier,from:from,partner:genName(null,ch.sex==="f"?"m":"f")}}
function genDeal(){const k=["trade","intro","bulk"][Math.floor(Math.random()*3)];if(k==="trade")S.deal={kind:"trade",amt:3+Math.floor(Math.random()*3)};else S.deal={kind:k}}
function netTick(){S.ntt=(S.ntt||0)+1;if(S.ntt%20)return;(S.raised||[]).forEach(pp=>{if(pp.married&&Math.random()<.08){S.money=(S.money||0)+(3);if(Math.random()<.4)say({p:"結婚して独立した"+pp.name+"から、仕送りが届いた。(銅貨+3)"})}});if(!S.spouse||S.deal)return;const ci=(S.children||[]).findIndex((c,i)=>i>0&&(S.year-c.bornYear)>=16);if(ci>0&&Math.random()<.06){genEngage(ci);return}if(Math.random()<.07)genDeal()}
function acceptDeal(){const D=S.deal;if(!D)return;if(D.kind==="trade"){if((S.money||0)<D.amt*20){say({p:"銀貨が足りない。"});return}S.money-=(D.amt)*20;S.deal=null;if(Math.random()<.65){const gain=D.amt*2+2;S.money+=(gain)*20;say({p:"商談はまとまった。"+spouseWord()+"のツテは確かだった。(銀貨+"+(gain-D.amt)+")"});}else{const back=Math.floor(D.amt/2);S.money+=(back)*20;say({p:"商談は思わしくなかった。元手の一部だけが戻った。(銀貨-"+(D.amt-back)+")"})}}
 else if(D.kind==="intro"){S.deal=null;S.fame=(S.fame||0)+2;if(Math.random()<.3){S.money=(S.money||0)+(2)*20;say({p:"有力者に引き合わせてもらった。土産に銀貨までいただいた。(名声+2・銀貨+2)"})}else say({p:"有力者に引き合わせてもらった。顔が売れた。(名声+2)"})}
 else if(D.kind==="bulk"){if(!payCopper(10)){say({p:"銅貨が足りない。"});return}S.deal=null;const g=GOODS[Math.floor(Math.random()*GOODS.length)];S.goods=S.goods||{};S.goods[g.n]=(S.goods[g.n]||0)+5;S.goodsCost=(S.goodsCost||0)+10;say({p:"問屋から"+g.n+"を5つ、安く仕入れた。家で売れば儲けになるかもしれない。"})}
 else if(D.kind==="engage"){const ix=(S.children||[]).findIndex((c,i)=>i>0&&c.name===D.child);S.deal=null;if(ix<0){say({p:"その子はもう家にいなかった。縁談は流れた。"});render();save();return}const ch=S.children.splice(ix,1)[0];S.raised=S.raised||[];if(S.raised.length<20)S.raised.push({name:ch.name,sex:ch.sex,age:S.year-ch.bornYear,job:"結婚して独立",traits:ch.traits,aff:3,pt:"kind",married:true});let extra="";if(D.tier==="rich"){S.money=(S.money||0)+(8)*20;extra="結納に銀貨8が届いた。"}else if(D.tier==="official"){S.fame=(S.fame||0)+3;extra="官人の家と縁ができ、家の名声が上がった。(名声+3)"}else if(D.tier==="rival"&&S.rival){S.rival.grudge=0;S.rival.ally=true;S.money=(S.money||0)+(3)*20;extra="宿敵との婚姻同盟だ。因縁は解け、結納に銀貨3が届いた。"}else{S.money=(S.money||0)+(15);extra="ささやかな祝いの品々が届いた。(銅貨+15)"}say({p:ch.name+"は"+D.partner+"("+D.from+")と結婚し、家を出た。"+extra})}render();save()}
function declineDeal(){const D=S.deal;if(!D)return;S.deal=null;if(D.kind==="engage"&&D.tier==="rival"&&S.rival){S.rival.grudge=(S.rival.grudge||0)+1;say({p:"宿敵の縁談を断った。相手は面目を潰されたと思っている。(因縁+1)"})}else say({p:"今回は見送った。"});render();save()}

function cancelTech(){S.techSel=null;mk();render();save()}

function colonyWord(){if(!S.colony)return "";return ["","開拓地","村","町","領","国"][S.colony.lv]||"国"}

function stateWord(){if(!S.colony)return "";if(S.colony.state==="vassal")return "属国";if(S.colony.state==="independent")return ["首長国","公国","王国","帝国"][S.colony.rank||0];return colonyWord()}
function powerScore(){return (S.colony?S.colony.pop:0)+((S.order||{}).knights||0)*2+((S.army||0))*8+Math.floor((S.fame||0)/2)+((S.firm||{}).lv||0)*2}
function submitPower(){S.colony.state="vassal";say({p:"大国の軍門に下った。開拓地は属国として守られるが、収穫の半分は貢ぎ物になる。"});mk();render();save()}
function resistPower(){const P=powerScore(),E=40+Math.floor((S.year||1)/25)+Math.floor(Math.random()*31);if(P>=E){S.colony.state="independent";S.colony.rank=0;S.fame=(S.fame||0)+5;say({p:"討伐軍を退けた! 開拓地は独立国家として振る舞える。(名声+5)"})}else{S.colony.lv=3;S.colony.pop=Math.max(3,Math.floor(S.colony.pop/2));S.colony.state=null;S.money=Math.floor((S.money||0)*0.7);say({p:"討伐を受けた。開拓地は焼かれ、町まで後退した。だが火種は残っている。"})}mk();render();save()}
