// 目標→罰を選ぶ→罰ごとの画面→確認→友人選び をつなぐ。
// 覚えるのは「どの罰を選んだか」と短い見出しだけ（このタブの中だけ。閉じると消える）。写真・住所・電話番号は入れない。
window.oni=(()=>{
  const K='oniFlow',P={1:'fine.html',2:'buddy.html',3:'face.html',4:'trip.html',5:'letter.html'};
  const get=()=>{try{return JSON.parse(sessionStorage.getItem(K))||{}}catch(e){return{}}};
  const set=o=>{try{sessionStorage.setItem(K,JSON.stringify({...get(),...o}))}catch(e){}};
  // n番の罰を終えて次へ。流れの外で単独で開いたときは false を返す
  const next=(n,note)=>{
    const s=get();
    if(!Array.isArray(s.ans))return false;
    const done={...(s.done||{})};
    if(n)done[n]=note||'';
    set({done});
    const k=[1,2,3,4,5].find(i=>s.ans[i]&&!(i in done));
    location.href=k?P[k]:'confirm.html';
    return true;
  };
  return{get,set,next,P};
})();
