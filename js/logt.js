// 物語ログの翻訳エンジン。日本語ログ文を認識するパターンは strings/ja.js、
// 訳文テンプレートは strings/<lang>.js に ID キーで置く。
// 断片(部分一致)を先に当て、次に文全体(^...$)のテンプレートを当てる。
function trLog(s){
 if(typeof s!=="string")return s;
 if(typeof S==="undefined"||!S||!S.ui||S.ui==="ja")return s;
 const L=LOGSTRINGS[S.ui],J=LOGSTRINGS.ja;
 if(!L||!L.templates||!J||!J.patterns)return s;
 const P=J.patterns,T=L.templates;var out=s,i,e,tpl;
 for(i=0;i<P.length;i++){e=P[i];tpl=T[e[0]];if(tpl!=null&&e[1].source.charAt(0)!=="^")out=out.replace(e[1],tpl);}
 for(i=0;i<P.length;i++){e=P[i];tpl=T[e[0]];if(tpl!=null&&e[1].source.charAt(0)==="^"&&e[1].test(out))return out.replace(e[1],tpl);}
 return out;
}
