/* The playable hero: Sylvia's charm pile, live, where the video loop used to sit.
   Same hook as nv.js (window.NH_mount(canvas, cfg, mode) -> {stop, quiet}). Load it straight after nv.js:
   nv.js stays as the backup, so anyone whose browser can't run this still gets the video.
   Needs pile-w, charms-w, tag-w, pile-p, charms-p and tag-p (.webp) next to it. */
(function(){
'use strict';
var BASE=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,''),video=window.NH_mount;
var css=document.createElement('style');
css.textContent='.pile{position:absolute;overflow:hidden;background:transparent}.pile .pile-host{position:absolute;inset:0;display:block}'+
 'html.pile-on #radio,html.pile-on .spraybtn{display:none!important}'+
 'html.pile-on div:has(>.hero-hello),html.pile-on .ph-hero .ph-hero-in{pointer-events:none;transition:opacity .25s}html.pile-on div:has(>.hero-hello) a,html.pile-on .ph-hero .ph-hero-in a,html.pile-on .ph-hero .ph-hero-in button{pointer-events:auto}'+
 'html.pile-on .ph-hero .ph-lang-sw button{padding:0 8px;letter-spacing:.03em}html.pile-on .ph-hero .ph-lang-sw{padding:3px;height:40px;box-sizing:border-box;align-items:center}html.pile-on .ph-hero .ph-lang{top:calc(env(safe-area-inset-top,0px) + 15px)!important}@media(max-width:389px){html.pile-on .ph-hero .ph-links{flex-wrap:nowrap!important;gap:8px!important}html.pile-on .ph-hero .ph-links .ph-btn{padding:0 13px!important;font-size:13px!important;white-space:nowrap}}'+
  'html.pile-on div:has(>.hero-hello){gap:12px!important}'+
 
 'html.pile-on #top>:first-child>div[aria-hidden][style*="height: 140px"]{display:none!important}'+
 'html.pile-busy div:has(>.hero-hello),html.pile-busy .ph-hero .ph-hero-in{opacity:0;visibility:hidden}'+
 'html.pile-on .ph-hero .ph-lang{position:absolute;left:12px}';
document.head.appendChild(css);
var MARK="<div id=\"hero\">\n  \n  <canvas id=\"stage\" tabindex=\"0\" role=\"img\" aria-label=\"A pile of neon chains, chrome links and charms around a metal name tag that reads Sylvia Mwihaki. Press Enter to make the charms whirl around the name. Press the matatu for music, or the spray can to sign your name.\"></canvas>\n  <canvas id=\"paint\" aria-hidden=\"true\"></canvas><canvas id=\"wet\" aria-hidden=\"true\"></canvas><div id=\"can\" aria-hidden=\"true\"></div>\n  <button class=\"kb\" id=\"kmusic\" type=\"button\" aria-pressed=\"false\" style=\"left:12px\">Matatu music and night lights</button><button class=\"kb\" id=\"kspray\" type=\"button\" style=\"left:12px\">Pick up the spray can</button>\n  <div id=\"tools\" role=\"toolbar\" aria-label=\"Spray can\"><div id=\"inks\"></div><div id=\"nibs\"></div><div><button class=\"txt\" id=\"unspray\" type=\"button\">Undo</button><button class=\"txt\" id=\"wipe\" type=\"button\">Wipe</button><button class=\"txt\" id=\"done\" type=\"button\">Done</button></div></div>\n  <div id=\"load\" aria-hidden=\"true\"><i></i></div>\n  <div id=\"bar\"><p id=\"hint\">Tap the charms for a fun experience.</p><button id=\"smash\" type=\"button\">Smash it</button></div>\n  <p id=\"oops\">This one needs a browser with WebGL 2 switched on.</p>\n</div>",CSS="\n:host{color-scheme:dark;--bg:#030306;--ink:#fff;--lime:#D6F20B}\n*{box-sizing:border-box}\n\n#hero{user-select:none;-webkit-user-select:none;position:absolute;inset:0;color:#fff;font:400 16px/1.4 \"Inter Tight\",system-ui,sans-serif;overflow:hidden;overflow:clip;background:transparent}\n#stage{position:absolute;inset:0;width:100%;height:100%;display:block;outline:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:pan-y}\n#stage:focus-visible{box-shadow:inset 0 0 0 3px var(--lime)}\n.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n#bar{position:absolute;right:clamp(16px,3vw,40px);bottom:calc(var(--cut,0px) + 42px);z-index:3;display:flex;flex-direction:column;align-items:flex-end;gap:0;pointer-events:none;opacity:0;transition:opacity .6s}\n#bar.on{opacity:1}#bar{inset:0!important;display:block!important}#bar #smash{top:auto!important;bottom:calc(var(--cut,0px) + 30px)!important;right:clamp(16px,3vw,40px)!important;height:36px!important;padding:0 15px!important;font-size:13px!important}#bar #hint{bottom:calc(var(--cut,0px) + 80px)!important}.ph #bar #hint{bottom:14px!important;left:16px!important;right:auto!important;text-align:left!important;font-size:11px!important}.ph #bar #smash{top:auto!important;bottom:7px!important;right:16px!important;left:auto!important;transform:none;height:26px!important;padding:0 12px!important;font-size:11.5px!important;border-width:1.5px!important}#bar #hint{position:absolute;right:clamp(16px,3vw,40px);bottom:calc(var(--cut,0px) + 58px)}.ph #bar #smash{top:calc(env(safe-area-inset-top,0px) + 15px);right:calc(env(safe-area-inset-right,0px) + 68px);height:40px}.ph #bar #hint{bottom:var(--hintb,198px);left:16px;right:16px}\n#hint{margin:0;max-width:none;white-space:nowrap;text-wrap:balance;font-size:13px;line-height:1.35;text-align:right;text-shadow:0 1px 12px #000,0 0 3px #000;transition:opacity .4s}\n#smash{pointer-events:auto;flex:none;height:52px;padding:0 24px;border-radius:999px;background:#0A0709b3;color:#fff;border:2px solid #D6F20B;font:700 16px/1 \"Inter Tight\",system-ui,sans-serif;cursor:pointer;transition:transform .15s;position:absolute;top:calc(env(safe-area-inset-top,0px) + 18px);right:calc(env(safe-area-inset-right,0px) + 78px);height:46px;padding:0 20px;font-size:15px}\n#smash:hover{transform:scale(1.05)}#smash:active{transform:scale(.95)}\n#smash:focus-visible{outline:3px solid #fff;outline-offset:3px}\n#load{pointer-events:none;position:absolute;left:50%;top:50%;width:160px;height:3px;margin-left:-80px;border-radius:3px;background:#ffffff22;overflow:hidden;transition:opacity .3s}\n#load i{display:block;height:100%;width:0;background:var(--lime)}\n#oops{position:absolute;inset:0;display:none;place-items:center;text-align:center;padding:24px}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n#paint,#wet{position:absolute;left:0;top:0;pointer-events:none}\n#paint,#wet{width:100%;height:100%}\n.spraying #wet{pointer-events:auto;cursor:none;touch-action:none}\n.spraying #smash{visibility:hidden}\n#can{position:absolute;left:0;top:0;z-index:2;display:none;pointer-events:none;border-radius:50%;background:var(--c);box-shadow:0 0 0 2px #fff,0 0 0 3.5px #000a,0 0 14px 5px var(--c)}\n#tools{position:absolute;left:50%;bottom:calc(var(--cut,0px) + 34px);z-index:4;transform:translate(-50%,24px);display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;width:max-content;max-width:calc(100% - 24px);padding:8px 12px;border-radius:28px;background:#0b0a10e8;opacity:0;visibility:hidden;transition:opacity .25s,transform .35s cubic-bezier(.2,1.4,.4,1),visibility .25s}\n.spraying #tools{opacity:1;visibility:visible;transform:translate(-50%,0)}\n#tools div{display:flex;align-items:center}\n#tools button{height:44px;min-width:44px;padding:0;border:0;border-radius:22px;background:none;color:#fff;font:600 15px/1 \"Inter Tight\",system-ui,sans-serif;cursor:pointer;display:grid;place-items:center}\n#tools i{display:block;border-radius:50%;background:var(--c,#fff);transition:transform .2s,box-shadow .2s}\n#tools .ink i{width:26px;height:26px}\n#tools [aria-pressed=true] i{box-shadow:0 0 0 3px #0b0a10,0 0 0 5px #fff}\n#tools .txt{padding:0 12px}#tools .txt:hover{background:#ffffff1c}\n#tools #done{background:var(--lime);color:#0a0a0a;padding:0 20px;margin-left:4px}\n#tools button:focus-visible,.kb:focus-visible{outline:3px solid #fff;outline-offset:2px}\n.kb{position:absolute;top:12px;z-index:5;height:44px;padding:0 20px;border:0;border-radius:22px;background:var(--lime);color:#0a0a0a;font:600 16px/1 \"Inter Tight\",system-ui,sans-serif}\n.kb:not(:focus-visible){width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%)}\n.ph #bar{right:calc(env(safe-area-inset-right,0px) + 68px);top:calc(env(safe-area-inset-top,0px) + 15px);bottom:auto}\n.ph #smash{height:40px;padding:0 11px;font-size:14px;background:#0A0709b3;color:#fff;border:2px solid #D6F20B}\n#hint .lp{display:none}.ph #hint .lw{display:none}.ph #hint .lp{display:inline;white-space:nowrap}.ph #hint{position:absolute;top:auto;bottom:var(--hintb,190px);left:16px;right:16px;max-width:none;text-align:center;font-size:12px;line-height:1.35}\n.ph #tools{row-gap:0;column-gap:6px;padding:6px 8px;bottom:18px}.ph #tools .ink,.ph #nibs button{min-width:40px;width:40px}\n@media(max-width:380px){.ph #bar{right:calc(env(safe-area-inset-right,0px) + 68px)}}\n.kb{display:none}\n";
function able(){try{var c=document.createElement('canvas').getContext('webgl2');if(!c)return false;var x=c.getExtension('WEBGL_lose_context');x&&x.loseContext();return true}catch(e){return false}}
var ok=able();
window.NH_mount=function(canvas,cfg,view){
 var host=canvas.parentElement;if(!ok||!host||!host.attachShadow)return video?video(canvas,cfg,view):null;
 if(getComputedStyle(host).position==='static')host.style.position='relative';
 canvas.style.visibility='hidden';if(cfg&&cfg.input)cfg.input.style.display='none';
 var phone=view==='phone',box=document.createElement('div'),el=document.createElement('div'),bin=new AbortController(),api={},back=null;
 box.className='nv pile';box.style.pointerEvents='auto';box.style.zIndex=canvas.style.zIndex||0;el.className='pile-host';box.appendChild(el);
 var root=el.attachShadow({mode:'open'});root.innerHTML='<style>'+CSS+'</style>'+MARK;if(phone)root.getElementById('hero').classList.add('ph');
 host.insertBefore(box,canvas.nextSibling);
 function place(){box.style.left=canvas.offsetLeft+'px';box.style.top=canvas.offsetTop+'px';box.style.width=canvas.offsetWidth+'px';box.style.height=canvas.offsetHeight+'px'}
 place();var ro=window.ResizeObserver?new ResizeObserver(function(){place();window.dispatchEvent(new Event('resize'))}):null;
 function on(t,n,f){t.addEventListener(n,f,{signal:bin.signal})}
 var H=document.documentElement;H.classList.add('pile-on');
 function off(){H.classList.remove('pile-on','pile-busy');window.__pileReady=false;window.__pileAt=null;if(ro)ro.disconnect();try{api.stop&&api.stop()}catch(e){}bin.abort();box.remove()}
 function bail(){if(back)return;off();back=video?video(canvas,cfg,view):{stop:function(){},quiet:function(){}}}
 var waiting=!!document.getElementById('countdown');
 try{live(root,box,phone,waiting,on,bin,api,bail);window.__pileAt=function(){return api.at&&api.at()}}catch(e){bail()}
 if(ro&&!back)ro.observe(canvas);
 return{stop:function(){if(back){back.stop&&back.stop();return}off();canvas.style.visibility='';if(cfg&&cfg.input)cfg.input.style.display=''},quiet:function(){}}
};
function live(root,frameEl,phone,waiting,on,bin,api,bail){let dead=false;

/* Where every piece sits. w = wide screens, p = phones. */
const DATA={w:{"W":1344,"H":756,"plate":[-130,-640,1604.0,1470.0],"atlas":[2048,2752],"tag":{"x":390,"y":320,"w":600,"h":270,"cx":688.0,"cy":466.0},"orbit":["ps","heart","254","cursor","shield","camera","ai","scis","pinkfl","wheel","star","kenya","swatch","bean","bracelet"],"ring":[548.0,238.0,57.0,672.0,380.0,-0.12217304763960307],"items":[{"n":"can","k":"hang","a":[1270.0,330.0],"c":[1296.0,462.0],"o":[1268.94,377.95],"uv":[961,28,217,656],"r":46.0,"amp":0.035,"w":3.6,"det":2,"lit":1.05,"q":0.205},{"n":"matatu","k":"hang","a":[230.0,547.0],"c":[184.0,713.0],"o":[72.17599999999999,597.0],"uv":[28,28,877,742],"r":92.0,"amp":0.035,"w":3.6,"det":2,"lit":1.05,"q":0.232},{"n":"ae","k":"hang","a":[958.0,641.0],"c":[958.0,739.0],"o":[913.1020408163265,665.3673469387755],"uv":[1184,1828,184,239],"r":44.0,"amp":0.035,"w":3.6,"det":1,"lit":1.25,"q":0.2245},{"n":"id","k":"hang","a":[345.0,492.0],"c":[352.0,612.0],"o":[307.64285714285717,541.7142857142858],"uv":[1424,1828,176,228],"r":42.0,"amp":0.035,"w":3.6,"det":1,"lit":1.25,"q":0.2143},{"n":"eod","k":"hang","a":[139.0,246.0],"c":[141.0,338.0],"o":[91.04546184857685,289.78371551089816],"uv":[28,1392,391,380],"r":36.0,"amp":0.035,"w":3.6,"det":2,"lit":1.08,"q":0.1358},{"n":"chair","k":"hang","a":[1015.0,480.0],"c":[1006.0,556.0],"o":[957.3398507972609,491.30542439103124],"uv":[28,826,378,510],"r":42.0,"amp":0.035,"w":3.6,"det":2,"lit":1.08,"q":0.1823},{"n":"nairobi","k":"hang","a":[497.0,190.0],"c":[486.0,262.0],"o":[428.32877530904614,199.18523246328039],"uv":[462,826,450,497],"r":44.0,"amp":0.035,"w":3.6,"det":2,"lit":1.08,"q":0.1775},{"n":"leafR","k":"hang","a":[1112.0,175.0],"c":[1143.5,181.6],"o":[1098.0,140.0],"uv":[28,2199,169,196],"r":42.0,"amp":0.105,"w":6},{"n":"pdaisy","k":"pin","a":[842.0,95.0],"c":[854.7,101.4],"o":[780.5,31.0],"uv":[821,1828,307,262],"r":69.8,"amp":0.105,"w":5},{"n":"leaf","k":"hang","a":[880.0,335.0],"c":[874.7,248.9],"o":[808.0,162.5],"uv":[849,1392,264,365],"r":84.2,"amp":0.052,"w":6},{"n":"leafBL","k":"hang","a":[552.0,548.0],"c":[472.8,603.1],"o":[399.0,525.0],"uv":[433,1828,332,306],"r":76.0,"amp":0.07,"w":5},{"n":"bracelet","k":"hang","a":[964.0,187.0],"c":[997.8,144.7],"o":[941.0,93.0],"uv":[1656,1828,240,213],"r":53.0,"amp":0.105,"w":6},{"n":"ai","k":"hang","a":[1100.0,170.0],"c":[1070.5,241.2],"o":[982.0,163.0],"uv":[28,1828,349,315],"r":80.2,"amp":0.087,"w":5.5},{"n":"kenya","k":"hang","a":[1086.0,447.0],"c":[1154.2,559.5],"o":[1035.5,433.0],"uv":[1234,28,465,560],"r":133.0,"amp":0.079,"w":4.2},{"n":"camera","k":"hang","a":[1040.0,605.0],"c":[1040.4,652.0],"o":[986.5,597.0],"uv":[253,2199,234,195],"r":51.5,"amp":0.157,"w":7},{"n":"ps","k":"hang","a":[325.0,197.0],"c":[347.5,269.9],"o":[259.5,187.0],"uv":[1442,1392,357,334],"r":82.2,"amp":0.105,"w":5.2},{"n":"star","k":"hang","a":[176.0,290.0],"c":[219.0,281.0],"o":[173.0,240.5],"uv":[1577,2199,172,162],"r":36.0,"amp":0.209,"w":8},{"n":"d4","k":"digit","a":[354.0,410.0],"c":[355.8,378.3],"o":[321.5,339.0],"uv":[28,2451,134,154],"r":31.5,"amp":0.0,"w":0},{"n":"d5","k":"digit","a":[298.0,425.0],"c":[296.5,388.6],"o":[264.0,345.5],"uv":[972,2199,135,178],"r":37.5,"amp":0.0,"w":0},{"n":"d2","k":"digit","a":[246.0,430.0],"c":[244.7,394.5],"o":[210.0,353.0],"uv":[1384,2199,137,167],"r":34.8,"amp":0.0,"w":0},{"n":"stylus","k":"hang","a":[74.0,388.0],"c":[95.7,430.7],"o":[42.0,360.0],"uv":[1169,1392,217,344],"r":79.0,"amp":0.122,"w":4.6},{"n":"heart","k":"hang","a":[1159.0,388.0],"c":[1161.6,412.7],"o":[1126.0,380.0],"uv":[1059,2451,137,134],"r":27.2,"amp":0.209,"w":7.5},{"n":"pantone","k":"hang","a":[187.0,549.0],"c":[161.3,583.9],"o":[118.0,536.5],"uv":[741,2199,175,188],"r":40.0,"amp":0.209,"w":6},{"n":"daisy","k":"pin","a":[690.0,272.0],"c":[691.6,271.3],"o":[523.0,152.0],"uv":[968,826,665,478],"r":159.2,"amp":0.07,"w":4.5},{"n":"shield","k":"hang","a":[1000.0,268.0],"c":[988.4,340.7],"o":[917.5,244.5],"uv":[1689,826,291,391],"r":90.8,"amp":0.122,"w":5.5},{"n":"pinkfl","k":"hang","a":[690.0,566.0],"c":[675.2,644.8],"o":[594.5,554.0],"uv":[475,1392,318,370],"r":85.5,"amp":0.105,"w":5},{"n":"swatch","k":"loose","a":[250.0,48.0],"c":[250.0,48.0],"o":[212.64175568573398,12.741256030323939],"uv":[624,2451,167,147],"r":34.8,"amp":0.0,"w":0},{"n":"nib","k":"loose","a":[400.0,700.0],"c":[400.0,700.0],"o":[364.204265572015,652.0839728716759],"uv":[543,2199,142,189],"r":40.2,"amp":0.0,"w":0},{"n":"wheel","k":"loose","a":[124.6,119.5],"c":[124.6,119.5],"o":[86.0,84.5],"uv":[847,2451,156,138],"r":32.0,"amp":0.0,"w":0},{"n":"undo","k":"loose","a":[375.2,90.4],"c":[375.2,90.4],"o":[324.0,55.0],"uv":[1805,2199,197,161],"r":42.2,"amp":0.0,"w":0},{"n":"cursor","k":"loose","a":[1086.5,119.6],"c":[1086.5,119.6],"o":[1058.5,89.0],"uv":[1252,2451,117,121],"r":23.2,"amp":0.0,"w":0},{"n":"bean","k":"loose","a":[1211.7,221.6],"c":[1211.7,221.6],"o":[1177.0,183.5],"uv":[218,2451,140,150],"r":30.5,"amp":0.0,"w":0},{"n":"scis","k":"loose","a":[1118.0,54.0],"c":[1118.0,54.0],"o":[1077.4637457801261,6.05408777337442],"uv":[1163,2199,165,174],"r":36.5,"amp":0.0,"w":0},{"n":"fl1","k":"loose","a":[948.0,71.0],"c":[948.0,71.0],"o":[916.0,41.0],"uv":[1425,2451,128,119],"r":25.0,"amp":0.0,"w":0},{"n":"fl2","k":"loose","a":[1200.0,70.0],"c":[1200.0,70.0],"o":[1161.5903191177906,32.848931394554484],"uv":[414,2451,154,149],"r":31.5,"amp":0.0,"w":0}],"ropes":{"nairobi":{"hook":[497,190],"ends":[[-6.789921686582267,-53.37705783327419],[-0.7899216865822665,-53.37705783327419]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[499,190],[514,173],[517,184],[499,202]]},"chair":{"hook":[1015,480],"ends":[[-6.8950931945014755,-55.11359800020853],[-0.8950931945014744,-55.11359800020853]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[1017,476],[1034,470],[1028,496],[1015,500]]},"eod":{"hook":[139,246],"ends":[[-5.935231411457062,-40.06135831620959],[0.06476858854293754,-40.06135831620959]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[122,222],[162,222],[162,237],[122,243]]},"id":{"hook":[345,492],"ends":[[-3.642857142857143,-63.42857142857142],[5.571428571428571,-63.42857142857142]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[349,495],[361,487],[361,508],[349,514]]},"ae":{"hook":[958,641],"ends":[[-3.816326530612245,-66.44897959183673],[5.836734693877551,-66.44897959183673]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[963,629],[975,620],[975,659],[963,663]]},"matatu":{"hook":[230,547],"ends":[[-5.104,-85.376],[6.496,-85.376]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[234,545],[246,540],[247,556],[234,561]]},"can":{"hook":[1270,330],"ends":[[-3.69,-76.25999999999999],[4.1,-76.25999999999999]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[1274,325],[1287,320],[1289,343],[1274,346]]}},"beadY":2700},p:{"W":756,"H":1344,"plate":[0,-540,756.0,2044.0],"atlas":[2048,2816],"tag":{"x":80,"y":545,"w":600,"h":270,"cx":379.0,"cy":675.0},"orbit":["ps","heart","254","cursor","shield","camera","ai","scis","pinkfl","star","kenya","swatch","bracelet"],"ring":[282.0,450.0,48.0,362.0,672.0,-0.10471975511965978],"items":[{"n":"can","k":"hang","a":[584.0,1066.0],"c":[628.0,1236.0],"o":[602.92,1158.1],"uv":[1029,28,201,608],"r":46.0,"amp":0.035,"w":3.6,"det":2,"lit":1.05,"q":0.19},{"n":"matatu","k":"hang","a":[114.0,979.0],"c":[172.0,1226.0],"o":[51.5,1101.0],"uv":[28,28,945,800],"r":92.0,"amp":0.035,"w":3.6,"det":2,"lit":1.05,"q":0.25},{"n":"ae","k":"hang","a":[545.0,1056.0],"c":[545.0,1180.0],"o":[500.1020408163265,1106.3673469387754],"uv":[1445,1861,184,239],"r":44.0,"amp":0.035,"w":3.6,"det":1,"lit":1.25,"q":0.2245},{"n":"id","k":"hang","a":[76.0,640.0],"c":[78.0,802.0],"o":[33.642857142857146,731.7142857142858],"uv":[1685,1861,176,228],"r":42.0,"amp":0.035,"w":3.6,"det":1,"lit":1.25,"q":0.2143},{"n":"eod","k":"hang","a":[198.0,866.0],"c":[186.0,930.0],"o":[137.60654116580884,883.2904744011826],"uv":[28,1437,379,368],"r":35.0,"amp":0.035,"w":3.6,"det":2,"lit":1.08,"q":0.1315},{"n":"chair","k":"hang","a":[667.0,526.0],"c":[664.0,588.0],"o":[619.8663763044924,529.3235244476796],"uv":[1180,884,343,463],"r":40.0,"amp":0.035,"w":3.6,"det":2,"lit":1.08,"q":0.1653},{"n":"nairobi","k":"hang","a":[492.0,836.0],"c":[491.0,931.0],"o":[433.32877530904614,868.1852324632804],"uv":[28,884,450,497],"r":44.0,"amp":0.035,"w":3.6,"det":2,"lit":1.08,"q":0.1775},{"n":"leafR","k":"hang","a":[676.0,300.0],"c":[704.6,309.9],"o":[650.0,268.0],"uv":[722,2232,185,180],"r":39.2,"amp":0.105,"w":6},{"n":"pdaisy","k":"pin","a":[492.0,185.0],"c":[503.5,189.0],"o":[434.0,118.0],"uv":[770,1861,284,276],"r":64.0,"amp":0.105,"w":5},{"n":"leaf","k":"hang","a":[535.0,455.0],"c":[526.5,370.2],"o":[466.0,284.0],"uv":[1579,884,235,373],"r":86.2,"amp":0.052,"w":6},{"n":"leafBL","k":"hang","a":[275.0,965.0],"c":[216.0,1024.2],"o":[150.0,953.0],"uv":[1110,1861,279,275],"r":62.8,"amp":0.07,"w":5},{"n":"bracelet","k":"pin","a":[620.0,230.0],"c":[620.2,230.1],"o":[567.0,178.0],"uv":[265,2232,213,208],"r":46.2,"amp":0.122,"w":6},{"n":"ai","k":"hang","a":[676.0,318.0],"c":[647.0,381.1],"o":[570.0,306.5],"uv":[406,1861,308,297],"r":70.0,"amp":0.087,"w":5.5},{"n":"kenya","k":"hang","a":[604.0,785.0],"c":[642.4,899.4],"o":[531.5,771.5],"uv":[1286,28,453,549],"r":130.2,"amp":0.079,"w":4.2},{"n":"ps","k":"hang","a":[113.0,342.0],"c":[121.2,406.3],"o":[41.0,328.0],"uv":[28,1861,322,315],"r":73.5,"amp":0.105,"w":5.2},{"n":"star","k":"pin","a":[32.0,452.0],"c":[30.8,450.6],"o":[-2.0,414.5],"uv":[213,2505,142,151],"r":31.0,"amp":0.157,"w":8},{"n":"d4","k":"digit","a":[170.0,540.0],"c":[166.8,513.3],"o":[134.5,472.0],"uv":[28,2505,129,156],"r":32.0,"amp":0.0,"w":0},{"n":"d5","k":"digit","a":[120.0,557.0],"c":[116.1,525.9],"o":[85.0,483.0],"uv":[1176,2232,125,168],"r":35.0,"amp":0.0,"w":0},{"n":"d2","k":"digit","a":[72.0,568.0],"c":[69.7,537.6],"o":[35.5,497.0],"uv":[1357,2232,138,164],"r":34.0,"amp":0.0,"w":0},{"n":"stylus","k":"hang","a":[409.8,1217.3],"c":[430.0,1262.0],"o":[378.8073444779392,1192.2802480131543],"uv":[1109,1437,211,338],"r":77.5,"amp":0.122,"w":4.6},{"n":"heart","k":"hang","a":[702.0,616.0],"c":[714.2,639.0],"o":[681.5,610.5],"uv":[1342,2505,120,116],"r":23.0,"amp":0.209,"w":7.5},{"n":"pantone","k":"hang","a":[78.0,1012.0],"c":[66.9,1047.1],"o":[28.0,1001.5],"uv":[963,2232,157,178],"r":37.5,"amp":0.209,"w":6},{"n":"fl3","k":"hang","a":[544.9,29.0],"c":[560.0,52.0],"o":[524.902207047921,15.98408730642609],"uv":[617,2505,140,144],"r":29.0,"amp":0.244,"w":7},{"n":"daisy2","k":"pin","a":[294.0,943.0],"c":[293.9,945.6],"o":[210.5,862.0],"uv":[1376,1437,327,337],"r":77.2,"amp":0.122,"w":4.8},{"n":"daisy","k":"pin","a":[378.0,428.0],"c":[378.9,425.4],"o":[229.5,302.5],"uv":[534,884,590,495],"r":140.5,"amp":0.07,"w":4.5},{"n":"shield","k":"hang","a":[593.0,430.0],"c":[584.2,494.1],"o":[533.0,408.5],"uv":[463,1437,239,354],"r":81.5,"amp":0.122,"w":5.5},{"n":"pinkfl","k":"hang","a":[396.0,1066.0],"c":[381.6,1142.8],"o":[307.5,1056.5],"uv":[758,1437,295,343],"r":78.8,"amp":0.122,"w":5},{"n":"swatch","k":"loose","a":[38.5,874.7],"c":[38.5,874.7],"o":[5.5,838.5],"uv":[411,2505,150,145],"r":30.5,"amp":0.0,"w":0},{"n":"nib","k":"loose","a":[104.0,60.0],"c":[104.0,60.0],"o":[71.05724450194049,13.48167313497197],"uv":[534,2232,132,183],"r":38.8,"amp":0.0,"w":0},{"n":"undo","k":"loose","a":[114.6,195.9],"c":[114.6,195.9],"o":[69.0,161.0],"uv":[1765,2232,177,157],"r":37.2,"amp":0.0,"w":0},{"n":"camera","k":"loose","a":[687.3,1077.3],"c":[687.3,1077.3],"o":[639.5,1015.5],"uv":[28,2232,181,217],"r":47.2,"amp":0.0,"w":0},{"n":"cursor","k":"loose","a":[690.9,197.9],"c":[690.9,197.9],"o":[664.5,168.0],"uv":[1003,2505,109,118],"r":22.5,"amp":0.0,"w":0},{"n":"scis","k":"loose","a":[716.2,703.6],"c":[716.2,703.6],"o":[675.5,661.0],"uv":[1551,2232,158,158],"r":32.5,"amp":0.0,"w":0},{"n":"fl1","k":"loose","a":[577.4,147.6],"c":[577.4,147.6],"o":[548.0,118.0],"uv":[1168,2505,118,117],"r":22.5,"amp":0.0,"w":0},{"n":"fl2","k":"loose","a":[696.8,770.0],"c":[696.8,770.0],"o":[663.5,737.0],"uv":[813,2505,134,133],"r":26.5,"amp":0.0,"w":0}],"ropes":{"nairobi":{"hook":[492,836],"ends":[[-6.789921686582267,-53.37705783327419],[-0.7899216865822665,-53.37705783327419]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[462,806],[513,806],[513,829],[500,837],[485,842],[462,842]]},"chair":{"hook":[667,526],"ends":[[-6.532758943850174,-49.614658651351924],[-0.5327589438501745,-49.614658651351924]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[652,503],[684,503],[680,520],[672,535],[652,532]]},"eod":{"hook":[198,866],"ends":[[-5.84350542984903,-38.68444086882804],[0.15649457015097035,-38.68444086882804]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[203,868],[214,884],[214,897],[204,897],[199,880]]},"id":{"hook":[76,640],"ends":[[-3.642857142857143,-63.42857142857142],[5.571428571428571,-63.42857142857142]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[80,641],[92,636],[92,650],[80,654]]},"ae":{"hook":[545,1056],"ends":[[-3.816326530612245,-66.44897959183673],[5.836734693877551,-66.44897959183673]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[548,1066],[557,1064],[562,1068],[562,1095],[548,1098]]},"matatu":{"hook":[114,979],"ends":[[-5.5,-92.0],[7.0,-92.0]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[117,988],[130,979],[131,999],[117,1004]]},"can":{"hook":[584,1066],"ends":[[-3.42,-70.68],[3.8,-70.68]],"bead":6.642857142857142,"gap":8.571428571428571,"poly":[[560,1040],[601,1040],[600,1052],[594,1070],[584,1083],[572,1090],[560,1092]]}},"beadY":2764}};
const $=i=>root.getElementById(i), cv=$('stage'), TAU=Math.PI*2;
const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)}, rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);

/* ---------- shaders ---------- */
const V_PLATE=`#version 300 es
layout(location=0)in vec2 r;layout(location=1)in vec2 d;uniform mat3 view;uniform vec4 rect;out vec2 uv;out vec2 wp;
void main(){uv=(r-rect.xy)/rect.zw;wp=r;vec3 p=view*vec3(r+d,1.);gl_Position=vec4(p.xy,0.,1.);}`;
const F_PLATE=`#version 300 es
precision highp float;in vec2 uv;in vec2 wp;uniform sampler2D t;uniform float blur,dim,tr;uniform vec4 ta,tb;uniform vec2 tc;uniform sampler2D hm;uniform float hk;out vec4 o;
vec3 ink(vec3 c,vec4 k){float l=mix(dot(c,vec3(.3,.55,.15)),max(c.r,max(c.g,c.b)),.55);vec3 q=l<.62?k.rgb*l/.62:mix(k.rgb,vec3(1.),(l-.62)/.38*.85);return mix(c,q,k.a);}
void main(){vec3 c;
 if(blur>.02){vec2 px=blur*2.6/vec2(textureSize(t,0));float L=log2(1.+blur*1.6);c=vec3(0);float w=0.;
  for(int i=0;i<13;i++){float a=float(i)*2.39996,q=sqrt(float(i)/13.);c+=textureLod(t,uv+vec2(cos(a),sin(a))*q*px*3.,L).rgb;w+=1.;}c/=w;}
 else c=texture(t,uv).rgb;
 c*=dim;vec2 q=abs(uv-.5)-.5;c*=1.-smoothstep(-.035,-.002,q.y);
 float d=length(wp-tc),m=1.-smoothstep(tr-70.,tr,d);c=mix(ink(c,ta),ink(c,tb),m);c+=tb.rgb*tb.a*exp(-pow((d-tr+20.)/34.,2.))*(.12+c)*.9;
 float al=1.;if(hk>0.){al=texture(hm,uv).r;if(al<.01)discard;}o=vec4(c*al,al);}`;
const V_SPR=`#version 300 es
layout(location=0)in vec2 q;uniform mat3 view,m;uniform vec4 uvr;uniform vec2 grow;out vec2 uv;out vec2 lp;
void main(){vec2 p=(q-.5)*grow+.5;lp=p;uv=uvr.xy+p*uvr.zw;vec3 w=view*(m*vec3(p,1.));gl_Position=vec4(w.xy,0.,1.);}`;
const F_SPR=`#version 300 es
precision highp float;in vec2 uv;in vec2 lp;uniform sampler2D t;uniform float a,lod,lit,sh;uniform vec4 tint;out vec4 o;
void main(){vec4 c;
 if(sh>.0){float s=0.;for(int i=0;i<8;i++){float g=float(i)*2.39996;s+=textureLod(t,uv+vec2(cos(g),sin(g))*sqrt(float(i)/8.)*exp2(lod)*1.1/vec2(textureSize(t,0)),lod).a;}o=vec4(0,0,0,s/8.*sh*a);return;}
 c=lod>.05?textureLod(t,uv,lod):texture(t,uv);if(tint.a>0.&&c.a>.004){vec3 q=c.rgb/c.a;float l=mix(dot(q,vec3(.3,.55,.15)),max(q.r,max(q.g,q.b)),.55);q=mix(q,l<.62?tint.rgb*l/.62:mix(tint.rgb,vec3(1.),(l-.62)/.38*.85),tint.a);c.rgb=q*c.a;}o=vec4(min(c.rgb*lit,vec3(c.a)),c.a)*a;}`;
const V_TAG=`#version 300 es
layout(location=0)in vec2 q;uniform mat3 view,rot;uniform vec4 box;uniform vec2 at,ctr,sq;uniform float s,grow;uniform vec2 off;out vec2 uv;
void main(){vec2 k=(q-.5)*grow+.5;uv=k;vec2 l=(box.xy+k*box.zw-ctr)*sq;vec3 p=rot*vec3(l*s,0.);float w=1.+p.z/900.;
 vec3 v=view*vec3(at+off+p.xy/w,1.);gl_Position=vec4(v.xy*w,0.,w);}`;
const F_TAG=`#version 300 es
precision highp float;in vec2 uv;uniform sampler2D t;uniform float a,lod,sh,shine,glint;uniform vec4 tint;out vec4 o;
void main(){if(sh>0.){float s=0.;for(int i=0;i<12;i++){float g=float(i)*2.39996;s+=textureLod(t,uv+vec2(cos(g),sin(g)*2.2)*sqrt(float(i)/12.)*exp2(lod)*1.3/1800.,lod).a;}o=vec4(0,0,0,s/12.*sh*a);return;}
 vec4 c=texture(t,uv,-.4);float b=exp(-pow((uv.x+uv.y*.35-shine)/.07,2.));float g2=exp(-pow((uv.x-glint)/.22,2.))*.22;
 c.rgb=mix(c.rgb,c.rgb*(tint.rgb*1.5+.12),tint.a*.55);vec3 r=c.rgb*(1.+b*.85+g2)+c.a*b*.09;o=vec4(min(r,vec3(c.a)),c.a)*a;}`;
const V_FULL=`#version 300 es
layout(location=0)in vec2 q;out vec2 uv;void main(){uv=q;gl_Position=vec4(q*2.-1.,0.,1.);}`;
/* depth: the same pile again, much closer and out of focus, so the frame is full to its edges whatever its shape */
const F_BG=`#version 300 es
precision highp float;in vec2 uv;uniform sampler2D t;uniform vec4 rc;uniform vec2 shf,px;uniform float k,asp;uniform vec4 tb;out vec4 o;
void main(){vec2 p=vec2(uv.x,1.-uv.y)-.5;vec3 c=vec3(0);float w=0.;for(int i=0;i<28;i++){float a=float(i)*2.39996,q=sqrt((float(i)+.5)/28.);vec3 s=textureLod(t,rc.xy+rc.zw*p+shf+vec2(cos(a),sin(a))*q*px,3.2).rgb;float l=.25+dot(s,s)*2.2;c+=s*l;w+=l;}c/=w;
 c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,1.25);if(tb.a>0.){float l=max(c.r,max(c.g,c.b));c=mix(c,tb.rgb*l,tb.a);}
 float e=length(p*vec2(1.9,1.7));o=vec4(max(c,0.)*k*mix(.16,1.,smoothstep(.45,1.05,e)),1.);}`;
const F_CP=`#version 300 es
precision highp float;in vec2 uv;uniform sampler2D t;uniform float cut;out vec4 o;void main(){o=vec4(0.,0.,0.,1.);}`;
const F_POST=`#version 300 es
precision highp float;in vec2 uv;uniform sampler2D t;uniform vec2 res,light;uniform float lightOn,flash,time,hue,ride,pulse,cut;uniform vec4 head;uniform vec4 w[6];uniform float ws[6];out vec4 o;
vec3 hr(vec3 c,float a){const vec3 k=vec3(.57735);float C=cos(a);return c*C+cross(k,c)*sin(a)+k*dot(k,c)*(1.-C);}
vec3 led(float x){x=fract(x)*4.;vec3 a=vec3(1.,.09,.40),b=vec3(.72,.92,.02),c=vec3(1.,.44,.02),d=vec3(.46,.17,1.);return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):x<3.?mix(c,d,x-2.):mix(d,a,x-3.);}
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float lu(vec2 u){return dot(texture(t,u).rgb,vec3(.3,.59,.11));}
void main(){float asp=res.x/res.y;vec2 p=vec2(uv.x*asp,uv.y);vec2 u=uv;float ca=0.;float o1=0.,o2=0.,o3=0.,o4=0.,o5=0.,o6=0.;
 for(int i=0;i<6;i++){if(ws[i]<=.001)continue;vec2 d=p-vec2(w[i].x*asp,w[i].y);float L=length(d)+1e-4,r=w[i].z;
  if(w[i].w<.5){float k=exp(-pow((L-r)/.055,2.))*ws[i]*smoothstep(.05,.22,r);u-=d/L*k*.021/vec2(asp,1.);ca+=k*.003;}
  else{float hd2=w[i].w>3.5&&w[i].w<4.5?1.1:0.;float b=smoothstep(r-.95-hd2,r-.7-hd2,L)*(1.-smoothstep(r-.02,r,L));float k=exp(-pow((L-r)/.03,2.))*ws[i];u-=d/L*k*.018/vec2(asp,1.);
   if(w[i].w<1.5)o1=max(o1,b);else if(w[i].w<2.5)o2=max(o2,b);else if(w[i].w<3.5)o3=max(o3,b);else if(w[i].w<4.5)o4=max(o4,b);else if(w[i].w<5.5)o5=max(o5,b);else o6=max(o6,b);}}
 vec3 c=ca>.0002?vec3(texture(t,u+vec2(ca,0)).r,texture(t,u).g,texture(t,u-vec2(ca,0)).b):texture(t,u).rgb;
 vec2 e=1.6/res*max(1.,res.y/900.);
 if(o1>0.){float gx=lu(u+vec2(e.x,0))-lu(u-vec2(e.x,0)),gy=lu(u+vec2(0,e.y))-lu(u-vec2(0,e.y));float g=smoothstep(.05,.28,length(vec2(gx,gy)));
  vec2 gr=abs(fract(uv*res/(res.y/22.))-.5);float dots=smoothstep(.09,.05,length(fract(uv*res/(res.y/44.))-.5))*.12;c=mix(c,vec3(.05,.025,.0)+vec3(1.,.6,.05)*(g+dots),o1);}
 if(o2>0.){float z=res.y/110.;vec3 k=vec3(1);for(int j=0;j<3;j++){float a=.26+float(j)*.52;mat2 R=mat2(cos(a),-sin(a),sin(a),cos(a));vec2 g=R*(uv*res)/z;vec2 ce=(floor(g)+.5)*z*R/res;
   float v=1.-pow(texture(t,ce).rgb[j],.7);k[j]=smoothstep(-.12,.12,length(fract(g)-.5)-v*.72);}c=mix(c,k,o2);}
 if(o3>0.)c=mix(c,max(hr(c,p.x*3.+p.y*4.+time*5.),0.)*1.15,o3);
  if(o5>0.){ /* InDesign: the pile gets laid out as a page */
  vec2 g=vec2(uv.x*asp,1.-uv.y)*6.;vec2 id=floor(g/vec2(2.,1.5));float md=mod(id.x+id.y*2.,5.),hh=md==2.?.7:md==4.?.95:.1;vec2 cell=vec2(2.,1.5);vec2 l=g-id*cell;vec3 pg=vec3(.965,.96,.95);float pad=.075;
  vec2 a=vec2(pad),b=cell-pad;bool in_=l.x>a.x&&l.x<b.x&&l.y>a.y&&l.y<b.y;vec3 q=pg;
  if(in_){vec2 n=(l-a)/(b-a);if(hh<.62)q=pow(c,vec3(.82));
   else if(hh<.86){float cols=2.,cx=fract(n.x*cols),row=n.y*11.,ri=floor(row);float len=ri<2.?(ri<1.?1.85:1.2):1.;float X=ri<2.?n.x*cols:cx;float ln=ri<2.?len:(.93-.35*step(.8,hs(vec2(ri,id.x+floor(n.x*cols)*7.))));float on=step(X,ln)*step(.22,fract(row))*step(fract(row),ri<2.?.9:.62)*(ri<2.?1.:step(.04,cx));if(ri==2.)on=0.;q=mix(pg,ri<2.?vec3(.93,.1,.42):vec3(.13),on);}
   else{float di=min(abs(n.x-n.y),abs(n.x+n.y-1.));q=mix(vec3(.88),vec3(.3,.45,1.),smoothstep(.012,.004,di));}}
  vec2 e2=min(abs(l-a),abs(l-b));float fr=(l.x>a.x-.012&&l.x<b.x+.012&&l.y>a.y-.012&&l.y<b.y+.012)?smoothstep(.014,.006,min(e2.x,e2.y)):0.;q=mix(q,vec3(.3,.45,1.),fr*.8);
  vec2 k=abs(l-a);vec2 k2=abs(l-b);float hd=max(max(step(max(k.x,k.y),.035),step(max(k2.x,k2.y),.035)),max(step(max(k.x,k2.y),.035),step(max(k2.x,k.y),.035)));q=mix(q,vec3(.3,.45,1.),hd);
  float gd=smoothstep(.012,.004,abs(fract(g.x+.5)-.5));q=mix(q,vec3(1.,.2,.75),gd*.35);c=mix(c,q,o5);}
 if(o6>0.){float st=floor(uv.y*28.);float sh=(hs(vec2(st,floor(time*12.)))-.5)*.05;vec3 q=vec3(texture(t,uv+vec2(sh,0)).r,texture(t,uv+vec2(sh*.4,0)).g,texture(t,uv-vec2(sh*.6,0)).b);c=mix(c,q*vec3(.95,.85,1.25),o6*.85);}
 vec3 bl=vec3(0);for(int i=0;i<4;i++){vec2 q=vec2(i<2?-1.:1.,i%2==0?-1.:1.);bl+=textureLod(t,u+q*9./res,4.).rgb*.12+textureLod(t,u+q*26./res,5.4).rgb*.13;}
 c+=bl*bl*.26;
 vec2 ld=(uv-light)*vec2(asp,1.);float g=exp(-dot(ld,ld)*13.)*lightOn;c+=c*g*.55*(1.-.75*smoothstep(.45,.95,max(c.r,max(c.g,c.b))));c=mix(c,1.-exp(-c*1.9)*1.,smoothstep(.82,1.5,c)*.5);
 if(ride>.001){float sc=clamp(asp,.5,1.);sc*=sc;vec2 mq=p-vec2(head.x*asp-.1*sqrt(sc),head.y+.05);float mk=exp(-dot(mq,mq)*42./sc);vec3 k=c*mix(.6,1.02,mk);for(int i=0;i<5;i++){float f=float(i);vec2 q=vec2(asp*(.5+.46*sin(time*(.31+f*.07)+f*2.3)),.5+.44*cos(time*(.43-f*.05)+f*1.7));vec2 d=p-q;k+=(c*1.35+.012)*led(f*.25)*exp(-dot(d,d)*8./sc)*(.7+.6*pulse)*(1.-.88*mk);}
  vec2 d=p-vec2(head.x*asp,head.y);for(int i=0;i<2;i++){float a=head.z+float(i)*.2;vec2 D=vec2(cos(a),sin(a));float al=dot(d,D),pr=dot(d,vec2(-D.y,D.x)),wd=.012+max(al,0.)*.13;float b=smoothstep(0.,.05,al)*exp(-pr*pr/(wd*wd))*exp(-al*1.15);k+=b*(c*.85+.03)*mix(.6,1.,sc)*vec3(1.,.93,.74);}
  float L=length(d);k+=vec3(1.,.9,.68)*(exp(-L*L*2200./sc)*.6+exp(-L*22./sc)*.09)*(.8+.4*pulse);
  float e2=min(uv.x,1.-uv.x)*asp;vec3 g=led(uv.y*1.6-time*.42);float cell=fract(uv.y*46.);float on=.55+.45*step(.5,fract(floor(uv.y*46.)*.25-time*1.6));
  k+=g*(smoothstep(.0085,.006,e2)*smoothstep(0.,.18,cell)*smoothstep(1.,.82,cell)*(1.1+.6*pulse)*on+exp(-e2*17.)*(.3+.3*pulse));c=mix(c,k,ride);}
 vec2 vv=uv-.5;c*=1.-dot(vv,vv)*.35;c+=flash*vec3(1.,.97,.92)*(.35+c);
 vec3 fc=c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)/255.;float al=smoothstep(.035,.11,dot(fc,vec3(.3,.59,.11)));o=vec4(fc*al,al);}`;

const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i).name.replace('[0]','');u[k]=gl.getUniformLocation(p,k)}return{p,u}};

/* ---------- scene state ---------- */
let D=null,key='',tex={},atlasA=null,plateL=null,P={},quad,mesh,fbo,ftex,bgT=null,bgF=null,RW=0,RH=0,resK=1;
let visW=1344,KS=1,VV=0,view=new Float32Array(9),VS=1,vw=1,vh=1,ox=0,oy=0;
let charms=[],by={},parts=[],waves=[],queue=[];
let T=0,shake=0,flash=0,mode='wait',drop=null,ae=0,fan=0,fanT=0,chip=null,flood={a:[0,0,0,0],b:[0,0,0,0],r:9999,x:0,y:0},mt=0,buzz=0,riding=false,rideK=0,pulse=0,whirl=null,touched=0;
const mouse={x:0,y:0,wx:0,wy:0,vx:0,vy:0,on:0,sx:.5,sy:.5,lx:.5,ly:.5};
const tag={x:0,y:0,vx:0,vy:0,h:.55,vh:0,ht:.55,rz:0,oz:0,rx:0,ry:0,sq:0,sv:0,a:0,shine:-1,slam:0,hold:0,dy:0,dv:0,dt:0};
let grab=null;

/* ---------- the chain sheet: a springy net the whole pile is printed on ---------- */
const CELL=28;let GX=0,GY=0,NX,NY,rx0,dx,dy,ux,uy,buf;
function makeNet(){NX=Math.ceil(D.plate[2]/CELL)+1;NY=Math.ceil(D.plate[3]/CELL)+1;GX=D.plate[0];GY=D.plate[1];const n=NX*NY;dx=new Float32Array(n);dy=new Float32Array(n);ux=new Float32Array(n);uy=new Float32Array(n);buf=new Float32Array(n*2);
 const rest=new Float32Array(n*2),idx=new Uint16Array((NX-1)*(NY-1)*6);let k=0;
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){rest[(j*NX+i)*2]=GX+i*CELL;rest[(j*NX+i)*2+1]=GY+j*CELL}
 for(let j=0;j<NY-1;j++)for(let i=0;i<NX-1;i++){const a=j*NX+i;idx.set([a,a+1,a+NX,a+1,a+NX+1,a+NX],k);k+=6}
 mesh=mesh||{vao:gl.createVertexArray(),r:gl.createBuffer(),d:gl.createBuffer(),i:gl.createBuffer()};mesh.n=k;
 gl.bindVertexArray(mesh.vao);gl.bindBuffer(gl.ARRAY_BUFFER,mesh.r);gl.bufferData(gl.ARRAY_BUFFER,rest,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ARRAY_BUFFER,mesh.d);gl.bufferData(gl.ARRAY_BUFFER,buf,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);gl.bindVertexArray(null)}
function at(x,y,A=dx,B=dy){const fx=clamp((x-GX)/CELL,0,NX-1.001),fy=clamp((y-GY)/CELL,0,NY-1.001),i=fx|0,j=fy|0,u=fx-i,v=fy-j,a=j*NX+i;
 const f=Z=>(Z[a]*(1-u)+Z[a+1]*u)*(1-v)+(Z[a+NX]*(1-u)+Z[a+NX+1]*u)*v;return[f(A),f(B)]}
function near(x,y,R,fn){const i0=Math.max(1,Math.floor((x-R-GX)/CELL)),i1=Math.min(NX-2,Math.ceil((x+R-GX)/CELL)),j0=Math.max(1,Math.floor((y-R-GY)/CELL)),j1=Math.min(NY-2,Math.ceil((y+R-GY)/CELL));
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const X=GX+i*CELL-x,Y=GY+j*CELL-y,d=Math.hypot(X,Y);if(d<R)fn(j*NX+i,d,X,Y)}}
function netStep(h){const kc=1500,k0=34,c=2.7,amb=calm?0:k0*(buzz>0?13:4.6),t=T*(buzz>0?5:1);
 for(let j=1;j<NY-1;j++)for(let i=1;i<NX-1;i++){const a=j*NX+i,x=GX+i*CELL,y=GY+j*CELL;
  const fx=kc*(dx[a-1]+dx[a+1]+dx[a-NX]+dx[a+NX]-4*dx[a])-k0*dx[a]-c*ux[a]+amb*.8*Math.sin(t*1.05-y/95);
  const fy=kc*(dy[a-1]+dy[a+1]+dy[a-NX]+dy[a+NX]-4*dy[a])-k0*dy[a]-c*uy[a]+amb*Math.sin(t*1.2-x/85+1);
  ux[a]+=fx*h;uy[a]+=fy*h}
 for(let a=0;a<dx.length;a++){dx[a]+=ux[a]*h;dy[a]+=uy[a]*h}}
function hold(x,y,tx,ty,R,k){near(x,y,R*2.4,(a,d)=>{const w=Math.exp(-(d/R)*(d/R))*k;dx[a]+=(tx-dx[a])*w;dy[a]+=(ty-dy[a])*w;ux[a]*=1-w;uy[a]*=1-w})}
function haul(x,y,tx,ty){near(x,y,125,(a,d)=>{const w=(1-ease((d-62)/63))*.7;dx[a]+=(tx-dx[a])*w;dy[a]+=(ty-dy[a])*w;ux[a]*=1-w;uy[a]*=1-w})}
function shock(x,y,s,wave=true){near(x,y,300,(a,d,X,Y)=>{const k=s*620*Math.exp(-(d/130)*(d/130))*Math.min(1,d/50)/(d+1);ux[a]+=X*k;uy[a]+=Y*k});
 for(const o of charms){const d=Math.hypot(o.c[0]-x,o.c[1]-y);queue.push({t:T+d/1500,f:()=>kick(o,x,y,s*Math.exp(-d/800))})}
 shake=Math.min(1.6,shake+s*.8);if(wave)addWave(x,y,0,s)}
function addWave(x,y,type,s=1,speed){const p=toUV(x,y);waves.push({x:p[0],y:p[1],type,s,t:0,v:speed||(type?.85:1.7)});if(waves.length>6)waves.shift()}

/* ---------- charms ---------- */
function makeCharms(){charms=D.items.map((d,i)=>({...d,c:[...d.c],a:[...d.a],o:[...d.o],hx:d.c[0],i,x:0,y:0,vx:0,vy:0,th:0,om:0,z:0,vz:0,pop:0,pv:0,flip:0,free:0,off:0,hov:0,lx:0,ly:0,dy:0,dv:0,dt:0,tint:[0,0,0,0],tn:[0,0,0,0],ph:rnd(TAU),sg:rnd()>.5?1:-1,L:Math.max(28,Math.hypot(d.c[0]-d.a[0],d.c[1]-d.a[1])),b:0,det:d.det||1,W:d.uv[2]/2/(d.det||1),H:d.uv[3]/2/(d.det||1)}));
 by={};charms.forEach(o=>by[o.n]=o);const g=['d2','d5','d4'].map(n=>by[n]);D.gc=[g.reduce((s,o)=>s+o.c[0],0)/3,g.reduce((s,o)=>s+o.c[1],0)/3];
 D.orbit.forEach((n,i)=>(n==='254'?['d2','d5','d4']:[n]).forEach((m,j)=>{const o=by[m];o.slot=i;o.lag=(i*7%D.orbit.length)/D.orbit.length*.7+j*.05;o.os=/^d\d$/.test(m)?(key==='w'?.95:.8):clamp(D.ring[2]/o.r,.45,1.75)}))}
function kick(o,x,y,s){if(o===(grab&&grab.o)||o.dy<0)return;const X=o.c[0]-x,Y=o.c[1]-y,d=Math.hypot(X,Y)||1;
 if(o.k==='loose'){o.vx+=X/d*330*s;o.vy+=Y/d*330*s;o.om+=o.sg*6*s;o.vz+=2.5*s}else if(o.k==='digit')o.vz+=2.6*s;else if(o.k==='pin'){o.om+=o.sg*1.2*s;o.pv+=5*s}else{o.om+=o.sg*(o.n==='matatu'?.6:2.6)*s;o.pv+=4.5*s}}
function base(o){const c=Math.cos(o.th),s=Math.sin(o.th),X=o.c[0]-o.a[0],Y=o.c[1]-o.a[1],k=1-o.off;return[o.a[0]+o.mx+lerp(X,c*X-s*Y,k),o.a[1]+o.my+lerp(Y,s*X+c*Y,k)]}
function charmStep(o,h){const m=at(o.a[0],o.a[1]),mv=at(o.a[0],o.a[1],ux,uy);let ax=(mv[0]-(o.pmx||0))/h,ay=(mv[1]-(o.pmy||0))/h;o.pmx=mv[0];o.pmy=mv[1];ax=clamp(ax,-9000,9000);ay=clamp(ay,-9000,9000);
 const f=o.k==='loose'?.4:1;o.mx=m[0]*f;o.my=m[1]*f;
 const B=base(o),G=grab&&grab.o===o;
 if(G){const c=Math.cos(o.th),s=Math.sin(o.th),gx=c*grab.lx-s*grab.ly,gy=s*grab.lx+c*grab.ly,tx=mouse.wx-gx-B[0],ty=mouse.wy-gy-B[1];
  o.vx+=((tx-o.x)*900-o.vx*52)*h;o.vy+=((ty-o.y)*900-o.vy*52)*h;o.om+=((clamp(mouse.vx*.00022,-.3,.3)-o.th)*150-o.om*20)*h;
  const d=Math.hypot(o.x,o.y);if(o.off<.5){const e=80*(1-Math.exp(-d/110))/Math.max(d,1);hold(o.a[0],o.a[1],o.x*e,o.y*e,36,.3);if(d>(o.rope?80:150)){o.off=1;shock(o.a[0],o.a[1],.45);o.pv+=5}}
  o.z+=(.16-o.z)*10*h;o.vz=0}
 else{o.pvx=o.pvy=0;
  if(o.free>0){o.free-=h;o.vy+=(o.fly?0:900)*h;o.vx*=1-.5*h;o.vy*=1-.5*h;
   if(!o.fly){const l=-ox/VS+o.r*.7,r=(vw-ox)/VS-o.r*.7,t=-oy/VS+o.r*.7,b=(vh-oy)/VS-o.r*.7,X=B[0]+o.x,Y=B[1]+o.y;
    if(X<l&&o.vx<0||X>r&&o.vx>0){o.vx*=-.78;o.om+=clamp(o.vy*.0015,-2,2);o.pv+=3}if(Y<t&&o.vy<0||Y>b&&o.vy>0){o.vy*=-.74;o.om+=clamp(o.vx*.0015,-2,2);o.pv+=3}}
   if(o.free<=0){o.free=0;if(!o.fly)o.back=0}}
  else{o.back=Math.min(1,(o.back??1)+h*1.6);const K=(o.k==='loose'?lerp(20,8.5,clamp((o.back-.6)*3,0,1)):lerp(26,190,o.back)),C=o.k==='loose'?lerp(6,1.3,clamp((o.back-.6)*3,0,1)):lerp(7,15,o.back);
   o.vx+=(-K*o.x-C*o.vx)*h;o.vy+=(-K*o.y-C*o.vy)*h;
   if(o.off>0&&Math.hypot(o.x,o.y)<26){o.off=Math.max(0,o.off-h*5);if(!o.off){o.pv+=4;near(o.a[0],o.a[1],70,(a,d)=>{uy[a]+=130*Math.exp(-((d/40)**2))})}}
   if(o.k==='loose'&&!calm){const q=buzz>0?12:1;o.vx+=26*q*Math.sin(T*1.05*(buzz>0?9:1)+o.ph)*h;o.vy+=34*q*Math.sin(T*1.6*(buzz>0?8:1)+o.ph*2)*h}}
  if(o.k==='loose'||o.k==='digit'){o.vz-=7.5*h;o.z+=o.vz*h;if(o.z<0){o.z=0;o.vz=o.vz<-.3?-o.vz*.5:0}}else{o.vz=0;o.z*=1-8*h}
  const amb=calm?0:(o.amp||0)*Math.sin(T*1.1*(o.w/5)*(buzz>0?7:1)+o.ph),w=o.k==='loose'?3.2:(o.w||6),sp=o.free>0?.5:1;
  if(o.k!=='digit'||o.free>0||o.off>0||Math.abs(o.th)>.002){while(o.th>Math.PI*1.01)o.th-=TAU;while(o.th<-Math.PI*1.01)o.th+=TAU}
  o.om+=(-w*w*(o.th-amb)*sp-.34*w*o.om)*h;if(o.off<.5&&o.k==='hang'){const X=o.c[0]-o.a[0],Y=o.c[1]-o.a[1];o.om+=clamp((ax*Y-ay*X)/(o.L*o.L),-160,160)*h*.8}
  if(o.k==='digit'&&!o.free)o.om-=o.om*6*h}
 if(o.dt>0)o.dt-=h;else if(o.dy<0||o.dv){o.dv+=5200*h;o.dy+=o.dv*h;if(o.dy>=0){o.dy=0;const v=o.dv;o.dv=v>260?-v*.24:0;if(v>900){o.pv-=4;o.om+=o.sg*2.4;near(o.a[0],o.a[1],90,(a,d)=>{uy[a]+=150*Math.exp(-((d/50)**2))})}}}
 for(let i=0;i<4;i++)o.tint[i]+=(o.tn[i]-o.tint[i])*(i<3&&o.tint[3]<.02?1:7*h);
 o.x+=o.vx*h;o.y+=o.vy*h;o.th+=o.om*h;o.pv+=(-190*o.pop-9*o.pv)*h;o.pop+=o.pv*h;
 if(o.spin){const d=o.spin>0?1:-1,s=Math.min(Math.abs(o.spin),h*(2.5+Math.abs(o.spin)*2.2));o.flip+=d*s;o.spin-=d*s;if(Math.abs(o.spin)<.001){o.spin=0;o.flip=0}}
 if(o.coin>0){o.coin=Math.max(0,o.coin-h*(1.2+o.coin*1.6))}}
function pose(o){const B=base(o);let x=B[0]+o.x,y=B[1]+o.y,th=o.th+o.flip,z=Math.min(o.z,.75),s=(1/(1-z*.85))*(o.rope&&!o.off?1:1+clamp(o.pop,-.25,.5)+o.hov*.07),a=1,dep=0,b=0;
 if(o.k==='digit'){y-=o.z*70;s=(1+o.z*.35)*(1+clamp(o.pop,-.25,.5)+o.hov*.07)}else if(o.k==='loose'&&!(grab&&grab.o===o))y-=z*34;
 if(whirl&&o.slot!==undefined&&!o.off&&!o.free){b=wb(o);if(b>0){const q=orb(o),k=clamp(b,0,1),out=whirl.end>0;x=lerp(x,q.x,b);y=lerp(y,q.y,b)-4*k*(1-k)*(out?40:70);s=Math.exp(lerp(Math.log(s),Math.log(q.s),b))*(1+4*k*(1-k)*(out?.55:.35));th=lerp(th,q.th,k);dep=q.d}}
 if(rideK>0&&o.n==='matatu'&&!calm){y+=rideK*(1.1*Math.sin(T*71)-7*pulse);th+=rideK*.025*Math.sin(T*5.44)}y+=o.dy;if(ae>0&&o.aeA){const q=aePos(o,T);x+=q[0];y+=q[1];s*=q[2]}
 return{x,y,th,s,a,b,dep}}
/* After Effects: every charm runs along its own keyframed path */
function aePos(o,t){const e=ease(Math.min((AE-ae)/.5,ae/.7)),p=(t*1.35+o.ph)%TAU;const k=p-.32*Math.sin(2*p);return[o.aeA*Math.sin(k)*e,o.aeA*.62*Math.sin(2*k)*e,1+.16*Math.cos(k)*e]}
const AE=5;
/* the Kenyan flag, built out of the charms: they fly up, take a colour each, and wave like cloth */
let flag=null;const FT=5.4;
function raiseFlag(o){if(flag){flag.out=flag.out||flag.t;return}if(whirl)return;closeFan();ae=0;const w=key==='w',C=w?17:10,cell=w?58:62,cx=w?672:378,cy=w?372:640,bag=charms.filter(q=>!q.rope&&!/^(leaf|stylus|shield|matatu|can$|daisy$|d\d)/.test(q.n)),p=pose(o),it=[];
 const rows=[-4.15,-3.15,-2.15,-1,0,1,2.15,3.15,4.15].map((v,i)=>[v*cell,i<3?0:i<6?2:3]);
 rows.forEach(([y,c],r)=>{for(let k=0;k<C;k++){const s=bag[(k*5+r*7+(k*r)%3)%bag.length];it.push({s,x:(k-(C-1)/2)*cell,y,c,k:cell*.68/s.r,d:.05+(k/C)*.55+rnd(.28),r:rnd(-.35,.35)})}});
 for(const y of[-1.58,1.58])for(let k=0;k<C*3;k++)it.push({bead:1,x:(k-(C*3-1)/2)*cell/3,y:y*cell,c:1,k:1,d:.55+k/(C*3)*.45,r:0});
 it.push({s:by.shield,x:0,y:0,c:-1,k:cell*2.35/by.shield.r,d:.95,r:0,big:1});for(const q of it){q.vx=rnd(-420,420);q.vy=rnd(-560,-60);q.vo=rnd(-7,7)}
 flag={t:0,out:0,it,x0:p.x,y0:p.y,cx,cy,W:C*cell};shock(o.c[0],o.c[1],.5);say('')}
function flagStep(h){if(!flag)return;flag.t+=h;if(!flag.out&&flag.t>FT){flag.out=flag.t;shake=.5}if(flag.out&&flag.t-flag.out>1.7)flag=null}
const FK=[[.27,.26,.30],[.96,.95,.93],[.90,.035,.09],[.03,.55,.19]];
function flagAmt(){return flag?ease(flag.t/.8)*(flag.out?1-ease((flag.t-flag.out)/.9):1):0}
function drawFlag(){const f=flag,out=f.out?f.t-f.out:0;{const y=D.beadY;cardTint=[0,0,0,1];cardDraw([210/D.atlas[0],(y+14)/D.atlas[1],8/D.atlas[0],8/D.atlas[1]],D.W/2,D.H+900,-Math.PI/2,5000,4000,.62*flagAmt(),0,0);cardTint=[0,0,0,0]}for(const sh of[1,0])for(const q of f.it){const u=clamp((f.t-q.d)/.75,0,1);if(!u)continue;const e=1+2.1*(u-1)**3+1.1*(u-1)**2,ph=q.x/118-f.t*3.6+q.y/420,edge=clamp((q.x+f.W/2)/f.W,0,1),amp=(5+15*edge)*ease((f.t-.9)/.8);
  let X=f.cx+q.x+Math.cos(ph)*amp*.35,Y=f.cy+q.y+Math.sin(ph)*amp;const lit=1+.30*Math.cos(ph)*ease((f.t-.9)/.8);
  let x=lerp(f.x0,X,e)+Math.sin(u*Math.PI)*q.y*.5,y=lerp(f.y0,Y,e)-Math.sin(u*Math.PI)*90,s=q.k*lerp(.25,1,ease(u))*(1+Math.sin(u*Math.PI)*.8)*(1+.05*Math.cos(ph)),th=q.r+(1-ease(u))*3*(q.x>0?1:-1)*(calm?0:1)+.1*Math.cos(ph),a=1;
  if(out>0){const g=Math.max(0,out-edge*.25);x+=q.vx*g;y+=q.vy*g+950*g*g;th+=q.vo*g;a=1-ease((g-.7)/.5)}
  const k=q.c<0?null:[...FK[q.c],.96*ease((u-.25)/.5)];
  if(q.bead){const b=(key==='w'?19:21),y0=D.beadY,W=D.atlas[0],Hh=D.atlas[1];cardTint=k;cardLit=lit;if(sh)cardDraw([12/W,y0/Hh,40/W,40/Hh],x+6,y+14+b/2,-Math.PI/2,b,b,a*.8,.5,2.4);else cardDraw([12/W,y0/Hh,40/W,40/Hh],x,y+b/2,-Math.PI/2,b*1.1,b*1.1,a,0,0)}
  else if(sh)sprite(q.s,x+9,y+20,th,s,s,a,q.big?.75:.55,q.big?4:3.4,1);else if(!q.big)sprite(q.s,x,y,th,s,s,a,0,Math.max(0,-Math.log2(s*1.6)),lit*(q.c===0?.95:1.12),k)}
 cardTint=[0,0,0,0];cardLit=1;const q=f.it[f.it.length-1],u=clamp((f.t-q.d)/.6,0,1);if(u>0){const e=1+2.6*(u-1)**3+1.6*(u-1)**2,g=out,a=1-ease((g-.7)/.5),s=q.k*Math.max(.05,e)*(1+.03*Math.sin(f.t*5))*(1+g*.6);sprite(by.shield,f.cx+Math.cos(-f.t*3.6)*4,f.cy+Math.sin(-f.t*3.6)*9*ease((f.t-.9)/.8)+g*g*300,.03*Math.sin(f.t*3),s,s,a,0,0,1.15,[0,0,0,0])}}
/* bead chains: a loop of beads that starts and ends at the charm's ring and is threaded through a link */
function makeRopes(){for(const n in D.ropes){const o=by[n],R=o.rope={...D.ropes[n]},q=R.gap,H=R.hook,E=R.ends.map(e=>[o.c[0]+e[0],o.c[1]+e[1]]),pts=[],rad=9.2,sm=u=>u*u*(3-2*u);
 const side=(e,d)=>{const L=[];for(let k=0;k<=60;k++){const u=k/60;L.push([lerp(e[0],H[0]+d*rad,sm(u))+d*8*Math.sin(u*Math.PI)*(1-u*.5),lerp(e[1],H[1],u)])}return L};
 const P=[...side(E[0],-1),...Array.from({length:9},(_,k)=>{const a=Math.PI*(1-(k+1)/10);return[H[0]+rad*Math.cos(a),H[1]-rad*Math.sin(a)]}),...side(E[1],1).reverse()];
 let len=0;const S=[0];for(let k=1;k<P.length;k++)S.push(len+=Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));const N=Math.round(len/q);R.q=len/N;
 for(let k=1;k<N;k++){const t=k*R.q;let m=1;while(S[m]<t)m++;const u=(t-S[m-1])/(S[m]-S[m-1]);pts.push([lerp(P[m-1][0],P[m][0],u),lerp(P[m-1][1],P[m][1],u)])}
 R.rest=pts;R.x=pts.map(p=>[...p]);R.p=pts.map(p=>[...p]);let b=0,bd=1e9;pts.forEach((p,k)=>{const d=Math.abs(p[1]-(H[1]-rad));if(d<bd){bd=d;b=k}});R.top=b;R.pin=1}}
function ropeStep(o,h){const R=o.rope,X=R.x,Q=R.p,n=X.length,p=pose(o),c=Math.cos(p.th)*p.s,s=Math.sin(p.th)*p.s,E=R.ends.map(e=>[p.x+c*e[0]-s*e[1],p.y+s*e[0]+c*e[1]]);R.E=E;
 if(o.dy<0||o.dt>0){for(let k=0;k<n;k++){X[k][0]=Q[k][0]=R.rest[k][0];X[k][1]=Q[k][1]=R.rest[k][1]+o.dy}return}
 const hooked=o.off<.5&&!o.free;R.pin=clamp(R.pin+(hooked?h*3.5:-1),0,1);const g=1500*h*h,m=at(R.hook[0],R.hook[1]);
 for(let k=0;k<n;k++){const a=X[k],b=Q[k],vx=clamp((a[0]-b[0])*.985,-14,14),vy=clamp((a[1]-b[1])*.985,-14,14);b[0]=a[0];b[1]=a[1];a[0]+=vx;a[1]+=vy+g}
 for(let it=0;it<14;it++){
  if(R.pin>0)for(let k=R.top-1;k<=R.top+1;k++){const w=R.pin*R.pin;X[k][0]+=(R.rest[k][0]+m[0]-X[k][0])*w;X[k][1]+=(R.rest[k][1]+m[1]-X[k][1])*w}
  for(let j=-1;j<n;j++){const k=it&1?n-2-j:j,a=k<0?E[0]:X[k],b=k+1>=n?E[1]:X[k+1],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,f=(d-R.q)/d,fa=k<0,fb=k+1>=n;if(fa&&fb)continue;const wa=fa?0:fb?1:.5,wb=fb?0:fa?1:.5;if(!fa){a[0]+=dx*f*wa;a[1]+=dy*f*wa}if(!fb){b[0]-=dx*f*wb;b[1]-=dy*f*wb}}}}
function drawRope(o){const R=o.rope,X=R.x,n=X.length,W=D.atlas[0],Hh=D.atlas[1],y=D.beadY,b=R.bead,all=[R.E?R.E[0]:X[0],...X,R.E?R.E[1]:X[n-1]];if(!R.E)return;
 const bit=(u,x,yy,a,w,l,al,sh,lod,lit)=>{cardDraw([u[0]/W,u[1]/Hh,u[2]/W,u[3]/Hh],x,yy,a,w,l,al,sh,lod);};
 for(const pt of X)bit([12,y,40,40],pt[0]+3,pt[1]+6+b/2,-Math.PI/2,b,b,.8,.5,2.2);
 for(let k=0;k<all.length-1;k++){const a=all[k],c=all[k+1],d=Math.hypot(c[0]-a[0],c[1]-a[1]);bit([206,y+10,20,20],a[0],a[1],Math.atan2(c[1]-a[1],c[0]-a[0]),1.7,d,1,0,0)}
 X.forEach((pt,k)=>bit([12+(k*7%4)*40,y,40,40],pt[0],pt[1]+b/2,-Math.PI/2,b*1.12,b*1.12,1,0,0))}
/* whirl */
function wb(o){const t=T-whirl.t0-o.lag;if(t<=0)return 0;let b=1;const u=t/.62;if(u<1)b=1+2.2*(u-1)**3+1.2*(u-1)**2;if(whirl.end>0){const d=(T-whirl.end-o.lag*.5)/.45;if(d>=1)return 0;if(d>0)b=Math.min(b,1-d*d)}return b}
function orb(o){const[RX0,RY,,CX,CY,TL]=D.ring,RX=RX0*Math.min(1,visW/D.W*1.02),ph=TAU*o.slot/D.orbit.length+whirl.a,g=1+.09*Math.sin((T-whirl.t0)*2.4)+clamp(Math.abs(whirl.w)-2,0,7)*.028,d=key==='w'?Math.sin(ph):Math.cos(ph);
 let X=RX*g*Math.cos(ph),Y=RY*g*Math.sin(ph);const c=Math.cos(TL),n=Math.sin(TL),s=o.os*(1+.34*d);let x=CX+c*X-n*Y,y=CY+n*X+c*Y;
 if(o.k==='digit'){x+=(o.c[0]-D.gc[0])*s;y+=(o.c[1]-D.gc[1])*s-14*s*Math.max(0,Math.sin(T*6-({d2:0,d5:.9,d4:1.8})[o.n]))}return{x,y,s,d,th:.2*Math.sin(T*3.4+o.slot*1.7)-clamp(whirl.w-1.5,-8,8)*.05}}
function endWhirl(){if(whirl&&!whirl.end){whirl.end=T;tag.shine=-.2;say('');for(const o of charms)if(o.slot!==undefined)queue.push({t:T+o.lag*.5+.45,f:()=>{o.vz+=1.3;o.pv+=5;o.om+=o.sg*2}})}}
function startWhirl(){if(whirl){if(whirl.end)whirl.again=!whirl.again;else endWhirl();return}if(flag||tag.slam||mode!=='play')return;closeFan();ae=0;whirl={t0:T,a:rnd(TAU),w:calm?.5:1.5,end:0};tag.ht=.54;tag.vh=2.4;tag.shine=-.2;shock(D.tag.cx,D.tag.cy,.35);say(key==='p'?'Swipe to spin. Tap the name to stop.':'Swipe to spin. Click the name to stop.')}
function whirlStep(h){if(!whirl)return;whirl.a+=whirl.w*h;whirl.w+=((whirl.w<0?-1.5:1.5)*(calm?.33:1)-whirl.w)*.75*h;
 if(whirl.end&&T-whirl.end>.12&&tag.ht)tag.ht=0;if(whirl.end&&T-whirl.end>1){const g=whirl.again;whirl=null;if(g)startWhirl()}}

/* ---------- name tag ---------- */
function tagStep(h){const G=grab&&grab.tag;const m=at(D.tag.cx,D.tag.cy);
 if(G){const c=Math.cos(tag.rz),s=Math.sin(tag.rz),gx=c*grab.lx-s*grab.ly,gy=s*grab.lx+c*grab.ly,tx=mouse.wx-gx-D.tag.cx,ty=mouse.wy-gy-D.tag.cy;
  tag.vx+=((tx-tag.x)*620-tag.vx*44)*h;tag.vy+=((ty-tag.y)*620-tag.vy*44)*h;const L2=Math.max(9000,gx*gx+gy*gy);
  const px=clamp((mouse.vx-(tag.px||0))/h,-6000,6000),py=clamp((mouse.vy-(tag.py||0))/h,-6000,6000);tag.px=mouse.vx;tag.py=mouse.vy;const far=clamp(Math.hypot(tag.x,tag.y)/90,0,1);
  tag.oz+=(((px*-gy+py*gx)*.45-1300*gx*far)/L2-tag.oz*3-tag.rz*(1-far)*50)*h;tag.h+=(.16-tag.h)*9*h;tag.vh=0;
  const d=Math.hypot(tag.x,tag.y);if(d<150){const e=60*(1-Math.exp(-d/90))/Math.max(d,1);hold(D.tag.cx,D.tag.cy,tag.x*e,tag.y*e,120,.18)}else if(!grab.off){grab.off=1;shock(D.tag.cx,D.tag.cy,.6)}}
 else{tag.vx+=(-70*tag.x-11*tag.vx)*h;tag.vy+=(-70*tag.y-11*tag.vy)*h;while(tag.rz>Math.PI)tag.rz-=TAU;while(tag.rz<-Math.PI)tag.rz+=TAU;
  const goal=(tag.ht>.3?(key==='p'&&tag.ht>.8?-.7:-.1):0)+(calm?0:.014*Math.sin(T*1.05));tag.oz+=(-80*(tag.rz-goal)-9*tag.oz)*h;
  if(tag.slam===1){tag.vh=2.6;tag.h+=tag.vh*h;if(tag.h>=1){tag.h=1;tag.vh=0;tag.slam=2;tag.hold=.55;tag.sv+=5;shake=1.5;addWave(D.tag.cx,D.tag.cy,0,1.1);const f=tag.then;tag.then=null;f&&f()}}
  else if(tag.slam===2){tag.hold-=h;if(tag.hold<=0){tag.slam=0;if(mode==='play')tag.ht=0}}
  else if(tag.ht>0){tag.vh+=((tag.ht+.02*Math.sin(T*3)-tag.h)*95-tag.vh*9)*h;tag.h+=tag.vh*h}
  else if(tag.h>0||tag.vh>0){tag.vh-=8.5*h;tag.h+=tag.vh*h;if(tag.h<=0){tag.h=0;const v=-tag.vh;if(v>.35){shock(D.tag.cx,D.tag.cy,clamp(v*.3,.08,1.15));tag.vh=v*.4;tag.sv-=v*1.4}else tag.vh=0}}}
  if(tag.dt>0)tag.dt-=h;else if(tag.dy<0||tag.dv){tag.dv+=5200*h;tag.dy+=tag.dv*h;if(tag.dy>=0){tag.dy=0;const v=tag.dv;tag.dv=v>400?-v*.2:0;if(v>400){tag.sv-=v*.0024;tag.oz+=v*.0007;shock(D.tag.cx,D.tag.cy,clamp(v/3400,.12,1.05),v>1500)}}}
 tag.x+=tag.vx*h;tag.y+=tag.vy*h;tag.rz+=tag.oz*h;tag.sv+=(-900*tag.sq-15*tag.sv)*h;tag.sq+=tag.sv*h;tag.sq=clamp(tag.sq,-.16,.16);
 const e=clamp(tag.h*3,0,1),qx=whirl?.2*Math.sin(T*2.1):0,qy=whirl?.15*Math.sin(T*2.9):0;
 const ry=clamp((mouse.sx-.5)*(.16+.3*e)+qx+tag.vx*.0004,-.7,.7),rx=clamp(-(mouse.sy-.5)*(.14+.26*e)+qy-tag.vy*.0004+(tag.slam===1?-.35:0),-.7,.7);tag.ry+=(ry-tag.ry)*7*h;tag.rx+=(rx-tag.rx)*7*h;
 if(tag.shine<1.6)tag.shine+=h*1.5;tag.mx=m[0]*.6;tag.my=m[1]*.6}
function slam(then){if(tag.slam)return;tag.slam=1;tag.ht=1;tag.shine=-.4;tag.then=then}

/* ---------- arriving: the whole pile is dropped in, lands, and settles ---------- */
function dropIn(){mode='drop';drop={t:0,y:-D.H*1.25,hit:0};whirl=null;tag.a=1;tag.h=tag.ht=tag.vh=0;tag.rz=.12;tag.dy=-D.H*1.35;tag.dv=0;tag.dt=.72;
 charms.forEach(o=>{o.dy=-D.H*1.3;o.dv=0;o.dt=.16+rnd(.42)+(1-o.c[1]/D.H)*.16})}
function dropStep(h){drop.t+=h;if(!drop.hit){const u=drop.t/.46;drop.y=-D.H*1.25*(1-u*u);if(u>=1){drop.y=0;drop.hit=1;shake=1.1;
  for(let j=1;j<NY-1;j++)for(let i=1;i<NX-1;i++){const a=j*NX+i,x=GX+i*CELL-D.tag.cx,y=GY+j*CELL,k=clamp((y+380)/520,0,1);uy[a]+=780*k*(.8+.3*Math.sin(x/110+j*.7));ux[a]+=x*.9*k}}}
 if(drop.t>1.75){mode='play';$('bar').classList.add('on')}}
/* ---------- smash: everything flies off, rattles round the screen, then gets yanked home ---------- */
function smash(){flag=null;if(mode!=='play'||tag.slam)return;melt();whirl=null;ae=0;closeFan();grab=down=null;say('');slam(()=>{flash=.35;const cx=D.tag.cx,cy=D.tag.cy;shock(cx,cy,1.5);
  for(const o of charms){const X=o.c[0]-cx,Y=o.c[1]-cy,d=Math.hypot(X,Y)||1,v=rnd(900,1900);o.free=rnd(1.5,3.1);o.off=1;o.vx=X/d*v+rnd(-300,300);o.vy=Y/d*v-rnd(100,700);o.om=rnd(-4,4);o.pv+=5}})}
function rewind(){melt();const u=by.undo;if(u){u.spin=-TAU;u.pv+=8}whirl=null;ae=0;closeFan();for(const o of charms){o.free=0;o.back=1;o.tn=[...o.tn.slice(0,3),0]}pour(null,u?u.c[0]:0,u?u.c[1]:0);tag.ht=0;shake=.3;say('Undone.')}

/* ---------- the colour cards ---------- */
const INK=[['Jacaranda','#9b5cff'],['Bougainvillea','#ff2f92'],['Kikoy','#ff6a4d'],['Acacia gold','#ffb81f'],['Avocado','#a9dc35'],['Jade Sea','#1fcfb0'],['Chai','#cf9160'],['Full colour',null]];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const CW=70,CL=219;let cards=[],mixing=false;
function makeCards(){const c=document.createElement('canvas');c.width=1024;c.height=1088;const g=c.getContext('2d');
 INK.forEach(([n,h],i)=>{const x=(i%4)*256+48,y=(i>>2)*528+14,w=160,H=500;g.save();g.beginPath();g.roundRect(x,y,w,H,16);g.clip();g.fillStyle='#f7f6f4';g.fillRect(x,y,w,H);
  if(h){const q=g.createLinearGradient(x,y+112,x+w,y+480);q.addColorStop(0,h);q.addColorStop(1,h);g.fillStyle=q}else{const q=g.createLinearGradient(x,y+112,x+w,y+480);INK.slice(0,6).forEach((k,j)=>q.addColorStop(j/5,k[1]));g.fillStyle=q}
  g.fillRect(x,y+112,w,388);const s=g.createLinearGradient(x,y+112,x+w,y+330);s.addColorStop(0,'rgba(255,255,255,.42)');s.addColorStop(.42,'rgba(255,255,255,.06)');s.addColorStop(.43,'rgba(255,255,255,0)');g.fillStyle=s;g.fillRect(x,y+112,w,388);
  g.fillStyle='#111';let z=27;g.font=`600 ${z}px Inter Tight,system-ui,sans-serif`;while(g.measureText(n).width>w-50&&z>14)g.font=`600 ${--z}px Inter Tight,system-ui,sans-serif`;g.fillText(n,x+12,y+50);g.fillStyle='#666';g.font='400 19px Inter Tight,system-ui,sans-serif';g.fillText(h?h.toUpperCase():'Put it back',x+13,y+80);
  g.fillStyle='#0b0b0f';g.beginPath();g.arc(x+w/2,y+468,11,0,TAU);g.fill();g.restore();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;g.beginPath();g.roundRect(x+1,y+1,w-2,H-2,15);g.stroke()});
 g.save();g.translate(24,1064);g.rotate(Math.PI/4);g.fillStyle='#cbb6ff';g.fillRect(-11,-11,22,22);g.fillStyle='#fff';g.fillRect(-6,-6,12,12);g.restore();if(tex.c)gl.deleteTexture(tex.c);tex.c=upload(c);
 cards=INK.map(([n,h],i)=>({n,h,i,uv:[((i%4)*256+48)/1024,((i>>2)*528+14)/1088,160/1024,500/1088],hv:0}))}
/* the cards stand in a row along the bottom edge, clear of the charms, and lift when you point at them */
function cardPose(c){if(chip&&chip.c===c)return{x:mouse.wx,y:mouse.wy+60,a:-Math.PI/2+clamp(mouse.vx*.0002,-.3,.3),k:.8,al:1};
 const u=clamp(fanT*1.5-c.i*.07,0,1),e=calm?ease(u):1+2.4*(u-1)**3+1.4*(u-1)**2,cx=key==='w'?610:378,vis=key==='w'?92:98,low=(VV-oy)/VS;return{x:cx+(c.i-3.5)*75,y:low+CL-vis*e-46*c.hv+Math.abs(c.i-3.5)*2.5,a:-Math.PI/2+(c.i-3.5)*.012,k:1,al:fanT>0?1:0}}
function openFan(){if(fan){closeFan();return}fan=1;ae=0;say('Tap a colour, or drag one out.')}
function closeFan(){fan=0;chip=null;cards.forEach(c=>c.hv=0)}
function pickCard(x,y){if(!fan||fanT<.5)return null;for(let i=cards.length-1;i>=0;i--){const c=cards[i],p=cardPose(c),X=x-p.x,Y=y-p.y,u=Math.cos(p.a)*X+Math.sin(p.a)*Y,v=-Math.sin(p.a)*X+Math.cos(p.a)*Y;if(u>-20&&u<CL*p.k&&Math.abs(v)<CW/2*p.k+3)return c}return null}
function pour(h,x,y){const f=flood;f.a=f.r>1500?f.b:f.a;f.b=h?[...rgb(h),.94]:[...f.b.slice(0,3),0];if(!h)f.b=[f.a[0],f.a[1],f.a[2],0];f.r=0;f.x=x;f.y=y;for(const o of charms){const d=Math.hypot(o.c[0]-x,o.c[1]-y);queue.push({t:T+d/1100,f:()=>{o.tn=h?[...rgb(h),.94]:[...o.tn.slice(0,3),0];o.pv+=3.5}})}}
function paint(o,h){const g=o.k==='digit'?['d2','d5','d4'].map(n=>by[n]):[o];for(const q of g){q.tn=h?[...rgb(h),.94]:[...q.tn.slice(0,3),0];q.pv+=8}}

/* ---------- what each charm does when you click it ---------- */
const spray=(n,k,x,y,z=1)=>{const s=by[n];if(!s||calm)return;for(let i=0;i<k;i++){const a=rnd(TAU),v=rnd(260,760);parts.push({s,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-320,th:rnd(TAU),om:rnd(-9,9),k:rnd(.28,.75)*clamp(24/s.r,.4,1.4)*z,t:0,l:rnd(1.1,1.9)})}};
const spinIt=(o,n=1)=>{o.spin=(o.spin||0)+TAU*n*o.sg};
const ACT={ps:(o,p)=>{o.coin=1;o.pv+=8;addWave(p.x,p.y,2)},ai:(o,p)=>{o.coin=1;o.pv+=8;addWave(p.x,p.y,1)},wheel:(o,p)=>{spinIt(o,3);o.vz+=2;addWave(p.x,p.y,3)},
 kenya:o=>{o.pv+=8;raiseFlag(o)},heart:(o,p)=>{o.pv+=11;spray('heart',12,p.x,p.y);for(const q of charms)queue.push({t:T+.15+rnd(.1),f:()=>q.pv+=3},{t:T+.45+rnd(.1),f:()=>q.pv+=3})},
 camera:o=>{flash=1;o.pv+=6},cursor:(o,p)=>{o.pv-=7;queue.push({t:T+.16,f:()=>o.pv-=7});shock(p.x,p.y,.3)},undo:()=>rewind(),pantone:o=>{o.pv+=6;openFan()},swatch:o=>{o.pv+=6;openFan()},id:(o,p)=>{o.om+=1.1;o.glow=1;addWave(p.x,p.y,5,1,.7)},ae:(o,p)=>{o.om-=1.1;o.glow=1;ae=AE;addWave(p.x,p.y,6);for(const q of charms)q.aeA=q===by.daisy||q.rope?0:clamp(118-q.r*.5,42,105)},
 matatu:o=>ride(),
 nairobi:(o,p)=>{o.pv-=9;queue.push({t:T+.16,f:()=>{o.pv+=13;shock(o.c[0],o.c[1],.8);spray('star',9,p.x,p.y)}});say('Made in Nairobi. Ships everywhere.')},
 chair:(o,p)=>{o.coin=1;o.pv+=8;spray('chair',9,p.x,p.y,1.7);say('Plastic Chair Club. Pull up a seat.')},
 eod:(o,p)=>{o.coin=1;o.pv+=8;o.glow=.5;buzz=2.2;say('End of day in Nairobi is 2am.')},can:(o,p)=>pickUp(p.x,p.y),bean:o=>{buzz=2.6;o.pv+=8;say('Third coffee.')},shield:(o,p)=>{o.pv+=8;shock(p.x,p.y,1)},
 star:(o,p)=>{spinIt(o,2);spray('star',10,p.x,p.y)},scis:(o,p)=>{for(let i=0;i<3;i++)queue.push({t:T+i*.14,f:()=>{o.pv-=5;o.om+=i%2?4:-4}});near(p.x,p.y,200,(a,d)=>{uy[a]+=420*Math.exp(-((d/90)**2))})},
 digit:()=>['d2','d5','d4'].forEach((n,i)=>{for(let k=0;k<2;k++)queue.push({t:T+i*.11+k*.5,f:()=>{by[n].vz=2.5;}})}),
 flower:(o,p)=>{spinIt(o,1);o.pv+=6;spray(by.fl1?'fl1':'fl2',16,p.x,p.y)},_:o=>{o.pv+=9;o.vz+=1.8;o.om+=o.sg*2}};
ACT.daisy=ACT.daisy2=ACT.pdaisy=ACT.pinkfl=ACT.fl1=ACT.fl2=ACT.fl3=ACT.flower;ACT.d2=ACT.d5=ACT.d4=ACT.digit;
const CUT=()=>{const c=+(window.__pileCut||0);return c>0?Math.min(1,c):0};let sayT=0;const HOW='Tap the charms for a fun experience.';function say(s){const e=$('hint');clearTimeout(sayT);if(!s&&spraying){e.style.opacity=0;return}if(s)e.textContent=s;else e.innerHTML=HOW;e.style.opacity=1;if(s)sayT=setTimeout(()=>{e.style.opacity=0;sayT=setTimeout(()=>{e.innerHTML=HOW;e.style.opacity=1},450)},3800)}

/* ---------- pointer ---------- */
const toW=(x,y)=>[(x-ox)/VS,(y-oy)/VS],toUV=(x,y)=>[(x*VS+ox)/vw,1-(y*VS+oy)/vh];
function alphaAt(o,px,py){const p=o._p||pose(o),c=Math.cos(-p.th),s=Math.sin(-p.th),X=px-p.x,Y=py-p.y,lx=(c*X-s*Y)/p.s,ly=(s*X+c*Y)/p.s,u=(lx+o.c[0]-o.o[0])*2*o.det,v=(ly+o.c[1]-o.o[1])*2*o.det,w=o.uv[2],h=o.uv[3];if(u<-14||v<-14||u>w+14||v>h+14)return null;
 let hit=0;for(const[a,b]of[[0,0],[10,0],[-10,0],[0,10],[0,-10]]){const i=((o.uv[0]+u+a)>>2),j=((o.uv[1]+v+b)>>2);if(u+a>=0&&v+b>=0&&u+a<w&&v+b<h&&atlasA.d[j*atlasA.w+i]>90)hit=1}if(!hit&&(o.r<44||o.n==='can')&&Math.hypot(lx,ly)<o.r*.85)hit=1;return hit?[lx,ly]:null}
function pick(x,y){const list=charms.slice().reverse(),front=o=>o.off||o.free;let r;
 for(const o of list)if(front(o)&&(r=alphaAt(o,x,y)))return{o,lx:r[0],ly:r[1]};
 const s=tagS(),c=Math.cos(-tag.rz),n=Math.sin(-tag.rz),X=x-tag.px0,Y=y-tag.py0,lx=(c*X-n*Y)/s,ly=(n*X+c*Y)/s,q=key==='w'?.148:.096,ax=Math.cos(q)*lx+Math.sin(q)*ly,ay=-Math.sin(q)*lx+Math.cos(q)*ly;
 if(Math.abs(ay)<78&&Math.abs(ax)<292)return{tag:1,lx,ly};
 for(const o of list)if(!front(o)&&!(whirl&&o.slot!==undefined)&&(r=alphaAt(o,x,y)))return{o,lx:r[0],ly:r[1]};
 const d=at(x,y);let L=0;const rx=x-d[0],ry=y-d[1],PX=rx-D.plate[0],PY=ry-D.plate[1];for(let a=0;a<9;a++){const i=clamp(Math.round((PX+(a%3-1)*12)/4),0,plateL.w-1),j=clamp(Math.round((PY+((a/3|0)-1)*12)/4),0,plateL.h-1);L=Math.max(L,plateL.d[j*plateL.w+i])}
 return L>52?{chain:1,rx,ry}:null}
const tagS=()=>{const h=Math.max(0,tag.h),w=key==='w'?565:585;return Math.min(1/(1-(key==='w'?.485:.315)*h),lerp(visW*.96/w,key==='w'?visW*.99/w:visW*.98/483,ease((h-.6)/.4)))};
let down=null,lastE=0;
function track(e){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/KS,y=(e.clientY-r.top)/KS,w=toW(x,y),t=performance.now(),dt=Math.max(8,t-lastE)/1000;
 if(mouse.on&&t-lastE<120){const k=.5;mouse.vx=lerp(mouse.vx,clamp((w[0]-mouse.wx)/dt,-4000,4000),k);mouse.vy=lerp(mouse.vy,clamp((w[1]-mouse.wy)/dt,-4000,4000),k)}else mouse.vx=mouse.vy=0;
 lastE=t;Object.assign(mouse,{x,y,wx:w[0],wy:w[1],sx:x/vw,sy:y/vh,on:1})}
cv.addEventListener('pointermove',e=>{if(!D||down&&e.pointerId!==down.id)return;track(e);if(down){down.d=Math.max(down.d,Math.hypot(e.clientX-down.x,e.clientY-down.y));if(down.card&&!chip&&down.d>10)chip={c:down.card}}
 if(mode!=='play')return;
 if(whirl&&!whirl.end&&(!down||!grab)){whirl.w=clamp(whirl.w+mouse.vx*(key==='w'?-1:0)*(mouse.sy>.5?1:-1)*.00022+(key==='p'?mouse.vy*(mouse.sx>.5?1:-1)*.0005:0),-9,9)}
 if(!grab&&!chip){const s=Math.hypot(mouse.vx,mouse.vy);if(s>60){near(mouse.wx,mouse.wy,90,(a,d)=>{const k=Math.exp(-(d/48)*(d/48))*.045;ux[a]+=mouse.vx*k;uy[a]+=mouse.vy*k});for(const o of charms)if(!o.free){const d=Math.hypot(o.c[0]-mouse.wx,o.c[1]-mouse.wy);if(d<o.r){o.om+=clamp(mouse.vx,-900,900)*(o.rope?.0002:.0007)*(o.k==='hang'?-1:1);if(o.k==='loose'){o.vx+=mouse.vx*.02;o.vy+=mouse.vy*.02}}}}
  const cd=down?null:pickCard(mouse.wx,mouse.wy);for(const c of cards){if(c===cd&&!c.on&&!chip)say(c.n);c.on=c===cd}const h=cd?1:pick(mouse.wx,mouse.wy);cv.style.cursor=chip?'grabbing':cd?'pointer':h?'grab':'default';for(const o of charms)o.hv=h&&h.o===o?1:0}});
cv.addEventListener('pointerdown',e=>{if(!D||down||e.button)return;mouse.on=0;track(e);down={id:e.pointerId,x:e.clientX,y:e.clientY,d:0,t:e.timeStamp};try{cv.setPointerCapture(e.pointerId)}catch{}if(mode!=='play')return;if(flag&&flag.t>1){flag.out=flag.out||flag.t;return}
 const cd=pickCard(mouse.wx,mouse.wy);if(cd){down.card=cd;return}
 const h=pick(mouse.wx,mouse.wy);if(!h)return;cv.style.cursor='grabbing';grab=h;h.sx=mouse.wx;h.sy=mouse.wy;
 if(h.o){h.o.free=0;h.o.back=1;h.o.pv+=2;if(h.o.k!=='hang'&&h.o.k!=='pin'&&h.o.k!=='digit')h.o.off=1}if(h.tag&&(tag.slam||whirl)){grab=null;down.tag=1}});
function up(e){if(!down||e.pointerId!==down.id)return;const off=e.type==='pointercancel',g=grab,click=!off&&down.d<12&&e.timeStamp-down.t<700,wasTag=down.tag,card=down.card,held=chip;chip=null;grab=null;down=null;cv.style.cursor='default';if(mode!=='play')return;
 if(card){if(held){const t=pick(mouse.wx,mouse.wy);if(t&&t.o)paint(t.o,card.h);else pour(card.h,mouse.wx,mouse.wy)}else pour(card.h,mouse.wx,mouse.wy);return}
 if(!g){if(fan&&click){closeFan();return}if(click&&whirl&&(wasTag||!whirl.end))startWhirl();return}
 const idle=off||performance.now()-lastE>90;if(idle)mouse.vx=mouse.vy=0;
 if(g.o){const o=g.o;if(click){o.off=o.k==='loose'?0:o.off;(ACT[o.n]||ACT._)(o,{x:mouse.wx,y:mouse.wy})}
  else{o.vx=mouse.vx*.9;o.vy=mouse.vy*.9;o.om=clamp(mouse.vx*.0009,-2.2,2.2);const s=Math.hypot(o.vx,o.vy);if(o.off&&s>420){o.free=clamp(s/1100,.8,2.2)}else{o.back=0;if(!o.off){shock(o.a[0],o.a[1],.35,false)}}}}
 if(g.tag){if(click){tag.h=0;startWhirl()}else{const d=Math.hypot(tag.x,tag.y);tag.vx=mouse.vx*.5-tag.x*3;tag.vy=mouse.vy*.5-tag.y*3;tag.ht=0;if(d>110)slam();else tag.vh=1.1}}
 if(g.chain){const X=mouse.wx-g.sx,Y=mouse.wy-g.sy,d=Math.hypot(X,Y);if(click)near(g.rx,g.ry,150,(a,q)=>{uy[a]+=520*Math.exp(-((q/60)**2))});else twang(g,d)}}
function twang(g,d){const s=clamp(d/240,.15,1.25);for(const o of charms){const q=Math.hypot(o.c[0]-g.rx,o.c[1]-g.ry);queue.push({t:T+q/1300+.05,f:()=>kick(o,g.rx,g.ry,s*.7*Math.exp(-q/600))})}if(s>.5)addWave(g.rx,g.ry,0,s*.7);shake=Math.max(shake,s*.4)}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>{if(!down){mouse.on=0;charms.forEach(o=>o.hv=0)}});cv.addEventListener('dragstart',e=>e.preventDefault());
let ts=null;cv.addEventListener('touchstart',e=>{const t=e.touches[0];ts={x:t.clientX,y:t.clientY,t:e.timeStamp,go:0}},{passive:true});
cv.addEventListener('touchmove',e=>{if(!ts||!e.cancelable)return;if(!ts.go){const t=e.touches[0],X=Math.abs(t.clientX-ts.x),Y=Math.abs(t.clientY-ts.y);ts.go=!(down&&down.card)&&e.timeStamp-ts.t<320&&Y>X*.8?1:2}if(ts.go===2)e.preventDefault()},{passive:false});
cv.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();startWhirl()}});$('smash').addEventListener('click',smash);

/* ---------- the matatu: Sylvia's own nganya beat (same notes as the site), engine, horn and night lights ---------- */
let ac=null,bus,master,noise,timer=0,nextN=0,stepN=0,engine=null,ticks=[],sil=null;
function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch{}
 try{if(!sil){sil=new Audio('data:audio/wav;base64,UklGRvQHAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YdAHAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==');sil.loop=true}const p=sil.play();p&&p.catch(()=>{})}catch{}
 if(!ac)return null;if(ac.state!=='running')ac.resume().catch(()=>{});if(!noise){const n=ac.sampleRate*.3;noise=ac.createBuffer(1,n,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}
 if(!bus){const F=(t,f,g,q)=>{const b=ac.createBiquadFilter();b.type=t;b.frequency.value=f;if(g)b.gain.value=g;if(q)b.Q.value=q;return b},G=v=>{const g=ac.createGain();g.gain.value=v;return g};
  const comp=ac.createDynamicsCompressor();comp.threshold.value=-20;comp.ratio.value=5;const top=F('lowpass',7200),grit=ac.createWaveShaper(),cv=new Float32Array(1024);for(let i=0;i<1024;i++)cv[i]=Math.tanh((i/511.5-1)*2.2);grit.curve=cv;
  const room=ac.createDelay(.2);room.delayTime.value=.045;const fb=G(.22),wet=G(.18);bus=G(.9);master=G(1);bus.connect(F('lowshelf',90,9)).connect(F('peaking',420,3,1.1)).connect(grit).connect(top).connect(comp);top.connect(room);room.connect(fb).connect(room);room.connect(wet).connect(comp);comp.connect(master).connect(ac.destination)}
 return ac}
function tone(t,type,f0,f1,slide,v,len,to){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+slide);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(to||bus);o.start(t);o.stop(t+len+.03)}
function nz(t,type,fq,v,len,to){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;f.type=type;f.frequency.value=fq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(f).connect(g).connect(to||bus);s.start(t);s.stop(t+len+.01)}
const CH=[[349.2,415.3,523.3],[277.2,349.2,415.3],[311.1,392,466.2],[261.6,311.1,392]],LOG=[55,0,0,55,0,0,73.4,0,55,0,0,65.4,0,49,0,0],SPB=60/104/2;
function sched(){if(!ac||ac.state!=='running')return;if(nextN<ac.currentTime-.2)nextN=ac.currentTime+.05;while(nextN<ac.currentTime+.12){const i=stepN%16,t=nextN;
  if(i%4===0){tone(t,'sine',150,42,.16,.6,.3);nz(t,'highpass',2500,.18,.02);ticks.push([t,1])}else if(LOG[i])ticks.push([t,.45]);
  if(i%8===4)nz(t,'bandpass',1600,.32,.16);nz(t,'highpass',7500,i%2?.09:.05,.045);
  if(LOG[i]){const f=LOG[i];tone(t,'sine',f*1.6,f,.06,.32,.42);[[2,'triangle',.2],[3,'sine',.1],[4,'sine',.07]].forEach(([h,y,v])=>tone(t,y,f*h*1.6,f*h,.06,v,.3))}
  if(i===3||i===6||i===11||i===14)CH[(stepN>>4)%4].forEach((f,k)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.075,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.28);o.connect(g).connect(bus);o.start(t+k*.012);o.stop(t+.3)});
  nextN+=SPB;stepN++}}
function hoot(){if(!engine)return;const t0=ac.currentTime+.02;for(const[a,l]of[[0,.16],[.22,.3]])for(const f of[392,494]){const o=ac.createOscillator(),g=ac.createGain(),t=t0+a;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035,t+.02);g.gain.setValueAtTime(.035,t+l-.03);g.gain.linearRampToValueAtTime(0,t+l);o.connect(g).connect(engine.g);o.start(t);o.stop(t+l+.02)}
 const m=by.matatu;m.glow=.4;m.pv+=6}
function startEngine(){const g=ac.createGain(),e=ac.createGain(),lp=ac.createBiquadFilter(),N=[];g.gain.setValueAtTime(0,ac.currentTime);g.gain.linearRampToValueAtTime(1,ac.currentTime+1.2);g.connect(master);e.gain.value=.07;lp.type='lowpass';lp.frequency.value=140;lp.connect(e).connect(g);
 for(const f of[36,38.7]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(lp);N.push(o)}const w=ac.createOscillator(),wg=ac.createGain();w.frequency.value=.35;wg.gain.value=.025;w.connect(wg).connect(e.gain);N.push(w);
 const n=ac.sampleRate*2,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.2}const r=ac.createBufferSource(),rf=ac.createBiquadFilter(),rg=ac.createGain();r.buffer=b;r.loop=true;rf.type='lowpass';rf.frequency.value=380;rg.gain.value=.16;r.connect(rf).connect(rg).connect(g);N.push(r);N.forEach(x=>x.start());engine={g,N,bump:T+3,hoot:T+.35}}
function stopEngine(){if(!engine)return;const{g,N}=engine,t=ac.currentTime;engine=null;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+.5);N.forEach(x=>{try{x.stop(t+.6)}catch{}})}
let rideT=0;
function ride(){riding=!riding;$('kmusic').setAttribute('aria-pressed',riding);const m=by.matatu;m.pv+=7;m.om+=.5;ticks=[];clearInterval(timer);
 if(riding){closeFan();shock(m.c[0],m.c[1],.6);rideT=T;say('Nganya mode. Tap the matatu to stop.');try{if(audio()){nextN=ac.currentTime+.05;stepN=0;timer=setInterval(sched,25);startEngine()}}catch{}}
 else{say('Shukisha hapo.');stopEngine();if(!spraying)hush()}}
function hush(){try{sil&&sil.pause()}catch{}}
function thump(k){pulse=Math.max(pulse,k);const m=by.matatu;m.pv+=3*k;if(k<1){for(const o of charms)if(o!==m&&!o.free)o.pv+=1.1;return}rideT=T;
 const s=(ride.n=(ride.n||0)+1)%2?1:-1;for(const o of charms){if(o===m||o.free||o.dy<0)continue;o.pv+=3.4;o.om+=s*(o.k==='hang'?.9:.6);if(o.k==='loose')o.vz+=.9}
 near(D.tag.cx,D.tag.cy,330,(a,d,X,Y)=>{const q=170*Math.exp(-((d/170)**2))/(d+30)*(calm?.2:1);ux[a]+=X*q;uy[a]+=Y*q});if(!calm)tag.sv+=.8}
function rideStep(h){rideK=clamp(rideK+(riding?h*1.6:-h*2.2),0,1);pulse*=1-5*h;if(!riding)return;const live=ac&&ac.state==='running';
 if(live)while(ticks.length&&ticks[0][0]<=ac.currentTime)thump(ticks.shift()[1]);else if(T-rideT>SPB*4)thump(1);
 if(engine&&live){if(T>engine.bump){engine.bump=T+rnd(2.8,7);const t=ac.currentTime+.02;tone(t,'sine',70,32,.2,.35,.28,engine.g);nz(t+.03,'bandpass',2600,.07,.12);nz(t+.09,'bandpass',3400,.05,.08);by.matatu.pv+=8;by.matatu.om+=rnd(-.6,.6);shake=Math.max(shake,.45)}
  if(T>engine.hoot){engine.hoot=T+rnd(14,26);hoot()}}}
on(document,'visibilitychange',()=>{if(!ac)return;if(document.hidden){ac.suspend();hush()}else if(riding||spraying){ac.resume();sil&&sil.play().catch(()=>{})}});
$('kmusic').addEventListener('click',()=>D&&mode==='play'&&ride());

/* ---------- the spray can: it comes off its chain and into your hand ---------- */
const INKS=[['#FF3EA5','Pink'],['#D6F20B','Lime'],['#FF6A12','Orange'],['#B26BFF','Purple'],['#FFFFFF','White']],NIBS=[['Fine',2.4,8],['Medium',6,15],['Fat',12,24]];
const pc=$('paint'),wc=$('wet'),cc=$('can'),pg=pc.getContext('2d'),wg=wc.getContext('2d'),ps={col:INKS[0][0],nib:1};
let spraying=false,hand=null,PW=0,PH=0,PR=1,past=[],box=null,drips=[],press=null,p0=null,p1=null,pt0=0,spd=0,held=0,dripped=false,pool=0,hiss=null,melting=null,dirty=false;
function sizePaint(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||w===PW&&h===PH)return;let old=null;if(dirty){old=document.createElement('canvas');old.width=pc.width;old.height=pc.height;old.getContext('2d').drawImage(pc,0,0)}
 const k=w/(PW||w),oh=PH;PR=Math.min(2,devicePixelRatio||1);PW=w;PH=h;for(const c of[pc,wc]){c.width=Math.round(w*PR);c.height=Math.round(h*PR)}wg.setTransform(PR,0,0,PR,0,0);if(old)pg.drawImage(old,0,0,w*PR,oh*k*PR);past=[];box=null;drips=[];tools()}
function pickUp(x,y){if(spraying||mode!=='play')return;const o=by.can;closeFan();grab=down=null;ae=0;for(let i=0;i<6;i++)queue.push({t:T+i*.085,f:()=>{o.om+=i%2?3.4:-3.4}});o.pv+=6;o.glow=.8;hand={tx:x===undefined?vw*.5:x*VS+ox,ty:y===undefined?vh*.45:y*VS+oy,k:0,show:x!==undefined};spraying=true;$('hero').classList.add('spraying');busy();shock(o.c[0],o.c[1],.4);say(key==='p'?'Drag to spray. Sign your name.':'Hold and drag to spray. Sign your name.');sizePaint();tools();
 try{if(audio()){const t=ac.currentTime+.04;for(let i=0;i<7;i++){nz(t+i*.085,'bandpass',i%2?3900:3100,.16,.04,master);tone(t+i*.085,'triangle',i%2?1900:1500,1200,.03,.03,.05,master)}}}catch{}}
function putBack(now){if(!spraying&&!hand)return;endPress();commit();spraying=false;$('hero').classList.remove('spraying');busy();if(!riding)hush();hand=null;cc.style.display='none'}
function nibR(){const n=NIBS[ps.nib][1];return ps.nib?Math.max(n*.6,n-spd*.0025):n}
function grow(x,y,r){if(!box)box=[x-r,y-r,x+r,y+r];else{box[0]=Math.min(box[0],x-r);box[1]=Math.min(box[1],y-r);box[2]=Math.max(box[2],x+r);box[3]=Math.max(box[3],y+r)}}
function dab(x,y){const r=nibR(),fine=!ps.nib,reach=fine?3:r*1.9,n=fine?1:Math.round(r*.8);wg.fillStyle=ps.col;wg.globalAlpha=fine?.2:.12;wg.beginPath();wg.arc(x,y,r*(fine?1.6:2),0,7);wg.fill();wg.globalAlpha=1;wg.beginPath();wg.arc(x,y,r,0,7);wg.fill();wg.globalAlpha=.6;
 for(let i=0;i<n;i++){const a=rnd(TAU),d=r+Math.random()**2*reach,s=fine?.7:.7+rnd(1.5);wg.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d,s,s)}wg.globalAlpha=1;grow(x,y,r+reach+2)}
function seg(a,c,b){const n=Math.max(1,Math.ceil((Math.hypot(c.x-a.x,c.y-a.y)+Math.hypot(b.x-c.x,b.y-c.y))/Math.max(.6,nibR()*.3)));for(let i=1;i<=n;i++){const t=i/n,u=1-t;dab(u*u*a.x+2*u*t*c.x+t*t*b.x,u*u*a.y+2*u*t*c.y+t*t*b.y)}}
const mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2}),drip=(x,y)=>{const r=nibR();drips.push({x:x+rnd(-.3,.3)*r,y:y+r*.6,len:0,max:16+rnd(ps.nib===2?70:40),w:r*rnd(.45,.75),c:ps.col})};
function point(p,t){const dt=Math.max(1,t-pt0)/1000;pt0=t;if(!p1){p0=p1=p;dab(p.x,p.y);return}const d=Math.hypot(p.x-p1.x,p.y-p1.y);spd+=(d/dt-spd)*.35;if(d<.4)return;seg(mid(p0,p1),p1,mid(p1,p));p0=p1;p1=p;held=0;dripped=false;if(ps.nib&&spd<70){pool+=dt;if(pool>.3){pool=0;drip(p.x,p.y)}}else pool=Math.max(0,pool-dt)}
function commit(){if(!box)return;const x0=Math.max(0,Math.floor(box[0]*PR)),y0=Math.max(0,Math.floor(box[1]*PR)),x1=Math.min(pc.width,Math.ceil(box[2]*PR)),y1=Math.min(pc.height,Math.ceil(box[3]*PR));
 if(x1>x0&&y1>y0){past.push({x:x0,y:y0,i:pg.getImageData(x0,y0,x1-x0,y1-y0)});if(past.length>25)past.shift();pg.drawImage(wc,0,0);dirty=true}wg.clearRect(0,0,PW,PH);box=null;drips=[];tools()}
function endPress(){if(press===null)return;if(p1&&p0)seg(mid(p0,p1),p1,p1);if(ps.nib&&pool>.15&&p1)drip(p1.x,p1.y);press=null;if(hiss){try{hiss.g.gain.setTargetAtTime(0,ac.currentTime,.03);hiss.s.stop(ac.currentTime+.25)}catch{}hiss=null}}
function melt(){commit();if(!dirty)return;const c=document.createElement('canvas');c.width=pc.width;c.height=pc.height;c.getContext('2d').drawImage(pc,0,0);const n=Math.ceil(PW/3),v=[];let a=0;for(let i=0;i<n;i++){a=clamp(a+rnd(-.16,.16),0,1);v.push([a*.45,.75+.5*(.5+.5*Math.sin(i*.37+Math.sin(i*.11)*3))])}melting={c,v,t:0};past=[];dirty=false;tools()}
const xy=e=>{const r=wc.getBoundingClientRect();return{x:(e.clientX-r.left)/KS,y:(e.clientY-r.top)/KS}};
wc.addEventListener('pointerdown',e=>{if(!spraying||press!==null||e.button)return;e.preventDefault();commit();try{wc.setPointerCapture(e.pointerId)}catch{}press=e.pointerId;p0=p1=null;spd=held=pool=0;dripped=false;pt0=e.timeStamp;const p=xy(e);hand.tx=p.x;hand.ty=p.y;point(p,pt0);
 try{if(audio()){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;s.loop=true;f.type='bandpass';f.frequency.value=5200;f.Q.value=.6;g.gain.setValueAtTime(0,ac.currentTime);g.gain.setTargetAtTime(.075,ac.currentTime,.02);s.connect(f).connect(g).connect(master);s.start();hiss={s,g}}}catch{}});
wc.addEventListener('pointermove',e=>{if(!spraying)return;if(press!==null&&press!==e.pointerId)return;const p=xy(e);hand.tx=p.x;hand.ty=p.y;hand.show=e.pointerType!=='touch';if(press===null)return;let l=e.getCoalescedEvents?e.getCoalescedEvents():[];if(!l.length)l=[e];for(const q of l)point(xy(q),q.timeStamp||e.timeStamp)});
for(const n of['pointerup','pointercancel'])wc.addEventListener(n,e=>{if(press===e.pointerId)endPress()});
function paintStep(dt){if(!D)return;
 if(press!==null&&p1){held+=dt;if(ps.nib&&held>.14){wg.fillStyle=ps.col;wg.globalAlpha=.05;wg.beginPath();wg.arc(p1.x,p1.y,nibR()*(1.2+Math.min(1.2,held)),0,7);wg.fill();wg.globalAlpha=1;grow(p1.x,p1.y,nibR()*2.6)}if(ps.nib&&held>.5&&!dripped){dripped=true;drip(p1.x,p1.y)}}
 drips=drips.filter(d=>{const g=Math.min(d.max-d.len,(34+d.max*.3)*dt*(1-d.len/d.max*.8));if(g<=.05*Math.min(1,dt*60))return false;wg.fillStyle=d.c;wg.fillRect(d.x-d.w/2,d.y+d.len,d.w,g+1);d.len+=g;wg.beginPath();wg.arc(d.x,d.y+d.len,d.w*.62,0,7);wg.fill();grow(d.x,d.y+d.len,d.w+2);return true});
 if(box&&press===null&&!drips.length)commit();
 if(melting){const m=melting;m.t+=dt;pg.clearRect(0,0,pc.width,pc.height);const w=3*PR;let on=0;pg.globalAlpha=clamp(1.9-m.t*1.4,0,1);m.v.forEach(([d,k],i)=>{const t=Math.max(0,m.t-d),y=(PH*1.5*k*t*t+30*t)*PR;if(y<pc.height)on=1;const W=Math.min(w,pc.width-i*w);if(W>0&&y<pc.height)pg.drawImage(m.c,i*w,0,W,m.c.height,i*w,y,W,m.c.height+y*1.1)});pg.globalAlpha=1;if(!on||m.t>1.6||dirty){pg.clearRect(0,0,pc.width,pc.height);melting=null}}
 if(hand){const q=hand,d=Math.max(8,NIBS[ps.nib][1]*2),on=press!==null;q.k+=((on?1.25:1)-q.k)*(1-Math.pow(.7,dt*60));cc.style.display=q.show||on?'block':'none';cc.style.width=cc.style.height=d+'px';cc.style.setProperty('--c',ps.col);cc.style.transform=`translate(${(q.tx-d/2).toFixed(1)}px,${(q.ty-d/2).toFixed(1)}px) scale(${q.k.toFixed(3)})`}}
function tools(){$('unspray').disabled=$('wipe').disabled=false;const n=past.length||box;$('unspray').style.opacity=n?1:.45;$('wipe').style.opacity=dirty||box?1:.45}
INKS.forEach(([c,n])=>{const b=document.createElement('button');b.type='button';b.className='ink';b.setAttribute('aria-label',n);b.innerHTML='<i></i>';b.style.setProperty('--c',c);b.onclick=()=>{commit();ps.col=c;marks()};b.dataset.c=c;$('inks').append(b)});
NIBS.forEach(([n,,d],i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',n+' line');b.innerHTML=`<i style="width:${d}px;height:${d}px"></i>`;b.onclick=()=>{commit();ps.nib=i;marks()};$('nibs').append(b)});
function marks(){[...$('inks').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===ps.col));[...$('nibs').children].forEach((b,i)=>{b.setAttribute('aria-pressed',i===ps.nib);b.style.setProperty('--c',ps.col)})}marks();
$('unspray').onclick=()=>{commit();const p=past.pop();if(p){pg.putImageData(p.i,p.x,p.y);if(!past.length)dirty=pg.getImageData(0,0,pc.width,pc.height).data.some((v,i)=>i%4===3&&v>0)}tools()};
$('wipe').onclick=()=>melt();$('done').onclick=()=>{const had=dirty||box;putBack();say(had?'Looking good. Smash it to wash it off.':'');cv.focus({preventScroll:true})};
on(window,'keydown',e=>{if(e.key==='Escape'&&spraying)$('done').click()});$('kspray').addEventListener('click',()=>{if(D){pickUp();$('inks').firstChild.focus()}});

/* ---------- step ---------- */
function step(h){T+=h;
 if(queue.length){const q=queue;queue=[];for(const e of q)e.t<=T?e.f():queue.push(e)}
 rideStep(h);
 if(buzz>0)buzz-=h;
 if(grab&&grab.chain){let X=mouse.wx-grab.sx,Y=mouse.wy-grab.sy;const d=Math.hypot(X,Y),e=d?150*(1-Math.exp(-d/150))/d:0;haul(grab.rx,grab.ry,X*e,Y*e);if(d>430){const g=grab;grab=null;shock(g.rx,g.ry,.7);twang(g,d)}}
 netStep(h);for(const o of charms){charmStep(o,h);if(o.rope)ropeStep(o,h);if(o.glow)o.glow=Math.max(0,o.glow-h*1.4)}tagStep(h);whirlStep(h);flagStep(h);
 if(mode==='drop')dropStep(h);if(ae>0)ae=Math.max(0,ae-h);fanT=clamp(fanT+(fan?h*1.6:-h*3),0,1);if(!!fan!==mixing){$('hero').classList.toggle('mixing',mixing=!!fan);busy()}for(const c of cards)c.hv=lerp(c.hv,c.on?1:0,12*h);if(flood.r<4000)flood.r+=1100*h;
 for(const p of parts){p.t+=h;p.vy+=1300*h;p.x+=p.vx*h;p.y+=p.vy*h;p.th+=p.om*h}parts=parts.filter(p=>p.t<p.l);
 for(const w of waves)w.t+=h;waves=waves.filter(w=>w.t*w.v<(w.type===4?4.5:w.type?3.3:1.9));
 shake*=1-6*h;flash*=1-7*h;mouse.vx*=1-9*h;mouse.vy*=1-9*h;
 const k=1-Math.exp(-6*h);mouse.lx=lerp(mouse.lx,mouse.sx,k);mouse.ly=lerp(mouse.ly,mouse.sy,k);mouse.lo=lerp(mouse.lo||0,mouse.on,k*.5);for(const o of charms)o.hov=lerp(o.hov,o.hv||0,k*2)}

/* ---------- draw ---------- */
function resize(){vw=cv.clientWidth||1;vh=cv.clientHeight||1;KS=(cv.getBoundingClientRect().width||vw)/vw;const cut=phone?0:Math.max(0,vh-innerHeight/KS);if(Math.abs(vh-cut-VV)>.5){VV=vh-cut;frameEl.style.setProperty('--cut',cut.toFixed(0)+'px')}
 const d=Math.min(devicePixelRatio||1,2)*resK*KS,m=Math.min(1,2300/(Math.max(vw,vh)*d)),W=Math.round(vw*d*m),H=Math.round(vh*d*m);
 if(W!==RW||H!==RH){RW=cv.width=W;RH=cv.height=H;gl.bindTexture(gl.TEXTURE_2D,ftex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,ftex,0)}
 if(!D)return;const slim=phone&&vw<600;var GUT=0;
 if(key==='p'){const tab=vw>=600;GUT=(phone&&!tab)?40:0;VS=phone?(tab?Math.max(vw/720,Math.min(vw/740,vh/1240)):(vw-GUT)/720):Math.max(VV/1440,Math.min(vw/756,VV/1330));oy=phone?(tab?(vh-1214*VS)/2-44*VS:(function(){const nw=performance.now();if(!window.__band||nw-window.__band[1]>700){let B=140;try{const L=document.querySelector('.ph-hero .ph-links'),C=cv.getBoundingClientRect();if(L&&C.height){const t=(C.bottom-L.getBoundingClientRect().top)/KS;if(t>40&&t<vh*.6)B=Math.round(t+34)}}catch(e){}window.__band=[B,nw]}const BAND=window.__band[0];let o=Math.min(54-44*VS,vh-BAND-1332*VS);if(o+27*VS<-10){VS=(vh-BAND+10)/1305;o=vh-BAND-1332*VS}return o})()):VV/2-690*VS}
 else{GUT=44;VS=Math.min(Math.max(VV/776,(vw-GUT)/1352),(vw-GUT)/1290);oy=(VV-776*VS)/2}
 visW=vw/VS;ox=vw/2-D.W/2*VS+GUT/2}
function makeHooks(){const c=document.createElement('canvas');const K=1.25;c.width=D.plate[2]*K;c.height=D.plate[3]*K;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);g.fillStyle='#fff';for(const n in D.ropes){g.beginPath();D.ropes[n].poly.forEach((p,i)=>g[i?'lineTo':'moveTo']((p[0]-D.plate[0])*K,(p[1]-D.plate[1])*K));g.closePath();g.fill()}tex.h=upload(c)}
function setView(){const c=calm?0:shake,a=.004*c*Math.sin(T*39),sx=7*c*Math.sin(T*52),sy=9*c*Math.cos(T*47),kx=2*VS/vw,ky=2*VS/vh,cx=(vw/2-ox)/VS,cy=(vh/2-oy)/VS,C=Math.cos(a),S=Math.sin(a);
 view.set([C*kx,-S*ky,0,-S*kx,-C*ky,0,(-C*cx+S*cy+sx)*kx,(S*cx+C*cy-sy)*ky,1])}
const M=new Float32Array(9);
function sprite(o,x,y,th,sx,sy,a,sh,lod,lit,tn){const u=P.s.u,c=Math.cos(th),s=Math.sin(th),W=o.W,H=o.H,lx=o.o[0]-o.c[0],ly=o.o[1]-o.c[1];M.set([c*sx*W,s*sx*W,0,-s*sy*H,c*sy*H,0,x+c*sx*lx-s*sy*ly,y+s*sx*lx+c*sy*ly,1]);
 gl.uniformMatrix3fv(u.m,false,M);const g=sh?20:0;gl.uniform4f(u.uvr,o.uv[0]/D.atlas[0],o.uv[1]/D.atlas[1],o.uv[2]/D.atlas[0],o.uv[3]/D.atlas[1]);gl.uniform2f(u.grow,1+2*g/o.uv[2],1+2*g/o.uv[3]);gl.uniform1f(u.a,a);gl.uniform1f(u.sh,sh);gl.uniform1f(u.lod,lod);gl.uniform1f(u.lit,lit);gl.uniform4fv(u.tint,tn||o.tint);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
let cardTint=[0,0,0,0],cardLit=1;
function cardDraw(uvr,x,y,a,w,l,al,sh,lod){const u=P.s.u,c=Math.cos(a),s=Math.sin(a);M.set([-s*w,c*w,0,-c*l,-s*l,0,x+c*l+s*w/2,y+s*l-c*w/2,1]);gl.uniformMatrix3fv(u.m,false,M);gl.uniform4f(u.uvr,...uvr);const g=sh?.16:0;gl.uniform2f(u.grow,1+g*1.4,1+g*.5);gl.uniform1f(u.a,al);gl.uniform1f(u.sh,sh);gl.uniform1f(u.lod,lod);gl.uniform1f(u.lit,cardLit);gl.uniform4fv(u.tint,cardTint);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
function drawCharm(o,hv){const p=o._p;if(p.a<.01)return;if(o.rope){cardTint=o.tint;cardLit=1.15-.3*hv*(o.off?0:1);drawRope(o);cardTint=[0,0,0,0];cardLit=1}const loose=o===(grab&&grab.o)||o.off||p.b>0||ae>0,lift=Math.max(o.z,p.b*.35,o.dy<0?.4:0,ae>0?.2:0,o.hov*.08),flat=!loose;
 const lod=Math.max(flat?Math.log2(1+hv*5):0,p.b>0?Math.max(0,-p.dep)*1.1:0),lit=(flat?1-.3*hv:1)*(1-.28*p.b*Math.max(0,-p.dep))*(o.n==='ps'||o.n==='ai'?1+.12*Math.max(0,Math.sin(T*1.6+o.i)):1)*(1+o.hov*.1)*((o.lit||1)+.7*(o.glow||0));
 const par=(.004+.012*lift)*(calm||o.rope?0:1),px=p.x+(mouse.lx-.5)*-D.W*par,py=p.y+(mouse.ly-.5)*-D.H*par,cx=o.coin>0?Math.cos((1-o.coin)*TAU*2):1;
 if(lift>.03)sprite(o,px+4+22*lift,py+7+46*lift,p.th,p.s*cx,p.s,p.a,.55*clamp(lift*5,0,1),3+lift*1.6,1);
 sprite(o,px,py,p.th,p.s*(Math.abs(cx)<.04?.04:cx),p.s,p.a,0,lod,lit)}
function paths(){const list=charms.filter(o=>o.aeA&&!o.off&&!o.free),al=ease(Math.min((AE-ae)/.5,ae/.7));gl.bindTexture(gl.TEXTURE_2D,tex.c);
 for(const o of list){if(o.r<16)continue;const sv=o.ph,B=base(o),X=B[0]+o.x,Y=B[1]+o.y;for(let i=0;i<20;i++){const q=aePos(o,(i/20*TAU-o.ph+TAU*2)/1.35),big=i%5===0,w=big?20:7;cardDraw([.0,1040/1088,48/1024,48/1088],X+q[0]-0,Y+q[1]+w/2,-Math.PI/2,w,w,al*(big?1:.75),0,0)}}
 gl.bindTexture(gl.TEXTURE_2D,tex.a);
 for(const o of list){const B=base(o),X=B[0]+o.x,Y=B[1]+o.y,s0=o.k==='digit'?1:1/(1-Math.min(o.z,.75)*.85);for(let k=6;k>0;k--){const q=aePos(o,T-k*.065),h=k/6;sprite(o,X+q[0],Y+q[1],o.th,s0*q[2],s0*q[2],al*.42*(1-h*.7),0,0,1,[lerp(1,.45,h),lerp(.35,.3,h),lerp(.75,1,h),.75])}}}
function useSpr(){gl.useProgram(P.s.p);gl.bindVertexArray(quad);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex.a);gl.uniformMatrix3fv(P.s.u.view,false,view)}
function draw(){resize();setView();const hv=clamp(tag.h,0,1),n=dx.length;for(let a=0;a<n;a++){buf[a*2]=dx[a];buf[a*2+1]=dy[a]}
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,RW,RH);gl.clearColor(.006,.006,.014,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.BLEND);
 {const fo=Math.max(hv,flagAmt()*.8),wide=key==='w',cx=wide?672:378,cy=wide?330:640,cw=wide?660:430,ch=wide?400:760,A=vw/vh,B=cw/ch,ww=A>B?cw:ch*A,hh=A>B?cw/A:ch,b=P.b.u,pl=D.plate,on=drop&&mode==='drop'?ease((drop.t-.3)/.9):1;
 if(!bgT){bgT=gl.createTexture();bgF=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,bgT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,384,384,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,bgF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,bgT,0)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,bgF);gl.viewport(0,0,384,384);gl.useProgram(P.b.p);gl.bindVertexArray(quad);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex.p);gl.uniform4f(b.rc,(cx-pl[0])/pl[2],(cy-pl[1])/pl[3],ww/pl[2],hh/pl[3]);const sw=calm?0:1;gl.uniform2f(b.shf,((mouse.lx-.5)*26+sw*7*Math.sin(T*.31))/pl[2],((mouse.ly-.5)*18+sw*6*Math.cos(T*.27))/pl[3]);gl.uniform2f(b.px,17/pl[2],17/pl[3]);gl.uniform1f(b.k,.62*on*(1-.45*fo));gl.uniform1f(b.asp,A);gl.uniform4f(b.tb,flood.b[0],flood.b[1],flood.b[2],flood.b[3]*clamp(flood.r/900,0,1)*.9);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,RW,RH);gl.useProgram(P.c.p);gl.uniform1f(P.c.u.cut,CUT());gl.bindTexture(gl.TEXTURE_2D,bgT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.bindTexture(gl.TEXTURE_2D,tex.p);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_COLOR)}
 gl.useProgram(P.p.p);gl.bindVertexArray(mesh.vao);gl.bindBuffer(gl.ARRAY_BUFFER,mesh.d);gl.bufferSubData(gl.ARRAY_BUFFER,0,buf);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex.p);let u=P.p.u;
 const foc=Math.max(hv,flagAmt()*.8),pv=new Float32Array(view);if(drop&&drop.y<0){pv[6]+=view[3]*drop.y;pv[7]+=view[4]*drop.y}gl.uniformMatrix3fv(u.view,false,pv);gl.uniform4fv(u.rect,D.plate);gl.uniform1f(u.blur,foc*3.6);gl.uniform1f(u.dim,(1-.3*foc)*(1-.5*flagAmt()));gl.uniform1f(u.tr,flood.r);gl.uniform4fv(u.ta,flood.a);gl.uniform4fv(u.tb,flood.b);gl.uniform2f(u.tc,flood.x,flood.y);gl.uniform1i(u.hm,1);gl.uniform1f(u.hk,0);gl.drawElements(gl.TRIANGLES,mesh.n,gl.UNSIGNED_SHORT,0);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);useSpr();const back=[],front=[];
 for(const n in D.ropes){const o=by[n];o._p=pose(o);if(!(o===(grab&&grab.o)||o.off||o.free>0))drawCharm(o,foc)}
 gl.useProgram(P.p.p);gl.bindVertexArray(mesh.vao);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex.h);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex.p);gl.uniform1f(P.p.u.hk,1);gl.drawElements(gl.TRIANGLES,mesh.n,gl.UNSIGNED_SHORT,0);useSpr();if(ae>0)paths();
 for(const o of charms){o._p=pose(o);if(o.rope&&!(o===(grab&&grab.o)||o.off||o.free>0))continue;const top=o===(grab&&grab.o)||o.off||o.free>0||(o.k==='loose'&&o.z>.25);if(o._p.b>0)(o._p.dep>0&&(o._p.b>.6||whirl.end)?front:back).push(o);else if(top)front.push(o);else drawCharm(o,foc)}
 back.sort((a,b)=>a._p.dep-b._p.dep);front.sort((a,b)=>a._p.dep-b._p.dep);const gi=grab&&grab.o?front.indexOf(grab.o):-1;if(gi>=0)front.push(front.splice(gi,1)[0]);
 for(const o of back)drawCharm(o,foc);
 /* tag */
 const s=tagS()*(tag.h<0?1+tag.h:1),hh=Math.max(0,tag.h),k=whirl||tag.slam?hh:0,par=calm?0:.01,TX=lerp(D.tag.cx,D.ring[3],k)+tag.x+(tag.mx||0)-(mouse.lx-.5)*D.W*par,TY=lerp(D.tag.cy,D.ring[4],k)+tag.y+tag.dy+(tag.my||0)-(mouse.ly-.5)*D.H*par;tag.px0=TX;tag.py0=TY;
 const cz=Math.cos(tag.rz),sz=Math.sin(tag.rz),cx=Math.cos(tag.rx),sx=Math.sin(tag.rx),cy=Math.cos(tag.ry),sy=Math.sin(tag.ry);
 const Rx=[[1,0,0],[0,cx,-sx],[0,sx,cx]],Ry=[[cy,0,sy],[0,1,0],[-sy,0,cy]],Rz=[[cz,-sz,0],[sz,cz,0],[0,0,1]],mul=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j])),R=mul(mul(Rx,Ry),Rz);
 gl.useProgram(P.t.p);gl.bindTexture(gl.TEXTURE_2D,tex.t);u=P.t.u;gl.uniformMatrix3fv(u.view,false,view);gl.uniformMatrix3fv(u.rot,false,[R[0][0],R[1][0],R[2][0],R[0][1],R[1][1],R[2][1],R[0][2],R[1][2],R[2][2]]);
 gl.uniform4f(u.box,D.tag.x,D.tag.y,D.tag.w,D.tag.h);gl.uniform2f(u.at,TX,TY);gl.uniform2f(u.ctr,D.tag.cx,D.tag.cy);gl.uniform2f(u.sq,1+tag.sq*.6,1-tag.sq);gl.uniform1f(u.s,s);gl.uniform1f(u.a,tag.a);gl.uniform1f(u.shine,tag.shine);gl.uniform1f(u.glint,mouse.lx*1.2-.1);const mix2=clamp((flood.r-Math.hypot(TX-flood.x,TY-flood.y))/200,0,1);{const g=flagAmt();gl.uniform4fv(u.tint,flood.a.map((v,i)=>lerp(lerp(v,flood.b[i],mix2),i<3?0:1.25,g)))}
 const lift=hh+(grab&&grab.tag?.12:0);gl.uniform1f(u.grow,1.12);gl.uniform1f(u.sh,.62-.12*lift);gl.uniform1f(u.lod,3.2+lift*1.8);gl.uniform2f(u.off,4+16*lift,9+70*lift);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 gl.uniform1f(u.grow,1);gl.uniform1f(u.sh,0);gl.uniform2f(u.off,0,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 useSpr();for(const o of front)drawCharm(o,flag&&!(o===(grab&&grab.o))?foc:0);if(flag)drawFlag();
 if(fanT>.01){gl.bindTexture(gl.TEXTURE_2D,tex.c);const o=cards.filter(c=>!(chip&&chip.c===c));if(chip)o.push(chip.c);for(const c of o){const p=cardPose(c),w=CW*p.k,l=CL*p.k;if(p.al<.01)continue;cardDraw(c.uv,p.x+8,p.y+16,p.a,w,l,p.al,.5,4);cardDraw(c.uv,p.x,p.y,p.a,w,l,p.al,0,0)}gl.bindTexture(gl.TEXTURE_2D,tex.a)}
 for(const p of parts){const a=clamp((p.l-p.t)*3,0,1),g=p.k*(1+p.t*.5);sprite(p.s,p.x,p.y,p.th,g,g,a,0,0,1)}
 /* post */
 gl.bindTexture(gl.TEXTURE_2D,ftex);gl.generateMipmap(gl.TEXTURE_2D);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,RW,RH);gl.disable(gl.BLEND);gl.useProgram(P.f.p);u=P.f.u;gl.uniform1f(u.cut,CUT());
 gl.uniform2f(u.res,RW,RH);gl.uniform2f(u.light,mouse.lx,1-mouse.ly);gl.uniform1f(u.lightOn,(mouse.lo||0)*.8);gl.uniform1f(u.flash,flash>.01?flash*(calm?.25:1):0);gl.uniform1f(u.time,T);gl.uniform1f(u.ride,rideK);gl.uniform1f(u.pulse,pulse*(calm?.2:1));{const o=by.matatu,q=o._p,c=Math.cos(q.th)*q.s*o.q,n=Math.sin(q.th)*q.s*o.q,H=toUV(q.x+c*262-n*112,q.y+n*262+c*112);gl.uniform4f(u.head,H[0],H[1],.34+.3*Math.sin(calm?0:T*.7),0)}
 const wa=new Float32Array(24),ws=new Float32Array(6);waves.slice(-6).forEach((w,i)=>{wa.set([w.x,w.y,w.t*w.v,w.type],i*4);ws[i]=w.type?w.s:w.s*Math.max(0,1-w.t*w.v/1.7)});gl.uniform4fv(u.w,wa);gl.uniform1fv(u.ws,ws);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}

/* ---------- loading ---------- */
const busy=()=>document.documentElement.classList.toggle('pile-busy',!!(mixing||spraying));
const store={};let done=0,total=1;
async function load(k){if(store[k])return store[k];const names=['pile','charms','tag'],got=[0,0,0],size=[9e5,9e5,3e5];const imgs=await Promise.all(names.map(async(n,i)=>{const r=await fetch(`${BASE}${n}-${k}.webp`);if(!r.ok)throw Error(n);const len=+r.headers.get('content-length')||size[i],rd=r.body.getReader(),ch=[];for(;;){const{done:d,value}=await rd.read();if(d)break;ch.push(value);got[i]+=value.length;$('load').firstChild.style.width=Math.min(100,got.reduce((a,b)=>a+b)/(size[0]+size[1]+size[2])*100)+'%'}
  return createImageBitmap(new Blob(ch,{type:'image/webp'}),{premultiplyAlpha:'premultiply'})}));return store[k]=imgs}
function upload(img,mirror){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const w=mirror?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4);return t}
function small(img,div,ch){const c=document.createElement('canvas');c.width=Math.ceil(img.width/div);c.height=Math.ceil(img.height/div);const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,c.width,c.height);const s=g.getImageData(0,0,c.width,c.height).data,d=new Uint8Array(c.width*c.height);for(let i=0;i<d.length;i++)d[i]=ch==='a'?s[i*4+3]:Math.max(s[i*4],s[i*4+1],s[i*4+2]);return{d,w:c.width,h:c.height}}
let want='';
async function setScene(k){if(want===k)return;want=k;const im=await load(k);if(want!==k)return;for(const t of Object.values(tex))gl.deleteTexture(t);tex={p:upload(im[0],1),a:upload(im[1]),t:upload(im[2])};try{await Promise.race([Promise.all([document.fonts.load('600 27px Inter Tight'),document.fonts.load('400 19px Inter Tight')]),new Promise(r=>setTimeout(r,900))])}catch{}plateL=small(im[0],8,'l');atlasA=small(im[1],4,'a');
 putBack(1);key=k;D=DATA[k];grab=down=whirl=null;queue=[];parts=[];waves=[];tag.a=0;tag.slam=0;tag.x=tag.y=tag.vx=tag.vy=0;makeNet();makeCharms();makeRopes();makeHooks();makeCards();fan=fanT=ae=0;chip=flag=null;flood={a:[0,0,0,0],b:[0,0,0,0],r:9999,x:0,y:0};resize();$('load').style.opacity=0;if(waiting){mode='hold';window.__pileReady=true}else dropIn();
 if(calm){mode='play';drop=null;tag.dy=tag.dt=0;tag.rz=0;charms.forEach(o=>{o.dy=o.dt=0});$('bar').classList.add('on')}}
const fit=()=>{resize();return setScene(cv.clientWidth/(VV||cv.clientHeight)<.74?'p':'w').catch(()=>{if(!D)bail()})};

{
 P={p:prog(V_PLATE,F_PLATE),s:prog(V_SPR,F_SPR),t:prog(V_TAG,F_TAG),f:prog(V_FULL,F_POST),b:prog(V_FULL,F_BG),c:prog(V_FULL,F_CP)};
 quad=gl.createVertexArray();gl.bindVertexArray(quad);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 ftex=gl.createTexture();fbo=gl.createFramebuffer();
 let last=0,acc=0,slow=0,seen=true;const H=1/120;
 const frame=t=>{if(dead)return;requestAnimationFrame(frame);if(dead||!D||!seen||mode==='hold'||window.pileTest)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;
  if(mode==='play'&&T>5){slow=lerp(slow,dt>.03?1:0,.015);if(slow>.7&&resK>.72){resK*=.86;slow=0}}
  acc+=dt;let n=0;while(acc>=H&&n++<7){step(H);acc-=H}if(n>7)acc=0;draw();paintStep(dt)};
 requestAnimationFrame(frame);const io=new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(ac&&riding)seen?ac.resume():ac.suspend()});io.observe(cv);
 const go=()=>{if(!waiting)return;waiting=false;if(D&&mode==='hold')setTimeout(()=>!dead&&dropIn(),180)};on(window,'countdown-open',go);if(waiting)setTimeout(go,26000);
 api.stop=()=>{dead=true;try{if(riding)ride();clearInterval(timer);endPress();ac&&ac.close();hush()}catch{}io.disconnect();bin.abort();const x=gl.getExtension('WEBGL_lose_context');x&&x.loseContext()};
 api.at=()=>{const r=cv.getBoundingClientRect(),d=DATA[key||'w'];return[r.left+(d.tag.cx*VS+ox)*KS,r.top+(d.tag.cy*VS+oy)*KS]};
 on(window,'resize',()=>{fit();sizePaint()});sizePaint();fit();if(phone){setTimeout(fit,900);setTimeout(fit,2500)}
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!dead)bail()});
 window.pile={paint:paintStep,ride:()=>[riding,+rideK.toFixed(2),ac&&ac.state,ticks.length],step,draw,ready:()=>!!D,info:()=>({mode,ae,fan,fanT,h:tag.h,whirl:!!whirl,charms:charms.map(o=>[o.n,o.x|0,o.y|0,+o.th.toFixed(2)]),max:[Math.max(...dx.map(Math.abs)),Math.max(...dy.map(Math.abs))]}),pt:(x,y)=>[x*VS+ox,y*VS+oy],by:()=>by,card:pickCard,grab:()=>grab,m:mouse};
}

}
})();
