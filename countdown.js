/* COUNTDOWN for sylviamwihaki.com
   5, 4, 3, 2, 1 in the site's own colours, then the screen opens in a circle on her name tag,
   straight into the hero video. It holds on MOJA until the video underneath is ready.
   Add ?countdown to the address to see it again in the same visit.

   To use it, put this straight after <body>:
       <script src="countdown.js"></script>
   Options, written on that same tag:
       data-every="visit"   (default) plays once per visit
       data-every="load"    plays every time the page loads
       data-beat="0.9"      seconds per number */
(function () {
  'use strict';
  var tag = document.currentScript, d = document, root = d.documentElement;
  var every = tag && tag.dataset.every || 'visit', beat = +(tag && tag.dataset.beat) || 0.9;
  var bgq = location.search.match(/[?&]cdbg=(\d)/), bg = bgq ? +bgq[1] : (tag && tag.dataset.bg ? +tag.dataset.bg : 3);   /* background: 3 = the word repeated (her pick); 0 stripes, 1 flat, 2 dots */

  /* ---------- the drawing. Runs in a worker so the site loading underneath can't make it stutter ---------- */
  function engine(cv, BEAT, say, manual, BGM) {
    BGM = +BGM || 0;
    var LAYERS = 34, GLYPHS = {"5":[694,[22,-10,674,716],"M660 716 659 440H298V421Q315 421 349 421Q383 421 425 416Q467 412 511 401Q555 390 591 368Q627 346 650 310Q674 275 674 222Q674 170 650 128Q627 85 584 54Q542 24 482 7Q423 -10 351 -10Q278 -10 218 8Q157 25 114 56Q70 88 46 132Q22 177 22 231H296Q296 214 308 204Q321 194 346 194Q369 194 383 202Q397 211 397 224Q397 243 370 252Q342 261 300 268Q258 275 210 283Q161 291 120 308Q78 326 50 357Q22 388 22 440V716Z"],"4":[846,[50,0,820,716],"M464 315 544 333V451ZM820 0H544V153L50 152L380 716H820Z"],"3":[725,[14,-10,709,726],"M432 230Q432 241 422 248Q413 254 396 256Q356 260 333 288Q310 316 310 353Q310 390 334 419Q357 448 396 463Q412 471 412 486Q412 502 396 512Q379 522 357 522Q328 522 310 506Q291 490 288 465L14 485Q14 539 40 584Q65 628 111 660Q157 691 220 708Q284 726 360 726Q434 726 494 711Q555 696 598 670Q641 643 664 606Q688 569 688 525Q688 468 652 430Q615 391 555 383V362Q590 358 618 344Q647 330 667 308Q687 286 698 258Q709 231 709 201Q709 155 684 116Q660 77 616 49Q572 21 510 6Q447 -10 370 -10Q292 -10 226 8Q161 25 114 56Q66 88 40 132Q14 177 14 231L288 252Q291 226 310 210Q329 194 364 194Q391 194 412 204Q432 214 432 230Z"],"2":[693,[21,0,673,726],"M21 276Q21 315 37 342Q53 369 80 387Q106 405 140 416Q173 426 208 433Q244 440 278 444Q311 449 338 455Q364 461 380 470Q396 478 396 492Q396 505 384 514Q373 522 354 522Q329 522 314 506Q298 491 295 465L21 485Q31 539 60 584Q89 628 134 660Q178 691 236 708Q294 726 361 726Q428 726 485 709Q542 692 584 661Q626 630 650 587Q673 544 673 492Q673 439 650 404Q626 369 590 348Q554 326 510 315Q466 304 424 300Q382 296 348 296Q314 296 297 296V276H658L659 0H21Z"],"1":[416,[50,0,391,716],"M391 0H114V535L50 604L180 716H391Z"],"T":[672,[-1,0,672,716],"M672 440 474 479V0H197V479L-1 440V716H672Z"],"A":[652,[-7,0,658,716],"M346 317 336 446H315L305 317ZM157 716H494L658 0H372L362 113H289L279 0H-7Z"],"N":[672,[25,0,646,716],"M380 461H400L370 716H646V0H370V1L291 261H271L301 0H25V716H301V714L304 716Z"],"O":[663,[4,-10,659,726],"M280 358Q280 323 284 293Q287 263 294 241Q301 219 310 206Q319 194 330 194Q341 194 351 206Q361 219 368 242Q375 264 379 294Q383 325 383 362Q383 433 369 478Q355 522 332 522Q310 522 295 477Q280 432 280 358ZM4 360Q4 442 28 510Q51 577 94 625Q137 673 197 700Q257 726 330 726Q404 726 464 700Q525 673 568 625Q611 577 635 509Q659 441 659 358Q659 276 636 208Q612 140 569 92Q526 43 466 16Q406 -10 332 -10Q259 -10 198 16Q138 43 95 92Q52 141 28 209Q4 277 4 360Z"],"E":[592,[25,0,571,716],"M25 716H571V440L301 479V447L506 418V298L301 269V237L571 276V0H25Z"],"U":[621,[19,-10,602,716],"M286 -10Q226 -10 176 9Q127 28 92 63Q57 98 38 148Q19 197 19 257V716H295V205H326V716H602V257Q602 197 582 148Q561 98 523 63Q485 28 432 9Q379 -10 314 -10Z"],"M":[944,[25,0,918,716],"M281 339H260L301 0H25V716H424L460 270H480L516 716H918V0H642L683 352H662L577 0H363Z"],"B":[665,[25,0,659,716],"M301 205H338Q358 205 370 212Q383 219 383 230Q383 242 370 249Q358 256 338 256H301ZM301 460H328Q343 460 353 468Q363 475 363 486Q363 497 353 504Q343 512 328 512H301ZM25 716H341Q408 716 463 700Q518 683 557 652Q596 622 618 580Q639 537 639 486Q639 421 606 371Q659 315 659 231Q659 179 638 136Q617 94 578 64Q539 33 484 16Q430 0 364 0H25Z"],"I":[327,[25,0,301,716],"M25 0V716H301V0Z"],"L":[571,[25,0,571,716],"M25 716H301V237L571 276V0H25Z"],"J":[660,[-9,-10,645,716],"M317 194Q340 194 354 239Q369 284 369 358V716H645V348Q645 267 622 201Q598 135 556 88Q513 41 453 16Q393 -10 321 -10Q253 -10 196 13Q138 36 95 78Q52 120 25 179Q-2 238 -9 310L265 350Q265 280 280 237Q294 194 317 194Z"],"W":[1038,[-8,0,1046,716],"M-8 716H278L314 270H335L371 716H667L703 270H724L759 716H1046L882 0H544L519 112L493 0H156Z"],"D":[663,[25,0,659,716],"M313 205Q328 205 341 216Q354 228 364 249Q373 270 378 298Q383 327 383 361Q383 429 364 470Q344 512 313 512H301V205ZM25 716H321Q397 716 460 690Q522 664 566 617Q610 570 634 504Q659 438 659 358Q659 278 635 212Q611 146 566 99Q522 52 460 26Q398 0 323 0H25Z"],"G":[661,[4,-10,657,726],"M280 358Q280 323 284 293Q288 263 294 241Q301 219 310 206Q320 194 332 194Q357 194 371 246H318V350H657Q657 269 633 202Q609 136 566 89Q522 42 462 16Q403 -10 331 -10Q258 -10 198 16Q138 43 95 92Q52 141 28 209Q4 277 4 360Q4 442 28 510Q51 577 94 625Q137 673 197 700Q257 726 330 726Q397 726 454 704Q510 682 552 641Q595 600 622 542Q648 485 656 413L382 393Q378 452 365 487Q352 522 332 522Q310 522 295 477Q280 432 280 358Z"]}, SIGN = {"N":[427,[41,0,386,700],"M41 700H179L286 281H288V700H386V0H273L141 511H139V0H41Z"],"G":[391,[33,-10,361,710],"M33 166V534Q33 619 75 664Q117 710 197 710Q277 710 319 664Q361 619 361 534V474H257V541Q257 610 200 610Q143 610 143 541V158Q143 90 200 90Q257 90 257 158V295H202V395H361V166Q361 81 319 36Q277 -10 197 -10Q117 -10 75 36Q33 81 33 166Z"],"O":[400,[33,-10,367,710],"M33 166V534Q33 618 76 664Q119 710 200 710Q281 710 324 664Q367 618 367 534V166Q367 82 324 36Q281 -10 200 -10Q119 -10 76 36Q33 82 33 166ZM257 159V541Q257 610 200 610Q143 610 143 541V159Q143 90 200 90Q257 90 257 159Z"],"J":[265,[16,-4,227,700],"M16 0V100Q32 96 52 96Q85 96 101 112Q117 129 117 163V700H227V166Q227 80 188 38Q148 -4 67 -4Q37 -4 16 0Z"],"A":[401,[12,0,389,700],"M126 700H275L389 0H279L259 139V137H134L114 0H12ZM246 232 197 578H195L147 232Z"],"T":[364,[12,0,352,700],"M127 600H12V700H352V600H237V0H127Z"],"W":[557,[15,0,542,700],"M15 700H121L170 162H172L224 700H344L396 162H398L447 700H542L471 0H334L284 472H282L232 0H86Z"],"E":[363,[41,0,341,700],"M41 700H341V600H151V415H302V315H151V100H341V0H41Z"],"D":[406,[41,0,373,700],"M41 700H209Q291 700 332 656Q373 612 373 527V173Q373 88 332 44Q291 0 209 0H41ZM207 100Q234 100 248 116Q263 132 263 168V532Q263 568 248 584Q234 600 207 600H151V100Z"]};
    var gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) { say('fail'); return null; }
    /* ground, second stripe, highlight stripe, numeral */
    var PAL = [
      ['#0A0709', '#1D1519', '#FF3EA5', '#D6F20B'],
      ['#FF3EA5', '#E8238F', '#FFB01F', '#0A0709'],
      ['#0A0709', '#1D1519', '#D6F20B', '#FF6A12'],
      ['#D6F20B', '#BDD600', '#FF6A12', '#0A0709'],
      ['#0A0709', '#1D1519', '#FFB01F', '#FF3EA5'],
      ['#0A0709', '#1D1519', '#2E2228', '#FF3EA5']
    ].map(function (p) { return p.map(function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); }); });
    var WORDS = ['TANO', 'NNE', 'TATU', 'MBILI', 'MOJA'];

    var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
    var FS = `precision highp float;
uniform vec2 R,dirA,dirB;uniform float bgm,t,st,run,rad,rim,lampA,lampB,LR,go,led,shock,zoom,spin,px,NUM;
uniform vec4 sA,sB;            /* size, turn, depth, word rise */
uniform vec4 wbox;             /* word: y, half width, half height */
uniform float ring[5];
uniform vec3 A[4];uniform vec3 B[4];
uniform sampler2D T0,T1,W0,W1;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float inA(vec2 p){return step(abs(p.x),.5)*step(abs(p.y),.5);}
float num(vec2 p,float k){vec2 u=p+.5;float a=k<.5?texture2D(T0,u).a:texture2D(T1,u).a;return smoothstep(.3,.7,a)*inA(p);}
float word(vec2 p,float k,float rise){vec2 u=(p-vec2(0.,wbox.x))/(2.*wbox.yz);float box=inA(u);u.y+=rise;vec2 v=u+.5;float a=k<.5?texture2D(W0,v).a:texture2D(W1,v).a;return smoothstep(.3,.7,a)*inA(u)*box;}
float bar(float k,float a,float b,float e){return smoothstep(a-e,a+e,k)*(1.-smoothstep(b-e,b+e,k));}
/* the stripes off the matatu, always driving right, soft-edged so they glide */
vec3 paint(vec2 p,vec3 c0,vec3 c1,vec3 c2,float flip,float kk){
 if(bgm>.5&&bgm<1.5)return c0;
 if(bgm>1.5&&bgm<2.5){vec2 g=p*vec2(1.,1.)*26.+vec2(run*6.,0.);g=mat2(.866,-.5,.5,.866)*g;vec2 f=fract(g)-.5;float r=.18+.16*(.5+.5*sin(p.x*3.+p.y*2.+run*2.));return mix(c0,c1,1.-smoothstep(r-.04,r+.04,length(f)));}
 if(bgm>2.5){vec2 u=p*vec2(1.6,4.2)+vec2(run*.9*flip,0.);float row=floor(u.y);u.x+=row*.37;vec2 v=fract(u);vec2 tc=vec2(v.x,(v.y-.08)/.84);float a=kk>.5?texture2D(W1,tc).a:texture2D(W0,tc).a;return mix(c0,c1,smoothstep(.3,.7,a)*step(.08,v.y)*step(v.y,.92));}
 float y=p.y+.10*flip;
 float s=(p.x*.80+sqrt(y*y+.00004)*.78-run)/.92,e=px*1.25;
 float k=fract(s)*.92;
 vec3 c=c0;
 c=mix(c,c1,bar(k,.30,.52,e));c=mix(c,c2,bar(k,.52,.555,e));
 c=mix(c,c2,bar(k,.62,.75,e));c=mix(c,c1,bar(k,.75,.80,e));
 return c;}
vec3 plate(vec2 p,vec3 P0,vec3 P1,vec3 P2,vec3 P3,float k,vec4 S,vec2 dir,float flip){
 vec3 c=paint(p,P0,P1,P2,flip,k);
 vec2 q=p-vec2(0.,wbox.w);
 float cs=cos(S.y),sn=sin(S.y);q=mat2(cs,-sn,sn,cs)*q;
 if(abs(q.x)<S.x&&abs(q.y)<S.x){
  /* one flat colour, no edges, no shadow, no shine */
  c=mix(c,P3,num(q/S.x,k));
 }
 return mix(c,P3,word(p,k,S.w));}
vec3 lampScene(vec2 p0,vec3 P0,vec3 P1,vec3 P2,float size){
 vec2 p=p0/zoom;
 vec3 c=paint(p,P0,P1,P2,1.,1.);
 float L=length(p),R1=LR*size,e=px/zoom*1.2;
 vec3 on=mix(vec3(.96,.12,.16),vec3(.10,.86,.36),go);
 c+=on*(.40*exp(-max(L-R1,0.)*4.6)+.10*exp(-max(L-R1,0.)*1.6))*led;
 c+=on*.8*shock*smoothstep(.09,0.,abs(L-R1-(1.-shock)*1.1));
 float sc=.0165*size;vec2 g=p/sc;float row=floor(g.y/.866+.5),ox=mod(row,2.)*.5;
 vec2 ctr=vec2(floor(g.x-ox+.5)+ox,row*.866);float dd=length(g-ctr),ee=e/sc;
 float m=1.-smoothstep(R1-e,R1+e,L);
 vec2 u=ctr*sc/size;float wd=0.;{vec2 v=u/(2.*vec2(LR*.84,LR*.42));vec2 vv=v+.5;wd=texture2D(W1,vv).a*inA(v);}
 vec3 bulb=on*(1.18-.75*dd)+vec3(.35)*smoothstep(.22,.0,length(g-ctr-vec2(-.12,.14)));
 bulb=mix(bulb,vec3(1.),step(.4,wd));
 vec3 face=vec3(.028,.02,.024)+on*.10*led;
 face=mix(face,bulb,(1.-smoothstep(.40-ee,.40+ee,dd))*(.16+.84*led)*step(length(ctr*sc),R1-.018*size));
 face=mix(face,vec3(.03,.025,.03),smoothstep(R1-.014-e,R1-.014+e,L));
 return mix(c,face,m);}
/* round for the numbers, a starburst for the finish */
float burst(vec2 p,float r,float turn){float a=atan(p.y,p.x)/6.2831853+turn;float z=abs(fract(a*18.)-.5)*2.;return length(p)-r*(1.+.13*(z-.5));}
void main(){
 float m=min(R.x,R.y);vec2 p=(gl_FragCoord.xy-.5*R)/m;vec2 g=gl_FragCoord.xy/max(m/900.,.6);
 vec2 q=p+(vec2(n(g*.13),n(g*.13+40.))-.5)*.0016;
 float dr=length(p),e=px*1.2;vec3 c;
 bool all_=ring[4]>0.&&burst(p,ring[4],spin)<-.01;
 if(all_){gl_FragColor=vec4(0.);return;}
 if(dr<rad){
  c=lampB>0.?lampScene(q,B[0],B[1],B[2],lampB):plate(q,B[0],B[1],B[2],B[3],1.,sB,dirB,mod(NUM,2.)*2.-1.);
  /* light caught on the lip of the opening */
 }else{
  c=lampA>0.?lampScene(q,A[0],A[1],A[2],lampA):plate(q,A[0],A[1],A[2],A[3],0.,sA,dirA,1.-mod(NUM,2.)*2.);
 }
 if(rad>0.){
  float o=dr-rad;
 }
 float al=1.;
 if(ring[0]>0.){
  vec3 K0=vec3(.839,.949,.043),K1=vec3(1.,.69,.122),K2=vec3(1.,.541,.118),K3=vec3(1.,.243,.647);
  float d0=burst(p,ring[0],spin),d1=burst(p,ring[1],-spin),d2=burst(p,ring[2],spin),d3=burst(p,ring[3],-spin),d4=burst(p,ring[4],spin);
  float s0=.55;
  if(ring[0]>0.){c=mix(c,K0,1.-smoothstep(-e,e,d0));}
  if(ring[1]>0.){c=mix(c,K1,1.-smoothstep(-e,e,d1));}
  if(ring[2]>0.){c=mix(c,K2,1.-smoothstep(-e,e,d2));}
  if(ring[3]>0.){c=mix(c,K3,1.-smoothstep(-e,e,d3));}
  if(ring[4]>0.){c=mix(c,vec3(1.),bar(d4,0.,.012,e));al=smoothstep(-e,e,d4);}
 }
 /* paper and ink, kept fine so it reads as print and not as flicker */
 gl_FragColor=vec4(clamp(c,0.,1.)*al,al);}`.replace(/LAYERS/g, 'int(' + LAYERS + ')').replace(/i<int\((\d+)\)/g, 'i<$1');

    function sh(k, s) { var o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
    var P = gl.createProgram();
    gl.attachShader(P, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(P, 'a'), 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['R', 'dirA', 'dirB', 'bgm', 't', 'st', 'run', 'rad', 'rim', 'lampA', 'lampB', 'LR', 'go', 'led', 'shock', 'zoom', 'spin', 'px', 'NUM', 'sA', 'sB', 'wbox', 'ring', 'A', 'B', 'T0', 'T1', 'W0', 'W1'].forEach(function (k) { U[k] = gl.getUniformLocation(P, k); });
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    function sheet(w, h) {
      var c = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(w, h) : document.createElement('canvas'); c.width = w; c.height = h;
      var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); });
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      return { c: c, g: c.getContext('2d'), t: t, w: w, h: h, key: '' };
    }
    function send(s) { gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, s.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s.c); }
    var nums = [sheet(1024, 1024), sheet(1024, 1024)], words = {}, W = 1, H = 1, c2;
    function size(w, h) { W = cv.width = w; H = cv.height = h; gl.viewport(0, 0, w, h); }
    var paths = {}; for (var k in GLYPHS) paths[k] = new Path2D(GLYPHS[k][2]);
    /* fat > 0 swells the letter until its gaps nearly shut, fat < 0 opens them up. The outside edge stays the same size. */
    function glyph(ch, cx, cy, h, fat) {
      var g = GLYPHS[ch], b = g[1], gw = b[2] - b[0], gh = b[3] - b[1], sy = h / (gh + 2 * fat), sx = h / gh * gw / (gw + 2 * fat);
      c2.save(); c2.translate(cx, cy); c2.scale(sx, -sy); c2.translate(-(b[0] + b[2]) / 2, -(b[1] + b[3]) / 2);
      c2.fill(paths[ch]);
      if (fat) { c2.lineJoin = 'miter'; c2.miterLimit = 6; c2.lineWidth = Math.abs(fat) * 2; if (fat < 0) c2.globalCompositeOperation = 'destination-out'; c2.stroke(paths[ch]); }
      c2.restore();
    }
    function drawNumber(i, fat) {
      var s = nums[i % 2], key = i + '|' + fat.toFixed(1); if (s.key === key) return s; s.key = key;
      c2 = s.g; c2.clearRect(0, 0, 1024, 1024); glyph('54321'[i], 512, 512, 820, fat); send(s); return s;
    }
    function drawWord(str, F, tr, hh) {
      if (words[str]) return words[str];
      var s = words[str] = sheet(1024, hh), g = s.g, w = -tr, i; for (i = 0; i < str.length; i++) w += F[str[i]][0] + tr;
      var k = Math.min(960 / w, hh * .9 / 716); g.translate(512 - w * k / 2, hh / 2 + 358 * k); g.scale(k, -k);
      for (i = 0; i < str.length; i++) { g.fill(new Path2D(F[str[i]][2])); g.translate(F[str[i]][0] + tr, 0); }
      send(s); return s;
    }
    WORDS.forEach(function (w) { drawWord(w, GLYPHS, 70, 256); }); drawWord('NGOJA', SIGN, 40, 512); drawWord('TWENDE', SIGN, 40, 512);
    function bind(u, s) { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, s.t); }
    function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
    function io(x) { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
    function out(x) { return 1 - Math.pow(1 - cl(x), 3); }
    function back(x) { x = cl(x) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x; }
    function flat(p) { return new Float32Array([].concat(p[0], p[1], p[2], p[3])); }
    var N = 5 * BEAT, go = Infinity, quick = false, mx = 0, my = 0, tx = 0, ty = 0;
    function soft(x) { x = cl(x); return x * x * x * (x * (x * 6 - 15) + 10); }
    /* a spring that lands once and settles, no hard stops */
    function spring(x) { return x <= 0 ? 0 : 1 - Math.exp(-6.2 * x) * Math.cos(8.2 * x); }
    /* number i, x beats after it opens */
    function pose(i, x) {
      var port = H > W, big = port ? .93 : .74, sp = spring(x * 1.25);
      drawNumber(i, 60 - 74 * soft((x - .10) / .62));
      return [big * (1.62 - .62 * sp + .045 * x), (i % 2 ? -1 : 1) * (.20 * (1 - sp)), .15 + .85 * spring((x - .10) * 1.2), 1 - spring((x - .30) * 1.5)];
    }
    function dir(i, t) { var a = (i % 2 ? .5 : 2.4) + Math.sin(t * 1.7) * .75; return [Math.cos(a) * -.105 + mx * .10, .085 + Math.sin(t * 1.3) * .03 + my * .08]; }

    /* returns true when finished */
    function frame(T) {
      var t = Math.min(T, N - .02);   /* the numbers stop on MOJA; only the stripes keep driving */
      var m = Math.min(W, H), far = Math.hypot(W, H) / m / 2 + .06;
      mx += (tx - mx) * .08; my += (ty - my) * .08;
      var i = Math.min(5, Math.floor(t / BEAT)), x = t / BEAT - i, a = i - 1;
      /* the next number opens inside the last one */
      var dot = .05 * spring(x * 3.2), grow = soft((x - .10) / .66), rad = i === 5 && x > 1 ? 9 : dot + far * 1.25 * grow * grow * (1.6 - .6 * grow), rim = .030 * soft(x * 5) * (1 + 1.6 * grow);
      var g = t - go, green = g >= 0 ? 1 : 0, l = t - N, led = 1, lamp = 0, shock = 0, zoom = 1;
      var w0 = words[a >= 0 ? WORDS[Math.min(a, 4)] : 'TANO'], w1 = i < 5 ? words[WORDS[i]] : words[green ? 'TWENDE' : 'NGOJA'];
      if (a >= 0) gl.uniform4fv(U.sA, pose(a, x + 1)); else gl.uniform4fv(U.sA, [.0001, 0, 0, 1]);
      if (i < 5) gl.uniform4fv(U.sB, pose(i, x)); else {
        lamp = .35 + .65 * spring(l * 1.5); led = soft((l - .12) / .2) * (.93 + .07 * Math.sin(t * 9));
        if (green) { led = g < .07 ? .25 + g * 10 : 1; lamp *= 1 + .10 * Math.exp(-7 * g) * Math.sin(20 * g); shock = Math.max(0, 1 - g / .75); zoom = Math.exp(3.1 * Math.pow(cl((g - .38) / .95), 2.2)); }
      }
      var o = -1, ring = [0, 0, 0, 0, 0];
      for (var j = 0; j < 5; j++) { var y = cl((o - j * .085) / .82); ring[j] = y > 0 ? .0005 + far * 1.22 * (y * y * (1.9 - .9 * y)) : 0; }
      if (o > .34 && !frame.told) { frame.told = 1; say('open'); }
      gl.useProgram(P);
      gl.uniform1f(U.bgm, BGM); gl.uniform2f(U.R, W, H); gl.uniform1f(U.t, t); gl.uniform1f(U.st, Math.floor(t * 20) % 97); gl.uniform1f(U.px, 1 / m);
      /* the bus picks up speed the whole way down */
      gl.uniform1f(U.run, .26 * T + .055 * T * T);
      gl.uniform1f(U.rad, rad); gl.uniform1f(U.rim, rad > 8 ? 0 : rim); gl.uniform1f(U.NUM, i);
      gl.uniform1f(U.lampA, 0); gl.uniform1f(U.lampB, i === 5 ? lamp : 0); gl.uniform1f(U.LR, H > W ? .40 : .37);
      gl.uniform1f(U.go, green); gl.uniform1f(U.led, led); gl.uniform1f(U.shock, shock); gl.uniform1f(U.zoom, zoom); gl.uniform1f(U.spin, .10 * t);
      gl.uniform2fv(U.dirA, dir(Math.max(a, 0), t)); gl.uniform2fv(U.dirB, dir(i, t));
      gl.uniform4f(U.wbox, H > W ? -.58 : -.425, H > W ? .24 : .20, H > W ? .06 : .05, H > W ? .03 : .06);
      gl.uniform1fv(U.ring, new Float32Array(ring));
      gl.uniform3fv(U.A, flat(a >= 0 ? PAL[a] : PAL[5])); gl.uniform3fv(U.B, flat(PAL[i]));
      bind(0, nums[(Math.max(a, 0)) % 2]); bind(1, nums[i % 2]); bind(2, w0); bind(3, w1);
      gl.uniform1i(U.T0, 0); gl.uniform1i(U.T1, 1); gl.uniform1i(U.W0, 2); gl.uniform1i(U.W1, 3);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return false;
    }
    var t = 0, prev = 0, ready = false, slow = 0, cuts = 0, told = false;
    var raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame.bind(self) : function (fn) { return setTimeout(function () { fn(performance.now()); }, 16); };
    function loop(now) {
      if (prev) {
        var dt = (now - prev) / 1000; t += Math.min(.05, dt);
        /* an older phone or laptop gets a slightly softer picture in place of a jerky one */
        slow = dt > .024 ? slow + 1 : Math.max(0, slow - .5);
        if (slow > 6 && cuts < 4) { cuts++; slow = 0; size(Math.round(W * .76), Math.round(H * .76)); }
      }
      prev = now;
      if (!told && ready && t > N + .15) { told = true; say('iris'); }
      frame(t);
      raf(loop);
    }
    return {
      size: size, frame: frame, start: function () { raf(loop); },
      ready: function () { ready = true; }, look: function (x, y) { tx = x; ty = y; },
      skip: function () { if (!told) { told = true; say('iris'); } },
      setGo: function (g) { go = g; }
    };
  }

  /* ---------- the page side ---------- */
  var seen; try { seen = sessionStorage.getItem('smk-countdown'); } catch (e) {}
  function play() {
    if (d.getElementById('countdown')) return;
    var box = d.createElement('div'); box.id = 'countdown';
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#0A0709;cursor:pointer;touch-action:none;overflow:hidden';
    var cv = d.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
    var b = d.createElement('button'); b.type = 'button'; b.textContent = 'Skip';
    b.addEventListener('click', function (e) { e.stopPropagation(); iris(); });
    b.style.cssText = "position:absolute;right:max(22px,env(safe-area-inset-right));top:max(22px,env(safe-area-inset-top));height:46px;padding:0 24px;border:0;border-radius:999px;background:#0A0709;color:#fff;font:700 16px 'Inter Tight',system-ui,sans-serif;cursor:pointer";
    box.append(cv, b); (d.body || root).appendChild(box);
    var y = root.style.overflow; root.style.overflow = 'hidden';
    var api, dead = false;
    function px() { var r = Math.min(window.devicePixelRatio || 1, 2), w = innerWidth, h = innerHeight, k = Math.min(r, 1920 / Math.max(w, h)); return [Math.round(w * k), Math.round(h * k)]; }
    function end() { if (dead) return; dead = true; box.remove(); root.style.overflow = y; removeEventListener('resize', fit); removeEventListener('keydown', key); if (api && api.kill) api.kill(); }
    var opened = false;
    /* open the screen in a circle on her name tag, with a lime ring riding the edge, into the hero video */
    function iris() {
      if (opened || dead) return; opened = true;
      b.remove(); box.style.pointerEvents = 'none'; box.style.background = 'none'; root.style.overflow = y;
      var v = d.querySelector('.nv'), vid = v && v.querySelector('video'), phone = v && v.closest('.ph-hero');
      if (vid) { try { vid.currentTime = 0; var q = vid.play(); if (q && q.catch) q.catch(function () {}); } catch (e) {} }
      var r = v ? v.getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
      var X = r.left + r.width * .5, Y = Math.min(innerHeight * .8, r.top + r.height * (phone ? .49 : .64));
      var at = window.__pileAt && window.__pileAt(); if (at) { X = at[0]; Y = Math.min(innerHeight * .8, at[1]); }   /* the live charm pile: open on her name tag, and let the charms drop */
      window.dispatchEvent(new Event('countdown-open'));
      var far = Math.hypot(Math.max(X, innerWidth - X), Math.max(Y, innerHeight - Y)) + 40;
      var ring = d.createElement('div'); ring.setAttribute('aria-hidden', 'true');
      ring.style.cssText = 'position:fixed;left:0;top:0;border-radius:50%;border:8px solid #D6F20B;box-sizing:border-box;pointer-events:none;z-index:2147483001';
      (d.body || root).appendChild(ring);
      var t0 = performance.now(), D = 1150;
      (function step(now) {
        var k = Math.min(1, (now - t0) / D), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, R = 2 + e * far;
        var m = 'radial-gradient(circle at ' + X + 'px ' + Y + 'px, transparent ' + R.toFixed(1) + 'px, #000 ' + (R + 1).toFixed(1) + 'px)';
        box.style.webkitMaskImage = m; box.style.maskImage = m;
        var bw = 8 + 10 * Math.sin(Math.PI * Math.min(1, k * 1.2));
        ring.style.width = ring.style.height = (2 * R + bw) + 'px'; ring.style.borderWidth = bw.toFixed(1) + 'px';
        ring.style.transform = 'translate(' + (X - R - bw / 2).toFixed(1) + 'px,' + (Y - R - bw / 2).toFixed(1) + 'px)';
        if (k < 1) requestAnimationFrame(step); else { ring.remove(); end(); }
      })(t0);
    }
    function pop() {
      box.style.background = 'none'; box.style.pointerEvents = 'none'; b.remove(); root.style.overflow = y;
      /* the signpost eases in, and her name lands */
      var cvs = [].slice.call(d.querySelectorAll('#top canvas, #top img')).sort(function (a, b) { return b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight; })[0];
      if (cvs && cvs.animate) cvs.animate([{ scale: '1.32', rotate: '-5deg' }, { scale: '1', rotate: '0deg' }], { duration: 1500, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      var h1 = d.querySelector('#top h1'), lines = !h1 ? [] : h1.children.length > 1 ? [].slice.call(h1.children) : [h1];
      lines.forEach(function (el, i) { if (el.animate) el.animate([{ scale: '.4', rotate: '-7deg', opacity: 0 }, { opacity: 1, offset: .3 }, { scale: '1', rotate: '0deg', opacity: 1 }], { duration: 900, delay: 120 + i * 95, easing: 'cubic-bezier(.22,1.45,.36,1)', fill: 'backwards' }); });
    }
    function say(m) { if (m === 'iris') iris(); else if (m === 'open') pop(); else end(); }
    function fit() { var s = px(); api.size(s[0], s[1]); }
    function key(e) { if (e.key === 'Escape') iris(); }

    var src = 'var api;onmessage=function(e){var m=e.data;if(m.cv){try{api=(' + engine + ')(m.cv,m.beat,function(x){postMessage(x)},0,m.bg);if(api){api.size(m.w,m.h);api.start()}}catch(x){postMessage("fail")}}else if(api){m.at?api.look(m.at[0],m.at[1]):m.w?api.size(m.w,m.h):api[m.do]()}}';
    var s = px(), wk;
    try {
      if (!cv.transferControlToOffscreen || play.main) throw 0;
      var probe = new OffscreenCanvas(1, 1).getContext('webgl'); if (!probe) throw 0;
      wk = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
      wk.onmessage = function (e) { say(e.data); }; wk.onerror = end;
      var off = cv.transferControlToOffscreen(); wk.postMessage({ cv: off, beat: beat, bg: bg, w: s[0], h: s[1] }, [off]);
      api = { size: function (w, h) { wk.postMessage({ w: w, h: h }); }, ready: function () { wk.postMessage({ do: 'ready' }); }, skip: function () { wk.postMessage({ do: 'skip' }); }, look: function (x, y) { wk.postMessage({ at: [x, y] }); }, kill: function () { wk.terminate(); } };
    } catch (e) {
      if (wk) { end(); return; }
      try { api = engine(cv, beat, say, 0, bg); } catch (x) { api = null; }
      if (!api) { end(); return; }
      api.size(s[0], s[1]); play.api = api; if (!play.hold) api.start();
    }
    addEventListener('resize', fit); addEventListener('keydown', key); box.addEventListener('pointermove', function (e) { api.look(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); });
    box.addEventListener('click', function () { iris(); });

    /* green light: once the page and the signpost are up, or after 6 seconds whatever happens */
    var t0 = Date.now(), iv = setInterval(function () {
      var hv = d.querySelector('.nv video'), up = window.__pileReady || (d.readyState === 'complete' && hv && hv.readyState >= 2);   /* the hero video has its first frames */
      if (dead) clearInterval(iv); else if (up || Date.now() - t0 > beat * 5000 + 6000) { clearInterval(iv); api.ready(); }
    }, 120);
    setTimeout(end, beat * 5000 + 14000);
    try { sessionStorage.setItem('smk-countdown', '1'); } catch (e) {}
  }
  window.playCountdown = play;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.__cdHold) { play.main = play.hold = true; }
  var again = /[?&]countdown/.test(location.search);
  if (!calm && (again || (!location.hash && (every === 'load' || !seen)))) play();
})();
