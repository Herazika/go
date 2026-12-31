// 目標→罰を選ぶ→罰ごとの画面→確認→友人選び をつなぐ。
// 支払い完了画面から合言葉つき（goal.html#k=…）で開いたときだけ本物。最後に1回だけ保存する。
// 入力はこのタブの中だけに置き、保存できたら消す。合言葉なしで開いたときは見本で、写真・住所・旅行は置かない。
window.oni=(()=>{
  const K='oniFlow',P={1:'fine.html',2:'buddy.html',3:'face.html',4:'trip.html',5:'letter.html'},API='https://script.google.com/macros/s/AKfycbzxdFj7UMeI97lZUJV2oavvA5e7TilytPWLfSNsg9ekpyERkxFbX4X8EP_JQf0NvcEx/exec';
  const get=()=>{try{return JSON.parse(sessionStorage.getItem(K))||{}}catch(e){return{}}};
  const set=o=>{try{sessionStorage.setItem(K,JSON.stringify({...get(),...o}));return true}catch(e){return false}};
  const real=()=>!!get().k;
  // 最初の画面で呼ぶ。合言葉を受け取ってURLから消し、前の入力も消す
  const begin=()=>{
    const m=location.hash.match(/^#k=([0-9a-f]{32})$/);
    if(m){sessionStorage.removeItem(K);sessionStorage.removeItem('oniTest');set({k:m[1]});history.replaceState(null,'',location.pathname+location.search)}
  };
  // 本物のときだけ、罰ごとの入力を覚える
  const keep=(name,v)=>!real()||set({[name]:v});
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
  const save=async()=>{
    const s=get();
    if(!s.k)return;
    const w=s.week,x={a:w?'weekSave':'save',k:s.k,goal:s.goalN,ans:s.ans,agreeFine:s.fine===true};
    // 週明けの選び直しでは、足した分と直した分だけを送る
    if(w){x.g=w.goal;x.d=w.did;x.auto=s.auto===true}
    if(s.ans[3]&&(!w||s.face))x.face=s.face;
    if(s.ans[4]&&(!w||s.trip))x.trip=s.trip;
    if(s.ans[5]&&(!w||s.letter))x.letter=s.letter;
    const c=new AbortController(),t=setTimeout(()=>c.abort(),45000);
    try{
      const r=await fetch(API,{method:'POST',body:JSON.stringify(x),signal:c.signal}),j=await r.json();
      if(!j.ok)throw Error(j.error||'server');
    }finally{clearTimeout(t)}
    set({face:null,trip:null,letter:null,saved:true});
  };
  // 社内テスト（test.html から始めたとき）の帯とボタン
  try{if(sessionStorage.oniTest&&!real()&&!/^#k=/.test(location.hash))document.head.append(Object.assign(document.createElement('script'),{src:'test.js'}))}catch(e){}
  return{get,set,next,P,real,begin,keep,save};
})();
