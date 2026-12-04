(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[294],{6046:(e,t,s)=>{"use strict";var l=s(6658);s.o(l,"useRouter")&&s.d(t,{useRouter:function(){return l.useRouter}})},6065:(e,t,s)=>{Promise.resolve().then(s.bind(s,8599))},8599:(e,t,s)=>{"use strict";s.r(t),s.d(t,{default:()=>n});var l=s(5155),r=s(2115),o=s(6046);
// Scheduled break between /test2 and /test3: 10 minutes, then a "Resume Testing Now" button.
// The end time is kept in localStorage so reloading the page does not restart the break.
const BREAK_SECONDS=600,KEY="break_ends_at",STALE_MS=36e5;
const CSS=".kb-root{position:relative;min-height:600px;height:100vh;background:#1c1c1c;color:#fff;overflow:hidden}"+
".kb-left{position:absolute;left:25%;top:46%;transform:translate(-50%,-50%)}"+
".kb-timer{box-sizing:border-box;width:clamp(200px,16.4vw,300px);height:clamp(105px,8.6vw,157px);border:1px solid #8c8c8c;border-radius:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}"+
".kb-label{margin:0;font-size:16px;font-weight:600;line-height:1.3}"+
".kb-time{margin:0;font-size:clamp(48px,4.19vw,76px);font-weight:700;line-height:1.1;font-variant-numeric:tabular-nums}"+
".kb-resume{position:absolute;top:calc(100% + 24px);left:50%;transform:translateX(-50%);white-space:nowrap;height:48px;padding:0 24px;border:0;border-radius:999px;background:#ffd414;color:#000;font-size:16px;font-weight:700;cursor:pointer}"+
".kb-resume:hover{background:#f5c800}"+
".kb-resume:focus-visible{outline:2px solid #fff;outline-offset:2px}"+
".kb-right{position:absolute;left:50%;top:20%;width:380px;max-width:calc(50% - 40px)}"+
".kb-title{margin:0 0 16px;font-size:28px;font-weight:600;line-height:1.25}"+
".kb-text{margin:0 0 16px;font-size:16px;line-height:1.5}"+
".kb-rules{font-weight:700}"+
".kb-list{margin:0;padding-left:1.25em;list-style:decimal;font-size:16px;line-height:1.5}"+
".kb-list li{margin:0 0 8px;padding-left:2px}"+
".kb-brand{position:absolute;left:40px;bottom:40px;margin:0;font-size:16px;font-weight:700}"+
"@media (max-width:760px){.kb-root{height:auto;min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:40px 20px 120px;box-sizing:border-box;gap:40px}"+
".kb-left{position:relative;left:auto;top:auto;transform:none;padding-bottom:72px}.kb-resume{top:auto;bottom:0}"+
".kb-right{position:static;width:100%;max-width:380px}}";
function fmt(e){let t=Math.floor(e/60),s=e%60;return t+":"+(s<10?"0":"")+s}
function endsAt(){let e=Date.now(),t=parseInt(localStorage.getItem(KEY)||"",10);return(!t||t<e-STALE_MS||t>e+1e3*BREAK_SECONDS)&&(t=e+1e3*BREAK_SECONDS,localStorage.setItem(KEY,String(t))),t}
function n(){let[e,t]=(0,r.useState)(BREAK_SECONDS),c=(0,o.useRouter)();(0,r.useEffect)(()=>{let e=endsAt(),s=()=>{let l=Math.max(0,Math.ceil((e-Date.now())/1e3));t(l),l<=0&&clearInterval(a)},a=setInterval(s,250);return s(),()=>clearInterval(a)},[]);
return(0,l.jsxs)("div",{className:"kb-root",children:[(0,l.jsx)("style",{children:CSS}),
(0,l.jsxs)("div",{className:"kb-left",children:[(0,l.jsxs)("div",{className:"kb-timer",role:"timer",children:[(0,l.jsx)("p",{className:"kb-label",children:"Remaining Break Time:"}),(0,l.jsx)("p",{className:"kb-time",children:fmt(e)})]}),
e<=0&&(0,l.jsx)("button",{type:"button",className:"kb-resume",onClick:()=>{localStorage.removeItem(KEY),c.push("/test3")},children:"Resume Testing Now"})]}),
(0,l.jsxs)("div",{className:"kb-right",children:[(0,l.jsxs)("h1",{className:"kb-title",children:["Take a Break: Do Not Close",(0,l.jsx)("br",{}),"Your Device"]}),
(0,l.jsxs)("p",{className:"kb-text",children:["After the break, a ",(0,l.jsx)("strong",{children:"Resume Testing Now"})," button will appear and you'll start the next section."]}),
(0,l.jsx)("p",{className:"kb-text kb-rules",children:"Follow these rules during the break:"}),
(0,l.jsxs)("ol",{className:"kb-list",children:[(0,l.jsx)("li",{children:"Do not disturb students who are still testing."}),(0,l.jsx)("li",{children:"Do not exit the app or close your laptop."}),(0,l.jsx)("li",{children:"Do not access phones, smartwatches, textbooks, notes, or the internet."}),(0,l.jsx)("li",{children:"Do not eat or drink near any testing device."}),(0,l.jsx)("li",{children:"Do not speak in the testing room; outside the room, do not discuss the exam with anyone."})]})]}),
(0,l.jsx)("p",{className:"kb-brand",children:"Kz Sat"})]})}}},e=>{var t=t=>e(e.s=t);e.O(0,[441,587,358],()=>t(6065)),_N_E=e.O()}]);
