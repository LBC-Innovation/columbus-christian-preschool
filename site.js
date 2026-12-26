{
const $=i=>document.getElementById(i),menu=document.querySelector('.menu'),nav=$('nav');
const shut=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open')));
nav.addEventListener('click',e=>e.target.closest('a')&&shut());
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&nav.classList.contains('open')){shut();menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))shut()});
const f=$('f');
if(f){
const decks=[...document.querySelectorAll('.deck')],seen=new Set,turn=()=>{const v=decks.filter(k=>seen.has(k)).pop();decks.forEach(k=>k.classList.toggle('run',k==v&&!document.hidden))},eye=new IntersectionObserver(e=>{e.forEach(x=>x.intersectionRatio>=.5?seen.add(x.target):seen.delete(x.target));turn()},{threshold:.5});
document.addEventListener('visibilitychange',turn);
for(const k of decks){eye.observe(k);const t=k.querySelector('.track'),b=[...k.querySelectorAll('.pips button:not(.hold)')],hold=k.querySelector('.hold'),step=()=>t.children[1].offsetLeft-t.children[0].offsetLeft,at=()=>Math.round(t.scrollLeft/step()),go=n=>t.scrollTo({left:Math.max(0,Math.min(b.length-1,n))*step(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
b.forEach((x,n)=>x.addEventListener('click',()=>go(n)));t.addEventListener('scroll',()=>{const n=at();b.forEach((x,i)=>i==n?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'))},{passive:true});
k.querySelector('.pips').addEventListener('animationend',e=>{if(e.animationName=='fill')go((at()+1)%b.length)});
hold.addEventListener('click',()=>hold.setAttribute('aria-label',k.classList.toggle('off')?'Resume automatic paging':'Pause automatic paging'));
for(const[n,v]of[['touchstart',1],['touchend',0],['touchcancel',0]])t.addEventListener(n,()=>k.classList.toggle('touch',!!v),{passive:true});
t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(at()+d)}});
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){k.querySelectorAll('img').forEach(x=>x.loading='eager');o.disconnect()}},{rootMargin:'800px'}).observe(k)}
const mast=$('mast');if(mast){const d=[...document.querySelectorAll('.dots i')];mast.addEventListener('scroll',()=>{const n=Math.round(mast.scrollLeft/mast.clientWidth);d.forEach((x,i)=>x.classList.toggle('on',i==n))},{passive:true});const tab=()=>matchMedia('(max-width:600px)').matches?mast.tabIndex=0:mast.removeAttribute('tabindex');tab();addEventListener('resize',tab)}
const dock=document.querySelector('.dock');
new IntersectionObserver(x=>dock.classList.toggle('away',x[0].isIntersecting)).observe(f);
const rad=(n,v,l,c,i)=>`<label><input type="radio" name="${n}" id="${n}-${i}" value="${v}" ${c?'checked':''}><span>${l}</span></label>`;
document.documentElement.classList.add('js');
$('ages').innerHTML=['Twos','Threes','Fours'].map((a,i)=>rad('age',a,a,i==1,i)).join('');
$('days').innerHTML=[[2,'Two'],[3,'Three'],[5,'Five']].map((d,i)=>rad('day',d[0],d[1],i==2,i)).join('');
const WD=['Monday','Tuesday','Wednesday','Thursday','Friday'];
$('morn').innerHTML=WD.map(d=>`<label><input type="checkbox" name="morn" value="${d}"><span>${d.slice(0,3)}</span></label>`).join('');
// 2026-27 rates from the registration form: tuition, registration, supplies for twos and threes, supplies for fours.
const R={5:[350,170,185,195],3:[270,160,175,185],2:[230,150,165]},W={5:'Monday to Friday',3:'Monday, Wednesday and Friday',2:'Tuesday and Thursday'},N={2:'two',3:'three',5:'five'};
const val=n=>document.querySelector(`[name=${n}]:checked`)?.value;
const show=()=>{const age=val('age'),four=age=='Fours',two=$('day-0');two.disabled=four;if(four&&two.checked)$('day-1').checked=true;
const d=val('day'),r=R[d],off=$('sib').checked?10:0;
$('when').textContent=W[d]+', 9:00 to 1:00';
$('mo').textContent='$'+(r[0]-off);$('fees').innerHTML=[['Registration, once a year','$'+(r[1]-off)],['Supplies, once a year','$'+(four?r[3]:r[2])]].concat(off?[['Sibling discount','$10 off tuition and registration']]:[]).map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('');
$('rate').textContent=val('st')=='2027'?'Rates for 2027-28 aren’t on this page yet. Ask us when you visit.':''};
$('plan').addEventListener('change',show);show();
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{const l=$('reel');l.scrollBy({left:b.dataset.go*l.clientWidth*.7,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}));
document.querySelectorAll('[data-age]').forEach(a=>a.addEventListener('click',()=>{document.querySelector(`[name=age][value=${a.dataset.age}]`).checked=true;$(a.dataset.age=='Fours'?'day-1':'day-0').checked=true;show();carry()}));
// Once a parent has picked a class, every tour button carries it into the form.
const carry=()=>{if(!$('a'))return;$('a').value=val('age');$('a-e').textContent='';$('yp').hidden=false;$('yp').textContent=`${val('age')}, ${N[val('day')]} days a week, ${val('st')=='2027'?'fall 2027':'this school year'}`};
$('plan').addEventListener('change',carry);
$('useplan').addEventListener('click',carry);
$('a').addEventListener('change',()=>$('yp').hidden=true);
const digits=s=>s.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'');
const rules={n:v=>v.trim()?'':'Enter your name.',t:v=>/^[\d\s().+-]+$/.test(v)&&digits(v).length==10?'':'Enter a 10-digit phone number.',e:v=>!v||/^\S+@\S+\.\S+$/.test(v)?'':'Check the email address.',a:v=>v?'':'Choose a class, or Not sure yet.'};
const check=i=>{const m=rules[i]($(i).value);$(i+'-e').textContent=m;$(i).setAttribute('aria-invalid',!!m);return m};
// Clear an error while typing, not on leaving the field, so nothing moves under a tap.
Object.keys(rules).forEach(i=>$(i).addEventListener('input',()=>$(i+'-e').textContent&&check(i)));
f.addEventListener('submit',e=>{e.preventDefault();const bad=Object.keys(rules).filter(check);
if(bad.length){$('sumerr').textContent='Please fix the fields marked below.';$(bad[0]).focus();return}
const days=[...document.querySelectorAll('[name=morn]:checked')].map(x=>x.value),d=document.createElement('div');d.innerHTML='<h3 tabindex="-1">Thank you</h3><p style="margin-top:12px"></p><p class="small">Preview only: this request was not sent.</p>';
d.children[1].textContent=days.length?`We'll call to set up a ${days.length>1?days.slice(0,-1).join(', ')+' or '+days.at(-1):days[0]} morning visit.`:"We'll call you back.";f.replaceChildren(d);d.firstChild.focus({preventScroll:true});f.scrollIntoView()});
}}
