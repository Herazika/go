// 社内テスト用。test.html から始めたときだけ、「テスト中」の帯と、入力を楽にするボタンを出す
(()=>{const F=()=>{const $=i=>document.getElementById(i),B=document.body,css=document.createElement('style');
css.textContent='#oT{position:fixed;left:0;right:0;top:0;z-index:99;display:flex;justify-content:center;align-items:center;gap:14px;height:34px;background:#0b0b0b;color:#fff;font:700 12px/1 "Zen Kaku Gothic New",sans-serif}#oT a{color:#ffdf1f}body{padding-top:34px!important}.oB{display:block;width:100%;margin:12px 0;padding:14px;border:2px dashed #0b0b0b;border-radius:99px;background:#fff;color:#0b0b0b;font:700 14px/1 "Zen Kaku Gothic New",sans-serif;cursor:pointer}';
document.head.append(css);
const t=document.createElement('div');t.id='oT';t.innerHTML='<span>テスト中：保存も送信もされません</span><a href="test.html">最初から</a>';B.append(t);
const add=(next,x,f)=>{const b=document.createElement('button');b.type='button';b.className='oB';b.textContent=x;b.onclick=f;next.before(b)};
const fill=v=>()=>{for(const k in v)$('fm').elements[k].value=v[k]};
const p=location.pathname.split('/').pop().replace('.html','');
if(p==='trip')add($('nx'),'見本を入れる（テスト用）',fill({h:'海の見える宿',t:'0312345678',d:new Date(Date.now()+45*864e5).toISOString().slice(0,10),c:2,n:'テスト 太郎'}));
if(p==='letter')add($('nx'),'見本を入れる（テスト用）',fill({n:'テスト 花子',z:'1000001',a:'東京都千代田区千代田1-1',b:''}));
if(p==='face')add($('op'),'カメラを使わずに進む（テスト用）',()=>{const c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=640;g.fillStyle='#ddd';g.fillRect(0,0,640,640);g.fillStyle='#777';g.beginPath();g.arc(320,250,120,0,7);g.arc(320,620,220,0,7);g.fill();$('im').src=$('im2').src=c.toDataURL('image/jpeg');$('s1').hidden=true;$('s2').hidden=false;$('s2').classList.add('on');scrollTo(0,0)});
};document.readyState==='loading'?addEventListener('DOMContentLoaded',F):F()})();
