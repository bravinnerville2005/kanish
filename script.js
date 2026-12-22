const PHOTOS=["images/photo-1.jpg", "images/photo-21.jpg", "images/photo-3.jpg", "images/photo-4.jpg", "images/photo-5.jpg"];
const $=s=>document.querySelector(s),r=Math.random,C=['#7c4db8','#c9aeea','#8d899c','#3b1c5a','#fff'];
let d=0;$('h1').innerHTML=['Happy','birthday,','Kanish'].map(w=>'<span style="display:block" aria-hidden="true">'+[...w].map(c=>'<b style="animation-delay:'+(d++*.06)+'s">'+c+'</b>').join('')+'</span>').join('');
for(let i=0;i<10;i++){const b=document.createElement('i');b.className='bal';b.style.cssText=`left:${i*10+r()*5}%;background:${C[i%3]};animation-duration:${9+r()*8}s;animation-delay:${r()*6}s`;$('header').append(b)}
PHOTOS.forEach((p,i)=>$('main').insertAdjacentHTML('beforeend',`<section><figure><div class="win"><img src="${p}" alt="Birthday memory ${i+1}"></div><figcaption>${NOTES[i][1]}</figcaption></figure><h2>${NOTES[i][0]}</h2></section>`));
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.25});document.querySelectorAll('section').forEach(s=>io.observe(s));
function party(){for(let i=0;i<90;i++){const c=document.createElement('i');c.className='c';c.style.cssText=`left:${r()*100}%;background:${C[i%5]};animation-delay:${r()}s`;document.body.append(c);setTimeout(()=>c.remove(),4200)}}
$('#env').onclick=function(){this.onclick=null;this.classList.add('open');setTimeout(()=>{$('#gate').classList.add('gone');document.body.classList.remove('shut');scrollTo(0,0);$('header').classList.add('go');party()},1900)};
$('#more').onclick=party;
addEventListener('scroll',()=>$('#bar').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%',{passive:true});
