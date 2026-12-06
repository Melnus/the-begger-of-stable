// 表示言語の仕組み。文字列データは js/strings/<lang>.js に ID キーで置き、ここは引き当てだけ。
// 日本語ファイルには日本語だけ、英語ファイルには英語だけが入る。
// 呼び出し側は日本語原文でも ID でも引ける(原文は ja 表から ID に逆引きする)。
const UI_LANGS={ja:"日本語",en:"English"};
const STRINGS={};
const LOGSTRINGS={};
let _ja2id=null;
function ja2id(){if(_ja2id)return _ja2id;_ja2id={};const ja=STRINGS.ja||{};for(const id in ja)_ja2id[ja[id]]=id;return _ja2id}
function t(s){
 if(typeof S==="undefined"||!S||!S.ui||S.ui==="ja"){const ja=STRINGS.ja||{};return (s in ja)?ja[s]:s}
 const d=STRINGS[S.ui]||{};
 if(s in d)return d[s];
 const id=ja2id()[s];
 return (id&&id in d)?d[id]:s;
}
function glossOf(w){const L=(typeof S!=="undefined"&&S)?LOGSTRINGS[S.ui]:null;return(L&&L.gloss)?L.gloss[w]:undefined}
function applyI18n(){if(!document.querySelectorAll)return;document.querySelectorAll("[data-t]").forEach(el=>{el.textContent=t(el.getAttribute("data-t"))})}
