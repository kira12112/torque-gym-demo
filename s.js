(function(){
var root=document.documentElement,clamp=function(v){return Math.max(0,Math.min(1,v))};
var rules=document.getElementById('rules'),progs=document.getElementById('programs'),track=document.getElementById('track');
var reps=document.getElementById('reps'),rfill=document.getElementById('rfill'),rl=document.querySelectorAll('.rule');
function prog(el){var r=el.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))}
function f(){
 root.style.setProperty('--p',clamp(scrollY/innerHeight));
 var a=prog(rules);
 var n=Math.round(a*500);reps.textContent=String(n).padStart(3,'0');rfill.style.width=(a*100)+'%';
 var act=Math.min(2,Math.floor(a*3));rl.forEach(function(x,i){x.classList.toggle('on',i===act)});
 var b=prog(progs),max=track.scrollWidth-innerWidth+parseFloat(getComputedStyle(track).paddingLeft)*2;
 track.style.transform='translateX('+(-b*Math.max(0,max))+'px)';
}
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
document.getElementById('jf').addEventListener('submit',function(e){e.preventDefault();document.getElementById('note').textContent='This is a demo design. Nothing was sent or saved.'});
})();
