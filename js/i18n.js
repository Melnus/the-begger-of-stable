// 表示言語の仕組み。文字列データは js/strings/<lang>.js に置き、ここは引き当てだけ。
// キーは日本語の原文そのもの(gettext方式)。新しい言語は strings/ にファイルを追加して index.html に1行足す。
const UI_LANGS={ja:"日本語",en:"English"};
const STRINGS={};
const LOGSTRINGS={};
function t(s){if(typeof S==="undefined"||!S||!S.ui||S.ui==="ja")return s;const d=STRINGS[S.ui];return(d&&s in d)?d[s]:s}
function glossOf(w){const L=(typeof S!=="undefined"&&S)?LOGSTRINGS[S.ui]:null;return(L&&L.gloss)?L.gloss[w]:undefined}
function applyI18n(){if(!document.querySelectorAll)return;document.querySelectorAll("[data-t]").forEach(el=>{el.textContent=t(el.getAttribute("data-t"))})}
