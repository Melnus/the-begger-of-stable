// 物語ログの翻訳エンジン。テンプレート表は js/strings/<lang>.js の LOGSTRINGS にある。
// 断片(部分一致)を先に当て、次に文全体(^...$)のテンプレートを当てる。
function trLog(s){if(typeof s!=="string")return s;const L=(typeof S!=="undefined"&&S)?LOGSTRINGS[S.ui]:null;if(!L||!L.templates)return s;const T=L.templates;var out=s,i,e;for(i=0;i<T.length;i++){e=T[i];if(e[0].source.charAt(0)!=="^")out=out.replace(e[0],e[1]);}for(i=0;i<T.length;i++){e=T[i];if(e[0].source.charAt(0)==="^"&&e[0].test(out))return out.replace(e[0],e[1]);}return out;}
