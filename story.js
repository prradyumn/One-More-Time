/* One More Time?: scenes. Engine: ../_lib/core.js */
{
const B=Book,{$,$$,S,VO,st,RM}=B;
const H=B.H,later=B.later,here=B.here,scene=B.scene;
/* Nanu's handwriting can be switched for review: ?hand=nanum|covered|reenie|gochi|nothing|patrick */
{const h=new URLSearchParams(location.search).get('hand');if(h)document.documentElement.dataset.hand=h}

B.LINES={
  sofa:'Fifth time this month. Nanu copies every step into his diary, like a schoolboy before an exam.',
  steps:{t:'One. Open app. Two. Press, where to? Three. Press the purple button.',v:'nanu'},
  diary:'He underlines the purple button twice.',
  ms1:{t:'One. Open app.',v:'nanu'},
  ms2:{t:'Two. Press, where to?',v:'nanu'},
  ms3:{t:'Three. Press the purple button.',v:'nanu'},
  gate:'Doctor’s appointment at ten. The app updated overnight. Nothing matches the diary.',
  match:'Every line in the diary matched a button on the screen.',
  quiet:'He wanted to ask Mira, but… he lowered his eyes and stayed quiet.',
  roof:'India versus Pakistan, World Cup quarter-final. Every TV in the colony depends on one man on the roof.',
  now:{t:'Can you see Sachin now?',v:'young'},
  rep1:{t:'No! No!',v:'kid'},
  rep2:{t:'Almost… almost!',v:'kid'},
  rep3:{t:'Yes! There’s Sachin! Sachin!',v:'kid'},
  cheer:'That day, Sachin wasn’t the only Man of the Match. Our Nanu was too.',
  split:'Same hands. Different world.',
  y25:{t:'Mom… one more time?',v:'girl'},
  last:'Nanu memorised the steps. Then the steps changed. Can we teach Mira something that no update can make obsolete?'};
/* when each word is spoken in vo/<key>.mp3, in seconds: 'start of word 1, 2, 3 … end of the last'; | marks a pause. Re-time these if a clip is re-recorded */
B.WORDS=Object.fromEntries(Object.entries({
  sofa:'.25 .62 .85 1.2 1.67|2.19 2.55 2.97|3.12 3.55 3.9 4.1 4.35 4.8|4.98 5.15 5.3 5.95 6.2 6.4 6.85',
  steps:'.15 .57|1.09 1.5 1.85|2.63 2.92|3.46 3.94|4.12 4.4 4.7|5.18 5.6|6.07 6.4 6.6 7.05 7.4',
  diary:'.06 .3 .85 1.08 1.5 2 2.6',
  match:'.18 .46 .68 .8 1 1.6 1.95 2.2 2.6 2.72 2.95 3.38',
  gate:'.18 .56 1.01|1.13 1.28 1.73|2.03 2.25 2.7 3.15 4.1|4.61 4.95 5.35 5.55 6.05',
  quiet:'.1 .28 .6 .85 1.1 1.65|1.95 2.33|2.81 2.98 3.35 3.6 4|4.19 4.4 4.85 5.2',
  roof:'.25 .62 1.05 1.65|2 2.25 2.52 3.3|3.86 4.1 4.37 4.47 4.65 5.12 5.45 5.75|5.8 6.1 6.3 6.42 6.62 7',
  cheer:'.2 .45 .8|1.02 1.5 1.85 2.04|2.18 2.58|2.6 2.72 2.84 3.02 3.43|3.87 4.1 4.6 4.88 5.2',
  split:'.32 .6 1.37|2.19 2.7 3.1',
  y25:'.1 .54|1.01 1.3 1.6 1.95',
  last:'.14 .62 1.24 1.48 1.9|2.5 2.72 2.86 3.26 3.78|4.68 4.85 5.08 5.42 5.82 6.4|6.71 7.08 7.34 7.74 7.9 8.2 8.63'
}).map(([k,s])=>[k,s.split('|').flatMap(p=>{const t=p.split(' ').map(Number);return t.slice(1).map((e,i)=>[t[i],e])})]));
B.VOICE={nanu:{pitch:.75,rate:.82},young:{pitch:.95,rate:1.05},girl:{pitch:1.35,rate:.95},kid:{pitch:1.45,rate:1.08},n:{pitch:1.08,rate:.9}};
B.IMGS=['p1','p2','p3','p4','p5','p6','p7','p8','p9','p10'].map(n=>`art/${n}.webp`);

const pencil=d=>S.noise(d,'bandpass',700,1100,.05,1.2);
const ripple=(el,n=3,gap=.9)=>{if(RM||!el)return;for(let i=0;i<n;i++)later(()=>{S.tap(.5);gsap.fromTo(el,{scale:.3,opacity:1},{scale:1.6,opacity:0,duration:.7,ease:'power1.out'})},i*gap)};
/* one more stroke in an svg that spans the frame (path in 0-100 frame space), without wiping the earlier ones */
function addStroke(svg,d,dur=.5,snd){let w=svg.clientWidth,h=svg.clientHeight;if(!w||!h){w=h=100}svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
  const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d.replace(/(-?\d+(?:\.\d+)?)[ ,](-?\d+(?:\.\d+)?)/g,(m,x,y)=>(x*w/100).toFixed(1)+' '+(y*h/100).toFixed(1)));svg.appendChild(p);
  const L=p.getTotalLength()+2;p.style.strokeDasharray=L+' '+L;p.style.strokeDashoffset=RM?0:L;if(!RM){gsap.to(p,{strokeDashoffset:0,duration:dur,ease:'power1.inOut'});snd&&snd(dur)}}

/* handwriting: letters appear one by one, with a pen nib running along the line */
function chars(el){if(!el.__ch){const t=el.textContent;el.textContent='';el.__ch=[...t].map(c=>{const i=document.createElement('i');i.className='ch';i.textContent=c;el.appendChild(i);return i})}return el.__ch}
/* draw function for B.say: letters i0..i1 of el are written as the word is spoken, the nib follows */
const penTo=nib=>(el,i0,i1,p)=>{const ch=chars(el),j=Math.min(i1,Math.ceil(i0+(i1-i0)*p));if(j===el.__j)return;el.__j=j;
  for(let i=0;i<j;i++)ch[i].style.opacity=1;if(!j)return;const fr=el.closest('.fr').getBoundingClientRect(),r=ch[j-1].getBoundingClientRect();
  gsap.to(nib,{left:(r.right-fr.left)/fr.width*100+'%',top:(r.bottom-fr.top)/fr.height*100+'%',duration:.12,ease:'none',overwrite:'auto'})};

/* ---------- 1 · the fifth time ---------- */
const TALLY=['M12 10 L14 92','M32 8 L33 90','M52 10 L52 92','M72 8 L73 90','M2 70 L90 28'];
H.sofa={prep(){$('#tally').innerHTML=''},enter(sc){const t=$('#tally');ripple($('.rip',sc),3,1);
    later(()=>B.strokes(t,TALLY,{dur:.16,gap:.22,ease:'power1.in',snd:d=>{S.tick();pencil(d)}}),1.2);
    later(()=>S.pen(2.2),3);
    B.auto(sc,4.5,B.say(sc,'sofa',{delay:.6}),.8)}};

/* ---------- 2 · the diary: the steps write themselves, then he underlines the purple button twice ---------- */
/* two pencil lines under "purple button", measured from the written letters (0-100 frame space) */
function underPath(k){const el=$('#st3'),ch=chars(el),t=ch.map(c=>c.textContent).join(''),i0=t.indexOf('purple'),i1=i0+'purple button'.length-1,
    f=$('#diaryFr').getBoundingClientRect(),a=ch[i0].getBoundingClientRect(),b=ch[i1].getBoundingClientRect(),
    X=v=>((v-f.left)/f.width*100).toFixed(2),Y=v=>((v-f.top)/f.height*100).toFixed(2),
    y=Math.max(a.bottom,b.bottom)-a.height*.1+k*a.height*.2,x0=a.left+(k?a.width*.4:0),x1=b.right+(k?0:a.width*.2);
  return `M${X(x0)} ${Y(y)} C${X(x0+(x1-x0)*.35)} ${Y(y+a.height*.03)} ${X(x0+(x1-x0)*.7)} ${Y(y-a.height*.03)} ${X(x1)} ${Y(y+a.height*.01)}`}
H.diary={prep(){const ch=['#st1','#st2','#st3'].flatMap(s=>chars($(s)));gsap.set(ch,{opacity:0});['#st1','#st2','#st3'].forEach(s=>$(s).__j=0);$('#under').innerHTML='';gsap.set('#nib',{opacity:0})},
  enter(sc){const st3=['#st1','#st2','#st3'];gsap.set('#nib',{left:'18%',top:'36%'});
    if(RM)gsap.set(st3.flatMap(s=>chars($(s))),{opacity:1});else later(()=>gsap.to('#nib',{opacity:1,duration:.25}),.3);
    const vo=B.say(sc,'steps',{delay:.5,els:st3,hand:penTo('#nib'),onLine:()=>S.pen(1.8)});
    B.after(sc,1,vo,()=>{gsap.to('#nib',{opacity:0,duration:.4});const u=$('#under');addStroke(u,underPath(0),.45,d=>S.pen(d));
      later(()=>addStroke(u,underPath(1),.45,d=>S.pen(d)),.6);
      later(()=>B.ready(sc,.3,B.say(sc,'diary')),1.1)},.2)},
  leave(){gsap.killTweensOf('#nib')}};

/* ---------- 2b · the diary and the app, side by side: follow each step onto the screen ---------- */
const MT=[{s:'#ms1',t:'#mride'},{s:'#ms2',t:'#mfld'},{s:'#ms3',t:'#mgo'}];
H.match={n:0,busy:false,prep(sc){this.n=0;this.busy=false;const L=$('#mlinks');L.innerHTML='';B.cue(sc,'');B.aw(sc,false);
    $$('.ms',sc).forEach(m=>{m.classList.remove('on');m.removeAttribute('data-tgt')});gsap.set($$('.ms .tk path',sc),{strokeDasharray:20,strokeDashoffset:RM?0:20});
    gsap.set('#mhome',{opacity:1,scale:1});gsap.set('#mapp',{opacity:0,scale:.55});gsap.set('#mride',{scale:1});$('#mtyp').textContent='Where to?';$('#mfld').classList.remove('on');
    gsap.set('#mtoast',{opacity:0,y:10});gsap.set('#mring',{opacity:0});gsap.set('#mgo',{scale:1});
    gsap.killTweensOf(['#dpage','#mph']);gsap.set(['#dpage','#mph'],{opacity:RM?1:0})},
  enter(sc){if(!RM){gsap.fromTo('#dpage',{x:'-34cqw',rotation:-9,opacity:0},{x:0,rotation:-2.4,opacity:1,duration:.85,delay:.2,ease:'back.out(1.3)'});
      gsap.fromTo('#mph',{x:'34cqw',rotation:9,opacity:0},{x:0,rotation:2,opacity:1,duration:.85,delay:.45,ease:'back.out(1.3)'});later(()=>S.whoosh(),.2)}
    B.after(sc,1.7,0,()=>{if(!this.n)this.arm(sc)})},
  arm(sc){if(!here(sc))return;const m=$(MT[this.n].s),p=$('#mptr'),f=$('#matchFr').getBoundingClientRect(),r=m.getBoundingClientRect();
    m.classList.add('on');m.setAttribute('data-tgt','');
    p.style.setProperty('--x',((r.left+r.width*.8-f.left)/f.width*100).toFixed(1)+'%');p.style.setProperty('--y',((r.top+r.height*.5-f.top)/f.height*100).toFixed(1)+'%');
    B.cue(sc,['Tap step 1 to follow it','Now tap step 2','And step 3'][this.n]);B.aw(sc,true);B.ready(sc,0)},
  beat(sc){if(this.n<3){if(sc.classList.contains('await'))this.step(sc);return true}return false},
  step(sc){if(this.n>=3||this.busy||!here(sc))return;const i=this.n++,m=$(MT[i].s),t=$(MT[i].t),fr=$('#matchFr'),L=$('#mlinks');this.busy=true;
    B.aw(sc,false);B.unready(sc);B.cue(sc,'');m.removeAttribute('data-tgt');S.click();const vo=VO.play('ms'+(i+1),.15);
    gsap.to($('.tk path',m),{strokeDashoffset:0,duration:.35,ease:'power1.out',onStart:()=>S.tick()});
    const f=fr.getBoundingClientRect(),w=f.width,h=f.height,a=m.getBoundingClientRect(),b=t.getBoundingClientRect();L.setAttribute('viewBox',`0 0 ${w} ${h}`);
    const x0=a.right-f.left-w*.01,y0=a.top+a.height/2-f.top,x1=b.left-f.left+Math.min(b.width*.5,w*.05),y1=b.top+b.height/2-f.top;
    const pa=document.createElementNS('http://www.w3.org/2000/svg','path');pa.setAttribute('d',`M${x0} ${y0} C${x0+w*.1} ${y0} ${x1-w*.1} ${y1} ${x1} ${y1}`);L.appendChild(pa);
    const ci=document.createElementNS('http://www.w3.org/2000/svg','circle');ci.setAttribute('cx',x0);ci.setAttribute('cy',y0);ci.setAttribute('r',w*.011);L.appendChild(ci);
    const len=pa.getTotalLength()+2;pa.style.strokeDasharray=len+' '+len;pa.style.strokeDashoffset=RM?0:len;
    if(!RM){gsap.to(pa,{strokeDashoffset:0,duration:.55,ease:'power2.inOut',delay:.15});S.noise(.55,'bandpass',1800,2600,.03,1.5)}
    later(()=>{gsap.set('#mring',{left:(b.left+b.width/2-f.left)/w*100+'%',top:(b.top+b.height/2-f.top)/h*100+'%'});if(!RM)gsap.fromTo('#mring',{opacity:1,scale:.4},{opacity:0,scale:1.6,duration:.6,ease:'power1.out'})},.65);
    const done=at=>B.after(sc,at,vo,()=>{this.busy=false;if(this.n<3){this.arm(sc);return}
      B.cue(sc,'Tap to continue');B.ready(sc,.3,B.say(sc,'match'))},.2);
    if(i==0){later(()=>{S.tap(.6);gsap.to('#mride',{scale:.82,duration:.1,yoyo:true,repeat:1})},.75);
      later(()=>{S.whoosh();const ir=$('#mride').getBoundingClientRect(),pr=$('#mph').getBoundingClientRect(),ox=((ir.left+ir.width/2-pr.left)/pr.width*100)+'% '+((ir.top+ir.height/2-pr.top)/pr.height*100)+'%';
        gsap.to('#mhome',{opacity:0,scale:1.15,duration:.45,ease:'power2.in'});gsap.fromTo('#mapp',{opacity:0,scale:.2,transformOrigin:ox},{opacity:1,scale:1,duration:.55,ease:'power3.out'});
        gsap.to(L.children,{opacity:.28,duration:.5,delay:.5})},1.05);done(2)}
    else if(i==1){later(()=>{$('#mfld').classList.add('on');const T='City Hospital',el=$('#mtyp');let k=0;el.textContent='';
        const ty=()=>{if(!here(sc))return;el.textContent=T.slice(0,++k);if(k%2)S.tick();if(k<T.length)later(ty,.07)};ty()},.8);done(2.4)}
    else{later(()=>{S.tap(.7);gsap.to('#mgo',{scale:.9,duration:.09,yoyo:true,repeat:1})},.75);
      later(()=>{S.ting();gsap.to('#mtoast',{opacity:1,y:0,duration:.4,ease:'back.out(2)'});if(!RM)B.burst(fr,{x:76,y:82,n:26,color:'#b48cf0',spread:.5,up:.5,size:.7})},1.1);done(2.1)}}};
$('#mz').addEventListener('click',e=>{e.stopPropagation();const sc=scene('match');if(!here(sc))return;if(sc.classList.contains('await'))H.match.step(sc);else if(sc.classList.contains('ready'))B.forward()});

/* ---------- 3 · the update: press the purple button the diary told him to ---------- */
const LAV0='polygon(100% 0%,100% 0%,100% 100%,100% 100%)',LAV1='polygon(54% 0%,100% 0%,100% 100%,45% 100%)';
H.gate={done:false,prep(sc){this.tl&&this.tl.kill();this.done=false;B.cue(sc,'');B.aw(sc,false);$('#gq').innerHTML='';
    gsap.set('#ph1',{x:'27.5cqw'});gsap.set('#lb1',{x:'27.5cqw'});gsap.set('#ph2',{x:'30cqw',opacity:0});
    gsap.set('#gateFr .lav',{clipPath:LAV0});gsap.set('#gateFr .seam',{opacity:0});gsap.set('#ph1 .upd',{opacity:0});gsap.set('#ph1 .upd b',{width:0});gsap.set('#go1',{scale:1});
    const r=$('#route'),L=r.getTotalLength();gsap.set(r,{strokeDasharray:L,strokeDashoffset:L})},
  enter(sc){B.wipe('#lb1',.2,.9,d=>S.pen(d));
    B.after(sc,1.3,0,()=>{if(this.done)return;const f=$('#gateFr').getBoundingClientRect(),r=$('#go1').getBoundingClientRect(),p=$('#gptr');   // the finger rests on the Continue button, wherever it is
      p.style.setProperty('--x',((r.left+r.width*.84-f.left)/f.width*100).toFixed(1)+'%');p.style.setProperty('--y',((r.top+r.height*.6-f.top)/f.height*100).toFixed(1)+'%');
      B.cue(sc,'Press the purple button');B.aw(sc,true);B.ready(sc,0)})},
  beat(sc){if(!this.done){if(sc.classList.contains('await'))this.press(sc);return true}return false},
  press(sc){if(this.done||!here(sc))return;this.done=true;B.aw(sc,false);B.unready(sc);B.cue(sc,'Tap to continue');S.click();
    const tl=this.tl=gsap.timeline();
    tl.to('#go1',{scale:.9,duration:.08,yoyo:true,repeat:1})
      .to('#ph1 .upd',{opacity:1,duration:.25},.25).to('#ph1 .upd b',{width:'100%',duration:1.1,ease:'power1.inOut'},.35)
      .add(()=>{S.whoosh();S.ting()},1.5)
      .to('#ph1 .upd',{opacity:0,duration:.3},1.5)
      .to(['#ph1','#lb1'],{x:0,duration:.8,ease:'power2.inOut'},1.5)
      .to('#gateFr .lav',{clipPath:LAV1,duration:.8,ease:'power2.inOut'},1.6).to('#gateFr .seam',{opacity:1,duration:.4},2.1)
      .to('#ph2',{x:0,opacity:1,duration:.8,ease:'back.out(1.3)'},1.8)
      .to('#route',{strokeDashoffset:0,duration:.9,ease:'power1.inOut'},2.5)
      .add(()=>B.wipe('#lb2',0,.9,d=>S.pen(d)),2.2)
      .add(()=>B.strokes($('#gq'),['M22 26 C22 4 80 2 80 26 C80 44 52 46 52 66','M52 86 L52 90'],{dur:.5,gap:.2,snd:pencil}),3);
    later(()=>B.ready(sc,.4,B.say(sc,'gate')),3.4)}};
$('#go1').onclick=e=>{e.stopPropagation();const sc=scene('gate');if(sc.classList.contains('await'))H.gate.press(sc)};

/* ---------- 4 · he almost asked ---------- */
H.quiet={prep(){gsap.set('#hm',{opacity:0,scale:0});gsap.set('#hm i',{opacity:0})},
  enter(sc){const hm=$('#hm'),dots=$$('i',hm);
    if(!RM){const tl=gsap.timeline({delay:.8});this.tl=tl;
      tl.to(hm,{opacity:1,scale:1,duration:.45,ease:'back.out(2)',onStart:()=>S.pop()})
        .to(dots,{opacity:1,duration:.15,stagger:{each:.4,onStart:()=>S.tick()}},'+=.1')
        .to(hm,{scale:0,opacity:0,duration:.6,ease:'power2.in',onStart:()=>S.tone(520,180,.5,.05)},'+=1.1')}
    B.ready(sc,4.2,B.say(sc,'quiet',{delay:3.8}))},
  leave(){this.tl&&this.tl.kill()}};

/* back to 1996: the picture dissolves into TV static and rolls in */
B.TR.static=(a,b,done)=>{const book=$('#book'),c=document.createElement('canvas');c.width=90;c.height=160;Object.assign(c.style,{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:60,imageRendering:'pixelated',opacity:0,pointerEvents:'none'});book.appendChild(c);
  const g=c.getContext('2d'),im=g.createImageData(90,160);let raf=0;const f=()=>{for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=v;im.data[i+1]=v*.86;im.data[i+2]=v*.66;im.data[i+3]=255}g.putImageData(im,0,0);raf=requestAnimationFrame(f)};f();
  S.static(1.3);S.whoosh();gsap.set(a,{zIndex:3});gsap.set(b,{zIndex:2,opacity:0});
  gsap.timeline({onComplete:()=>{cancelAnimationFrame(raf);c.remove();done()}})
    .to(c,{opacity:1,duration:.3,ease:'power1.in'},0)
    .set(a,{opacity:0},.4).set(b,{opacity:1},.4)
    .fromTo(b,{y:'-7%'},{y:0,duration:.5,ease:'steps(5)'},.55)
    .to(c,{opacity:0,duration:.6,ease:'power1.out'},.6)};

/* ---------- 5 · the roof: tune the TV, one “Now?” at a time ---------- */
let sig=0,tvRaf=0;
function tvLoop(sc){cancelAnimationFrame(tvRaf);const c=$('.tvs',sc),g=c.getContext('2d'),im=g.createImageData(64,48),pic=$('.tvpic',sc);
  const f=()=>{for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=v;im.data[i+1]=v*.88;im.data[i+2]=v*.7;im.data[i+3]=255*(1-sig)}g.putImageData(im,0,0);pic.style.opacity=Math.pow(sig,1.4);if(!RM||sig<1)tvRaf=requestAnimationFrame(f)};f()}
H.roof={tries:0,lock:false,prep(sc){this.tries=0;this.lock=false;sig=0;B.cue(sc,'');B.aw(sc,false);gsap.set(['#now','#rep'],{opacity:0,scale:.5});tvLoop(sc)},
  enter(sc){S.scribble(true,.05);
    B.after(sc,.6,B.say(sc,'roof',{delay:.6}),()=>{if(this.tries>=3)return;B.cue(sc,'Turn the antenna');B.aw(sc,true);B.ready(sc,0)},.2)},
  beat(sc){if(this.tries<3){if(sc.classList.contains('await'))this.turn(sc);return true}return false},
  turn(sc){if(this.tries>=3||this.lock||!here(sc))return;this.tries++;this.lock=true;const n=this.tries,rp=$('#rep');VO.play('now');S.static(.35);
    gsap.killTweensOf(['#now','#rep']);gsap.set(rp,{opacity:0});
    gsap.fromTo('#now',{opacity:1,scale:.6,rotation:-6},{scale:1,rotation:0,duration:.35,ease:'back.out(3)'});
    const o={v:sig};gsap.to(o,{v:[.3,.62,1][n-1],duration:.5,ease:'power2.out',onUpdate:()=>{sig=o.v;S.scribble(true,.05*(1-sig))}});
    if(n==3){B.aw(sc,false);B.unready(sc);B.cue(sc,'')}
    later(()=>{if(!here(sc))return;rp.textContent=['“No! No!”','“Almost…”','“Yes! There’s Sachin! Sachin!”'][n-1];VO.play('rep'+n);
      gsap.fromTo(rp,{opacity:1,scale:.5,y:8},{scale:1,y:0,duration:.35,ease:'back.out(3)'});
      if(n<3){gsap.to(['#now',rp],{opacity:0,duration:.4,delay:.9,onComplete:()=>{this.lock=false}});return}
      this.lock=false;S.scribble(false);S.cheer();S.chime();B.cue(sc,'Tap to continue');if(!RM)gsap.fromTo('#roofFr .tvpic',{filter:'brightness(2)'},{filter:'brightness(1)',duration:.8});B.ready(sc,1.2)},1.6)},
  leave(){cancelAnimationFrame(tvRaf);S.scribble(false)}};
{const z=$('#tz');let x0=null,acc=0,moved=false;
  z.addEventListener('pointerdown',e=>{x0=e.clientX;acc=0;moved=false;z.setPointerCapture(e.pointerId)});
  z.addEventListener('pointermove',e=>{if(x0==null)return;acc+=Math.abs(e.clientX-x0);x0=e.clientX;const sc=scene('roof');if(acc>70&&sc.classList.contains('await')){acc=0;moved=true;H.roof.turn(sc)}});
  z.addEventListener('pointerup',()=>{if(x0==null)return;x0=null;const sc=scene('roof');if(!here(sc))return;if(moved)return;if(sc.classList.contains('await'))H.roof.turn(sc);else B.forward()})}

/* ---------- 6 · two Man of the Match ---------- */
const FIST=['M29 12 L25.5 7','M33.8 9.5 L33.8 3.5','M38.6 12 L42 7','M82 20 L78.5 15','M86.9 17.5 L86.9 11.5','M91.8 20 L95 15'];
H.cheer={prep(){$('#fist').innerHTML=''},enter(sc){const fr=$('#cheerFr');
    later(()=>{S.cheer();if(!RM){gsap.fromTo(fr,{x:-3},{x:0,duration:.5,ease:'elastic.out(1,.3)'});B.burst(fr,{x:50,y:4,n:70,color:'#f6e7c8',spread:1.3,up:.5,size:1.1,life:2.2});B.burst(fr,{x:30,y:10,n:30,color:'#c9a77a',spread:1,up:.6,life:2})}
      B.strokes($('#fist'),FIST,{dur:.12,gap:.04,snd:pencil})},.3);
    B.ready(sc,5.4,B.say(sc,'cheer',{delay:1}))}};

/* back to today along a diagonal seam */
B.TR.seam=(a,b,done)=>{S.whoosh();gsap.set(a,{zIndex:2});gsap.set(b,{zIndex:3,opacity:1,clipPath:'polygon(0% 0%,0% 0%,-12% 100%,0% 100%)'});
  gsap.to(b,{clipPath:'polygon(0% 0%,112% 0%,100% 100%,0% 100%)',duration:1.3,ease:'power2.inOut',onComplete:done})};

/* ---------- 7 · same hands ---------- */
H.split={prep(sc){gsap.set($$('.yt',sc),{opacity:0,y:-8});gsap.set($$('.hg',sc),{opacity:0});$('#link').innerHTML=''},
  enter(sc){const yt=$$('.yt',sc),hg=$$('.hg',sc);
    gsap.to(yt,{opacity:1,y:0,duration:.4,stagger:.25,delay:.3});
    later(()=>{if(!RM)gsap.fromTo(hg,{opacity:0,scale:.6},{opacity:1,scale:1,duration:.6,stagger:.5,yoyo:true,repeat:3,repeatDelay:.2});S.chime()},.9);
    later(()=>{const l=$('#link');B.strokes(l,['M52 87 C57 99 70 96 70 70'],{dur:1.1,snd:pencil});l.querySelectorAll('path').forEach(p=>p.style.strokeLinecap='round')},1.4);
    B.ready(sc,3,B.say(sc,'split',{delay:2.4}))}};

/* ---------- 8 · 2025 ---------- */
H.y2025={prep(){$('#kroute').innerHTML=''},enter(sc){ripple($('.rip',sc),3,1.1);
    later(()=>B.strokes($('#kroute'),['M18 88 L30 64 L52 58 L62 36 L84 16'],{dur:1,snd:d=>S.noise(d,'bandpass',2200,3000,.03,2)}),.8);
    B.ready(sc,4.4,B.say(sc,'y25',{delay:2.6,els:['#bq'],onLine:()=>S.pen(1.3)}))}};

/* ---------- 9 · the steps changed ---------- */
let motes=0;
function startMotes(cv){cancelAnimationFrame(motes);if(RM)return;const w=cv.width=cv.clientWidth*2,h=cv.height=cv.clientHeight*2,g=cv.getContext('2d');
  const P=Array.from({length:40},()=>({x:Math.random()*w,y:Math.random()*h,r:(.6+Math.random()*1.6)*w/540,v:.1+Math.random()*.3,p:Math.random()*6}));
  const f=t=>{g.clearRect(0,0,w,h);for(const m of P){m.y-=m.v*w/1000;m.x+=Math.sin(t/1400+m.p)*.25;if(m.y<0)m.y=h;g.globalAlpha=.35+.35*Math.sin(t/700+m.p);g.fillStyle='#fff1c8';g.beginPath();g.arc(m.x,m.y,m.r,0,7);g.fill()}motes=requestAnimationFrame(f)};motes=requestAnimationFrame(f)}
H.last={prep(){this.tl&&this.tl.kill();gsap.set(['#pu .gl','#pu .card'],{opacity:0});gsap.set('#pu .card',{y:8});gsap.set('#pu u',{width:0})},
  enter(sc){startMotes($('.motes',sc));const pu=$('#pu'),gl=$('.gl',pu),cd=$('.card',pu),bar=$('u',pu);
    if(!RM)this.tl=gsap.timeline({delay:2.2}).add(()=>S.buzz(1)).to(gl,{opacity:1,duration:.3}).to(cd,{opacity:1,y:0,duration:.4,ease:'back.out(2)'},'<.1')
      .to(bar,{width:'100%',duration:1.4,ease:'power1.inOut'}).add(()=>S.ting()).to([gl,cd],{opacity:0,duration:.8},'+=1.2');
    B.ready(sc,1,B.say(sc,'last',{delay:.6}))},
  leave(){cancelAnimationFrame(motes)}};


B.boot();
}
