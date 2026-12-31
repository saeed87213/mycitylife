/* Safari zooms the page on two quick taps or two fingers: stop that, the buttons still get every tap */
(()=>{let last=0;
const s=document.createElement('style');s.textContent=':where(*){touch-action:pan-x pan-y}';document.head.appendChild(s);
document.addEventListener('touchend',e=>{const now=Date.now(),quick=now-last<400;last=now;const t=e.target;if(!quick||!e.cancelable||t.closest('input,textarea,select'))return;e.preventDefault();const b=t.closest('button,a,label,[onclick]');if(b&&!b.disabled)b.click()},{passive:false});
for(const n of['gesturestart','gesturechange','dblclick'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
})();
