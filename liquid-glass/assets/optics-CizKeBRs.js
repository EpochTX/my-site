const Zt=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function St(t,e){const a=[];let r=0,n=0;for(let s=0;s<t.length;s++){const d=t[s];d==="("?r++:d===")"?r--:d===e&&r===0&&(a.push(t.slice(n,s)),n=s+1)}return a.push(t.slice(n)),a.map(s=>s.trim()).filter(Boolean)}const ta=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function _t(t,e){if(!t)return e/2;const a=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return a?e*Number(a[1])/100+(a[2]==="-"?-1:1)*Number(a[3]):/^-?[\d.]/.test(t)?ta(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function Na(t,e,a){let[r,n,s,d]=St(t," ");return d?[r==="right"?e-_t(n,e):_t(n,e),s==="bottom"?a-_t(d,a):_t(d,a)]:((r==="top"||r==="bottom"||n==="left"||n==="right")&&([r,n]=[n,r]),[_t(r,e),_t(n,a)])}const ao=new WeakMap;function It(t,e=""){const a=ao.get(t);if(a&&a.key===e)return a.ok;let r=!1;try{const n=document.createElement("canvas");n.width=n.height=1;const s=n.getContext("2d",{willReadFrequently:!0});s&&(s.drawImage(t,0,0,1,1),s.getImageData(0,0,1,1),r=!0)}catch{}return ao.set(t,{key:e,ok:r}),r}const Fa=new WeakMap;function Ia(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let a=Fa.get(t);if(!a){const r=a=new Set;Fa.set(t,r),t.addEventListener("load",()=>{Fa.delete(t),r.forEach(n=>n())},{once:!0})}return a.add(e),!1}const Xo=t=>{try{const e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},ma=new Map;function Mo(t){let e=ma.get(t);return e||(ma.size>200&&ma.clear(),e=new Image,Xo(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,ma.set(t,e)),e}function oo(t,e,a,r,n,s,d){const c=d.objectFit;let l=n.w,u=n.h;if(c!=="fill"){const R=Math.min(n.w/a,n.h/r),P=c==="cover"?Math.max(n.w/a,n.h/r):c==="none"?1:c==="scale-down"?Math.min(1,R):R;l=a*P,u=r*P}const[w,f]=Na(d.objectPosition,n.w-l,n.h-u),b=s>0||l>n.w+.5||u>n.h+.5;b&&(t.save(),t.beginPath(),t.roundRect(n.x,n.y,n.w,n.h,s),t.clip()),t.drawImage(e,n.x+w,n.y+f,l,u),b&&t.restore()}const no=new WeakMap;let ro=!1;function Go(t,e,a,r,n,s){if(ro)return;const d=`${a}|${s}|${Math.round(r.w)}x${Math.round(r.h)}`;let c=no.get(e);if(!c||c.key!==d){const l=e.cloneNode(!0),u=[e,...e.querySelectorAll("*")],w=[l,...l.querySelectorAll("*")];u.forEach((b,R)=>{const P=getComputedStyle(b),D=w[R];D.removeAttribute("class"),D.style.fill=P.fill,D.style.stroke=P.stroke,D.style.animation="none"}),l.setAttribute("xmlns","http://www.w3.org/2000/svg"),l.setAttribute("width",String(r.w)),l.setAttribute("height",String(r.h)),l.style.color=a;const f=new Image;f.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(l))}`,c={key:d,image:f},no.set(e,c)}Ia(c.image,n)&&(It(c.image)?t.drawImage(c.image,r.x,r.y,r.w,r.h):ro=!0)}function io(t,e){const a=[];for(const r of t){const n=St(r," "),s=[];for(;n.length&&/^-?[\d.]+(%|px)$/.test(n[n.length-1]);)s.unshift(n.pop());if(!n.length)continue;const d=n.join(" ").replace(/currentcolor/gi,e);s.length||a.push({color:d,at:null,px:!1});for(const c of s)a.push({color:d,at:parseFloat(c),px:c.endsWith("px")})}return a.length>1?a:null}function Ho(t,e){const a=/^url\((['"]?)(.*)\1\)$/.exec(t);if(a)return{kind:"url",src:a[2]};const r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!r)return null;const n=!!r[1],s=St(r[3],","),d=s[0]??"",c=d.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),l=c===""&&d!=="";if(r[2]==="linear"){let P=Math.PI,D="",I=l;if(/^to\s/.test(c)){const S=/top/.test(c)?"t":/bottom/.test(c)?"b":"",y=/left/.test(c)?"l":/right/.test(c)?"r":"";S&&y?D=S+y:P={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[S||y]??Math.PI,I=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(c)){const S=parseFloat(c);P=c.endsWith("turn")?S*Math.PI*2:c.endsWith("grad")?S*Math.PI/200:c.endsWith("rad")?S:S*Math.PI/180,I=!0}const L=io(I?s.slice(1):s,e);return L&&{kind:"linear",repeating:n,stops:L,angle:P,corner:D}}const u=l||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(c),[w="",f="center"]=u?c.split(/\s*\bat\s+/):[],b=w.match(/-?[\d.]+(px|%)/g)??[],R=io(u?s.slice(1):s,e);return R&&{kind:"radial",repeating:n,stops:R,circle:/circle/.test(w)||b.length===1,extent:/(closest|farthest)-(side|corner)/.exec(w)?.[0]??"farthest-corner",size:b,at:f}}const pa=new Map;function qo(t){const e=t.backgroundImage,a=/currentcolor/i.test(e)?`${e}|${t.color}`:e;let r=pa.get(a);return r||(pa.size>300&&pa.clear(),r=St(e,",").map(n=>Ho(n,t.color)),pa.set(a,r)),r}function so(t){const e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;const a=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return a?`${a[1]} / 0)`:t}function lo(t,e,a,r=1){const n=t.map(w=>w.at===null?null:w.px?w.at/Math.max(e,1e-6):w.at/100);n[0]===null&&(n[0]=0),n[n.length-1]===null&&(n[n.length-1]=1);for(let w=1;w<n.length;w++){if(n[w]===null){let f=w;for(;n[f]===null;)f++;const b=n[w-1],R=Math.max(n[f],b);for(let P=w;P<f;P++)n[P]=b+(R-b)*(P-w+1)/(f-w+1)}n[w]=Math.max(n[w],n[w-1])}let s=[];t.forEach((w,f)=>{const b=n[f],R=t[f-1],P=t[f+1],D=!Zt(w.color),I=D&&!!R&&Zt(R.color),L=D&&!!P&&Zt(P.color);I&&s.push([b,so(R.color)]),L&&s.push([b,so(P.color)]),!I&&!L&&s.push([b,w.color])});let d=s[0][0],c=s[s.length-1][0];const l=c-d;if(a&&l>1e-4){const w=Math.floor(-d/l),f=Math.ceil((r-d)/l)-w;if(f>200)return null;const b=s;s=[];for(let R=w;R<w+f;R++)for(const[P,D]of b)s.push([P+R*l,D]);d+=w*l,c=d+f*l}const u=Math.max(c-d,.02/Math.max(e,1e-6));return{from:d,to:d+u,stops:s.map(([w,f])=>[Math.min(1,Math.max(0,(w-d)/u)),f])}}function $o(t,e,a,r){if(e.kind==="linear"){let P=e.angle;if(e.corner){const N=Math.atan2(r,a);P={tr:N,br:Math.PI-N,bl:Math.PI+N,tl:-N}[e.corner]??N}const D=Math.sin(P),I=Math.cos(P),L=Math.abs(a*D)+Math.abs(r*I),S=lo(e.stops,L,e.repeating);if(!S)return;const y=N=>a/2+D*L*(N-.5),T=N=>r/2-I*L*(N-.5),M=t.createLinearGradient(y(S.from),T(S.from),y(S.to),T(S.to));for(const[N,W]of S.stops)M.addColorStop(N,W);t.fillStyle=M,t.fillRect(0,0,a,r);return}const[n,s]=Na(e.at,a,r),d=[Math.abs(n),Math.abs(a-n)],c=[Math.abs(s),Math.abs(r-s)],l=e.extent.startsWith("closest")?Math.min:Math.max;let u=l(...d),w=l(...c);if(e.size.length?(u=ta(e.size[0],a),w=e.size[1]?ta(e.size[1],r):u):e.circle?u=w=e.extent.endsWith("corner")?Math.hypot(u,w):l(u,w):e.extent.endsWith("corner")&&(u*=Math.SQRT2,w*=Math.SQRT2),u<.01||w<.01)return;const f=lo(e.stops,u,e.repeating,Math.hypot(Math.max(...d)/u,Math.max(...c)/w));if(!f)return;const b=Math.max(0,u*f.from),R=t.createRadialGradient(0,0,b,0,0,Math.max(u*f.to,b+.001));for(const[P,D]of f.stops)R.addColorStop(P,D);t.save(),t.translate(n,s),t.scale(1,w/u),t.fillStyle=R,t.fillRect(-n,-s*u/w,a,r*u/w),t.restore()}function Yo(t,e,a,r,n){const s=qo(e),d=St(e.backgroundSize,","),c=St(e.backgroundPosition,","),l=St(e.backgroundRepeat,",");for(let u=s.length-1;u>=0;u--){const w=s[u];if(!w)continue;let f=null,b=a.w,R=a.h;if(w.kind==="url"){if(f=Mo(w.src),!Ia(f,n)||!It(f))continue;b=f.naturalWidth,R=f.naturalHeight}const P=d[u%d.length]??"auto";if(P==="cover"||P==="contain"){const J=(P==="cover"?Math.max:Math.min)(a.w/b,a.h/R);b*=J,R*=J}else{const[J="auto",Z="auto"]=St(P," "),Y=b/R;J!=="auto"&&(b=ta(J,a.w)),Z!=="auto"&&(R=ta(Z,a.h)),f&&J!=="auto"&&Z==="auto"&&(R=b/Y),f&&J==="auto"&&Z!=="auto"&&(b=R*Y)}if(!(b>=.5&&R>=.5))continue;const[D,I]=Na(c[u%c.length]??"0% 0%",a.w-b,a.h-R),L=l[u%l.length]??"repeat",[S,y=S]=L.split(" "),T=L!=="repeat-y"&&S!=="no-repeat",M=L!=="repeat-x"&&y!=="no-repeat",N=a.x+D,W=a.y+I,O=T?Math.floor((r.x-N)/b):0,j=T?Math.floor((r.x+r.w-N-.01)/b):0,ne=M?Math.floor((r.y-W)/R):0,se=M?Math.floor((r.y+r.h-W-.01)/R):0;if(!((j-O+1)*(se-ne+1)>400))try{for(let J=ne;J<=se;J++)for(let Z=O;Z<=j;Z++)t.save(),t.translate(N+Z*b,W+J*R),f?t.drawImage(f,0,0,b,R):$o(t,w,b,R),t.restore()}catch{t.restore()}}}function Vo(t,e,a,r,n,s,d,c){const l=e.textContent??"";let u=l.replace(/\s+/g," ").trim();if(!u)return;c.selectNodeContents(e);const w=[...c.getClientRects()].filter(y=>y.width>.5);if(!w.some(d))return;const f=a.textTransform;f==="uppercase"?u=u.toLocaleUpperCase(s):f==="lowercase"?u=u.toLocaleLowerCase(s):f==="capitalize"&&(u=u.replace(/(^|\s)(\S)/g,(y,T,M)=>T+M.toUpperCase()));const b=a.direction==="rtl";t.font=`${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=a.letterSpacing==="normal"?"0px":a.letterSpacing),t.direction=b?"rtl":"ltr",t.textAlign="left",t.fillStyle=a.color,t.textBaseline="alphabetic";const R=t.measureText("Hgİş"),P=R.fontBoundingBoxAscent,D=R.fontBoundingBoxDescent,I=t.measureText(" ").width,L=u.split(" ");let S=0;w.forEach((y,T)=>{let M="";if(T===w.length-1)M=L.slice(S).join(" ");else for(;S<L.length;){const O=M?`${M} ${L[S]}`:L[S];if(M&&t.measureText(O).width>y.width+1)break;M=O,S++}if(!M||!d(y))return;const N=T===0&&!b&&/^\s/.test(l)&&y.width-t.measureText(M).width>I*.5?I:0,W=y.top-n+(y.height-(P+D))/2+P;t.fillText(M,y.left-r+N,W)})}let gt;function Ko(t,e,a,r){const n=t.getTransform(),s=n.a,d=n.d,c=Math.max(0,Math.floor(e.x*s+n.e)),l=Math.max(0,Math.floor(e.y*d+n.f)),u=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s+n.e))-c,w=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*d+n.f))-l;if(u<1||w<1)return;const f=Math.ceil(r*s*3);gt??=document.createElement("canvas"),gt.width=u+2*f,gt.height=w+2*f;const b=gt.getContext("2d");b&&(b.imageSmoothingEnabled=!1,b.drawImage(t.canvas,c,l,u,w,f,f,u,w),b.drawImage(gt,f,f,1,w,0,f,f,w),b.drawImage(gt,f+u-1,f,1,w,f+u,f,f,w),b.drawImage(gt,0,f,u+2*f,1,0,0,u+2*f,f),b.drawImage(gt,0,f+w-1,u+2*f,1,0,f+w,u+2*f,f),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,a),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(c,l,u,w),t.filter=`blur(${r*s}px)`,t.drawImage(gt,c-f,l-f),t.restore())}function jo(t,e){const a=t.position!=="static",r=(a||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return r?[r<0?0:3,r]:[a||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function Jo(t,e){if(!t||t==="none")return null;const a=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(a){const D=new Path2D;return D.addPath(new Path2D(a[1]),new DOMMatrix().translate(e.x,e.y)),D}const r=/^inset\((.*)\)$/s.exec(t);if(!r)return null;const[n,s=""]=r[1].split(/\s+round\s+/),d=(D,I)=>D.endsWith("%")?parseFloat(D)/100*I:parseFloat(D)||0,c=n.trim().split(/\s+/),l=d(c[0],e.h),u=d(c[1]??c[0],e.w),w=d(c[2]??c[0],e.h),f=d(c[3]??c[1]??c[0],e.w),b=Math.max(0,e.w-f-u),R=Math.max(0,e.h-l-w),P=new Path2D;return P.roundRect(e.x+f,e.y+l,b,R,Math.min(s?d(s.trim().split(/\s+/)[0],Math.min(b,R)):0,b/2,R/2)),P}const co=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1;let Pa;function Zo(t){if(Pa?.of===t)return Pa.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return Pa={of:t,is:e},e}function Oa(t,e,a){const{origin:r,region:n,pinnedIn:s,skip:d,onStale:c,cacheKey:l=document.documentElement.className,found:u}=a,w=r.left,f=r.top,b=[],R=S=>!n||S.right>n.left&&S.left<n.right&&S.bottom>n.top&&S.top<n.bottom,P=Zo(document.documentElement.lang),D=document.createRange(),I=(S,y,T=!1,M=getComputedStyle(S),N)=>{if(d?.(S)||M.display==="none"||M.visibility==="hidden")return;const W=y*Number(M.opacity);if(W<.01)return;if(!T&&S!==e&&(M.position==="fixed"||M.position==="sticky")){b.push({element:S,opacity:y}),u?.pinned.push(S);return}const O=()=>{const J=/flex|grid/.test(M.display),Z=[];for(const Y of S.childNodes){if(!(Y instanceof Element)){Z.push({node:Y,childStyle:null,layer:1,z:0});continue}const te=getComputedStyle(Y);let G;if(te.position!=="fixed"&&te.position!=="sticky"&&te.display!=="contents"&&(G=Y.getBoundingClientRect(),co(G)||!R(G)))continue;const[fe,ye]=jo(te,J);Z.push({node:Y,childStyle:te,layer:fe,z:ye,rect:G})}Z.sort((Y,te)=>Y.layer-te.layer||Y.z-te.z);for(const{node:Y,childStyle:te,rect:G}of Z)te?I(Y,W,!1,te,G):Y.nodeType===Node.TEXT_NODE&&(t.globalAlpha=W,Vo(t,Y,M,w,f,P,R,D))};if(M.display==="contents"){O();return}const j=N??S.getBoundingClientRect();if(co(j)||!R(j))return;if(u){if(T)u.touched=!0;else if(!u.loose){const J=S.style;u.loose=M.animationName!=="none"||M.backgroundImage!=="none"&&M.backgroundAttachment.includes("fixed")||!!J&&!!(J.transform||J.translate||J.rotate||J.scale)}}const ne={x:j.left-w,y:j.top-f,w:j.width,h:j.height},se=Jo(M.clipPath,ne);se&&(t.save(),t.clip(se));try{L(S,M,j,ne,W,O)}finally{se&&t.restore()}},L=(S,y,T,M,N,W)=>{const O=Math.min(parseFloat(y.borderTopLeftRadius)||0,T.width/2,T.height/2),j=/blur\(([\d.]+)px\)/.exec(y.backdropFilter);j&&Ko(t,M,O,Number(j[1])),t.globalAlpha=N;const ne=y.backgroundClip!=="text";if(ne&&Zt(y.backgroundColor)&&(t.beginPath(),t.roundRect(M.x,M.y,M.w,M.h,O),t.fillStyle=y.backgroundColor,t.fill()),ne&&y.backgroundImage!=="none"){const Z={...M};n&&(Z.x=Math.max(M.x,n.left-w),Z.y=Math.max(M.y,n.top-f),Z.w=Math.min(M.x+M.w,n.right-w)-Z.x,Z.h=Math.min(M.y+M.h,n.bottom-f)-Z.y);const Y=y.backgroundAttachment.includes("fixed")?{x:-w,y:-f,w:innerWidth,h:innerHeight}:M;t.save(),t.beginPath(),t.roundRect(M.x,M.y,M.w,M.h,O),t.clip(),Yo(t,y,Y,Z,c),t.restore()}const se=parseFloat(y.borderTopWidth)||0;if(se>0&&y.borderTopStyle!=="none"&&Zt(y.borderTopColor)&&(t.beginPath(),t.roundRect(M.x+se/2,M.y+se/2,M.w-se,M.h-se,Math.max(0,O-se/2)),t.lineWidth=se,t.strokeStyle=y.borderTopColor,t.setLineDash(y.borderTopStyle==="dashed"?[4,3]:[]),t.stroke(),t.setLineDash([])),S instanceof SVGSVGElement){Go(t,S,y.color,M,c,l);return}if(S instanceof HTMLCanvasElement){S.width&&S.height&&It(S)&&t.drawImage(S,M.x,M.y,M.w,M.h);return}if(S instanceof HTMLImageElement){const Z=S.currentSrc||S.src;if(!Z)return;const Y=S.complete&&S.naturalWidth&&It(S,Z)?S:Mo(Z);Ia(Y,c)&&It(Y,Z)&&oo(t,Y,Y.naturalWidth,Y.naturalHeight,M,O,y);return}if(S instanceof HTMLVideoElement){S.readyState>=2&&S.videoWidth&&It(S,S.currentSrc)&&oo(t,S,S.videoWidth,S.videoHeight,M,O,y);return}const J=S!==e&&y.overflow!=="visible"&&S!==document.body&&S!==document.documentElement;J&&(t.save(),t.beginPath(),t.roundRect(M.x,M.y,M.w,M.h,O),t.clip()),W(),J&&t.restore()};I(e,1);for(let S=0;S<b.length;S++){if(s){const y=b[S].element.getBoundingClientRect();if(!(y.right>s.left&&y.left<s.right&&y.bottom>s.top&&y.top<s.bottom))continue}I(b[S].element,b[S].opacity,!0)}t.globalAlpha=1}function Zn(t,e,a,r,n){Oa(t,e,{...n,origin:a,region:{left:a.left-r,top:a.top-r,right:a.left+a.width+r,bottom:a.top+a.height+r}})}function Kt(t,e,{omega:a,zeta:r},n){const s=t.x-e;if(r>.9995){const l=t.v+a*s,u=Math.exp(-a*n);t.x=e+(s+l*n)*u,t.v=(t.v-a*l*n)*u}else{const l=a*Math.sqrt(1-r*r),u=(t.v+r*a*s)/l,w=Math.exp(-r*a*n),f=Math.cos(l*n),b=Math.sin(l*n),R=(s*f+u*b)*w;t.x=e+R,t.v=w*l*(u*f-s*b)-r*a*R}const d=Math.max(1,Math.abs(e)),c=Math.abs(t.x-e)<5e-4*d&&Math.abs(t.v)<.005*d;return c&&(t.x=e,t.v=0),!c}const Qt={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ce={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Ua={...Qt,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Qo={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},uo={...Qt,stack:3.5,hold:.5},Qn={...Ua,stack:uo.stack,hold:uo.hold},ht={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},er={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Ae={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Tt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function en(t){return Math.min(Math.max(Tt.reach*t,Tt.reachMin),Math.max(Tt.reachMin,Tt.reachMax))}const tr={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Ba=new WeakSet,ar={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}};let tn="default";const ho=new Set;function or(t){return ho.add(t),()=>{ho.delete(t)}}const nr=t=>t??tn,rr=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function fo(t,e,a=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*a/e+1)):0}const ir={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},sr={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,frostFrom:0,frostTo:.05},lr={open:.94,openBounce:.18,close:.56,closeBounce:.1,lead:1.6,follow:1.4,round:.34,roundFrom:.35,roundUntil:.8,labelFrom:.02,labelTo:.3,labelBlur:3,contentFrom:.4,contentTo:.9,closeFade:.12,contentBlur:6,frostFrom:0,frostTo:.3},ea=(t,e,a)=>t+(e-t)*a,_=(t,e=0,a=1)=>Math.max(e,Math.min(a,t)),ga=(t,e,a)=>{const r=_((a-t)/(e-t));return r*r*(3-2*r)},cr=(t,e,a)=>[ea(t[0],e[0],a),ea(t[1],e[1],a),ea(t[2],e[2],a)],ur=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,an=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function So(t){for(let e=t;e;e=e.parentElement){const a=getComputedStyle(e).backgroundColor;if(an(a))return a}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}const on=120,mo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],nn=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,rn=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function sn(){const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;const a=(o,i)=>{const g=e.createShader(o);return g?(e.shaderSource(g,i),e.compileShader(g),g):null},r=a(e.VERTEX_SHADER,nn),n=a(e.FRAGMENT_SHADER,rn),s=e.createProgram();if(!r||!n||!s)return null;if(e.attachShader(s,r),e.attachShader(s,n),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){for(const o of[r,n])e.getShaderParameter(o,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(o));return null}e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const d=e.getAttribLocation(s,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);const c=()=>{const o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},l=o=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},u=o=>{const i=e.createTexture();return e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),l(o),o&&e.generateMipmap(e.TEXTURE_2D),i},w=c(),f=(o,i,g,p)=>{const h=i.width,m=i.height;if(!o.tex||o.w!==h||o.h!==m?(o.tex&&e.deleteTexture(o.tex),o.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,o.tex),l(g),e.texStorage2D(e.TEXTURE_2D,g?Math.floor(Math.log2(Math.max(h,m)))+1:1,e.RGBA8,h,m),o.w=h,o.h=m,p=null):e.bindTexture(e.TEXTURE_2D,o.tex),p&&w.ctx){const v=Math.min(h,Math.max(w.canvas.width,p.w)),E=Math.min(m,Math.max(w.canvas.height,p.h));(w.canvas.width!==v||w.canvas.height!==E)&&(w.canvas.width=v,w.canvas.height=E),p={x:Math.min(p.x,h-v),y:Math.min(p.y,m-E),w:v,h:E};const k=w.ctx;k.globalCompositeOperation="copy",k.imageSmoothingEnabled=!1,k.drawImage(i,p.x,p.y,p.w,p.h,0,0,p.w,p.h),e.texSubImage2D(e.TEXTURE_2D,0,p.x,m-p.y-p.h,e.RGBA,e.UNSIGNED_BYTE,w.canvas)}else p=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,i);return g&&e.generateMipmap(e.TEXTURE_2D),p??null},b=c(),R=c();if(!b.ctx||!R.ctx)return null;const P=12,D=new Map;let I=0;const L=(o,i)=>{const g=c();return g.canvas.width=o,g.canvas.height=i,g},S=(o,i,g,p)=>{const h=`${o}x${i}|${g}x${p}`;let m=D.get(h);if(!m){if(D.size>=P){let v="",E=1/0;for(const[A,F]of D)F.used<E&&([v,E]=[A,F.used]);const k=D.get(v);for(const A of k?[k.back,k.front]:[])A&&(A.canvas.width=A.canvas.height=0);D.delete(v)}D.set(h,m={back:L(o,i),front:null,used:0})}return g&&!m.front&&(m.front=L(g,p)),m.used=++I,m},y={most:2},T=(o,i)=>{const g=o.refraction;if(!g||o.blob?.material||_(g.blurMix??1)<1)return 0;const p=Math.max(0,g.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*i;return p>0?_(Math.floor(Math.log2(p*.8)-.5),0,y.most):0},M=new Map,N=c();if(!N.ctx)return null;const W=[],O=new Map,j=.5,ne=400,se=2e3;let J=!1,Z=!1;const Y={back:u(!0),front:u(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Y.front),e.activeTexture(e.TEXTURE0);const te=120;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(s,"uBack"),0),e.uniform1i(e.getUniformLocation(s,"uFront"),1),e.uniform1i(e.getUniformLocation(s,"uAround"),2);const G={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(s,"uFrostPic"),3);const fe=e.getUniformLocation(s,"uFrostPass");let ye=0;const H={tex:null,fbo:null,w:0,h:0,broken:!1},Ie=(o,i)=>{if(H.broken)return!1;if(H.tex&&H.w>=o&&H.h>=i)return!0;const g=Math.max(H.w,o),p=Math.max(H.h,i);return H.tex&&e.deleteTexture(H.tex),H.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,H.tex),l(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,g,p),H.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,H.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,H.tex,0),H.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),H.w=g,H.h=p,!H.broken},xe=new Map,Oe=o=>(xe.has(o)||xe.set(o,e.getUniformLocation(s,o)),xe.get(o)??null),z=[],ae=[],Me=[],x=(o,i,g,p,h)=>{ae.push(o),Me.push(g===void 0?1:p===void 0?2:h===void 0?3:4),z.push(i,g??0,p??0,h??0)},le=new Map,Ee=()=>{for(let o=0;o<ae.length;o++){const i=o*4,g=z[i],p=z[i+1],h=z[i+2],m=z[i+3];let v=le.get(ae[o]);if(v&&v[0]===g&&v[1]===p&&v[2]===h&&v[3]===m)continue;v?[v[0],v[1],v[2],v[3]]=[g,p,h,m]:le.set(ae[o],v=[g,p,h,m]);const E=Oe(ae[o]);Me[o]===1?e.uniform1f(E,g):Me[o]===2?e.uniform2f(E,g,p):Me[o]===3?e.uniform3f(E,g,p,h):e.uniform4f(E,g,p,h,m)}},me=new WeakMap,ze=new Set,pe=window.matchMedia("(prefers-reduced-motion: reduce)");let We=!1;const je=document.createElement("canvas");je.width=je.height=1;const Qe=je.getContext("2d",{willReadFrequently:!0}),wt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,lt=new Map,Rt=o=>{if(!Qe)return[1,1,1,1];const i=wt.test(o)&&!/currentcolor/i.test(o),g=i?lt.get(o):void 0;if(g)return[g[0],g[1],g[2],g[3]];const p=document.createElement("span");p.style.color=o,document.body.appendChild(p);const h=getComputedStyle(p).color;p.remove(),Qe.clearRect(0,0,1,1),Qe.fillStyle=h,Qe.fillRect(0,0,1,1);const[m,v,E,k]=Qe.getImageData(0,0,1,1).data;return i&&(lt.size>400&&lt.clear(),lt.set(o,[m/255,v/255,E/255,k/255])),[m/255,v/255,E/255,k/255]},re={x:0,y:0,active:!1,moved:!1,mix:0},de={x:0,y:0,over:null,id:-1},Ue=new Map;let Pe=!1;const De=o=>o.canvas.parentElement,dt=o=>!!o.blob&&Math.abs(de.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(de.y-(o.sy+o.blob.y))<=o.blob.hy,Je=(o,i)=>{if((Math.abs(de.x-i.sx)>i.hx||Math.abs(de.y-i.sy)>i.hy)&&!dt(i))return!1;if(i.free)return!0;const g=De(o);return!!g&&de.over instanceof Node&&g.contains(de.over)&&!g.matches(':disabled, [data-disabled], [aria-disabled="true"]')},ct=o=>{const i=De(o);for(const[g,p]of Ue){const h=De(g);if(g!==o&&!p.free&&g.visible&&i&&h&&h!==i&&i.contains(h)&&Je(g,p))return!1}return!0},ot=(o,i,g)=>{const p=Ue.get(o);if(!p)return!1;const h=p.press||p.key,m=h?ht.press:0;if(g){const v=p.glow.x!==m;return p.glow.x=m,p.glow.v=0,v}return Kt(p.glow,m,h?{omega:2*Math.PI/Math.max(ht.rise,.01),zeta:_(1-ht.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(ht.fade,.01),zeta:1},i)},et=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Be=new Map,tt=(o,i=!1)=>{if(i)return{...tt(o),...Qo};if(o<=0)return Qt;if(o>=1)return Ua;const g={...Qt};for(const p of Object.keys(g))g[p]=ea(Qt[p],Ua[p],o);return g},Ne=(o,i,g,p,h,m=!1,v=!1)=>{const E=De(o);if(!E)return null;let k=Be.get(o);k||Be.set(o,k={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});const A=E.getBoundingClientRect();k.glow.x<.08&&(k.spread.x=k.spread.v=0),k.x=i===void 0?0:_(i-(A.left+A.width/2),-A.width/2,A.width/2),k.y=g===void 0?0:_(g-(A.top+A.height/2),-A.height/2,A.height/2),k.choice=!!p,k.halo=m,k.brief=v,k.height=(p??h??E).offsetHeight,k.small=p?0:1-ga(2,2.4,(h??E).offsetWidth/Math.max(k.height,1));const F=tt(k.small,k.brief);return k.level=Math.min(Math.max(k.glow.x,0)+(p?F.select:1),F.stack),k.hold=F.hold,ke(),k},xt=(o,i,g)=>{const p=Be.get(o);if(!p)return!1;if(g){const A=p.glow.x!==0;return p.glow.x=p.glow.v=p.spread.x=p.spread.v=p.hold=0,A}const h=p.by!==-1||p.key||p.hold>0,m=p.hold>0;p.hold=Math.max(0,p.hold-i);const v=tt(p.small,p.brief),E=Kt(p.glow,h?p.level:0,{omega:h?v.riseSpeed:v.fadeSpeed,zeta:1},i),k=Kt(p.spread,h||p.glow.x>.004?1:0,{omega:v.spreadSpeed,zeta:1},i);return m||E||k&&p.glow.x>.004},ut=o=>{const i=Be.get(o);if(!i||i.glow.x<=.004)return;const g=tt(i.small,i.brief),p=Math.max(.5,o.grow??1),h=_(i.spread.x),m=i.choice?g.selectReach+g.selectSpread*h:g.reach+g.spread*h;return{x:i.x/p,y:i.y/p,r:i.height*m,amount:Math.max(0,i.glow.x)*g.amount,blob:1,halo:i.halo?{around:"body",amount:g.halo}:void 0}},Xe=new Map,Et=o=>{let i=Xe.get(o);return i||Xe.set(o,i={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),i},vt=(o,i)=>{const g=o.getBoundingClientRect();return{x:g.left+g.width/2-i.x.x,y:g.top+g.height/2-i.y.x}},bt=(o,i)=>{i.by=null,o.held=!1},Lt=(o,i,g)=>{const p=Xe.get(o);if(!p&&o.grow===void 0)return!1;const h=De(o);if(!h)return!1;const m=p??Et(o);m.by&&o.pull!==!0&&bt(o,m);let v=1,E=1,k=!1;if(g)m.x.x=m.x.v=m.y.x=m.y.v=m.driftX=m.driftY=0;else if(m.by||m.x.x!==0||m.y.x!==0||m.x.v!==0||m.y.v!==0||m.driftX!==0||m.driftY!==0){const _e=Math.max(h.offsetWidth,1),Le=Math.max(h.offsetHeight,1),Ge=Math.max(_e,Le),Ce=Ge<=Ae.smallUntil;let nt=0,yt=0;const ie=m.by;if(ie){const Fe=vt(h,m),Dt=Ce?ie.nowX-ie.x-(Fe.x-ie.cx):ie.nowX-_(ie.nowX,Fe.x-_e/2,Fe.x+_e/2),Re=Ce?ie.nowY-ie.y-(Fe.y-ie.cy):ie.nowY-_(ie.nowY,Fe.y-Le/2,Fe.y+Le/2),at=Ce?Ae.smallReach+Ae.smallReachPerPx*Ge:Math.min(Ae.reachMax,Ae.reach+Ae.reachPerPx*Ge);nt=fo(Dt,at,Ae.resistance),yt=fo(Re,at,Ae.resistance),i>0&&(m.driftX+=((Fe.x-ie.lastX)/i-m.driftX)*Math.min(1,i*Ae.driftIn),m.driftY+=((Fe.y-ie.lastY)/i-m.driftY)*Math.min(1,i*Ae.driftIn)),ie.lastX=Fe.x,ie.lastY=Fe.y}else m.driftX=Math.abs(m.driftX)<1?0:m.driftX*Math.exp(-i*Ae.driftOut),m.driftY=Math.abs(m.driftY)<1?0:m.driftY*Math.exp(-i*Ae.driftOut);const rt=ie?{omega:2*Math.PI/(Ae.follow+Ae.followPerPx*ie.size),zeta:1}:{omega:2*Math.PI/Ae.release,zeta:1-Ae.releaseBounce},ua=Kt(m.x,nt,rt,i),Ct=Kt(m.y,yt,rt,i),ha=Ce?Ae.smallStretchMax:Ae.stretchMax,qt=(Fe,Dt,Re)=>Math.min(ha,Ae.stretch*Math.abs(Fe.x)/Dt+Ae.stretchPerSpeed*Math.abs(Fe.v)+Ae.stretchPerDrift*Math.abs(Re)),$t=qt(m.x,_e,m.driftX),Yt=qt(m.y,Le,m.driftY);v=(1+$t)/Math.sqrt(1+Yt),E=(1+Yt)/Math.sqrt(1+$t),k=!!ie||ua||Ct||m.driftX!==0||m.driftY!==0}const A=Math.abs(m.x.x)>.01||Math.abs(m.y.x)>.01,F=`${m.x.x.toFixed(3)}px`,X=`${m.y.x.toFixed(3)}px`,U=A?m.own?`calc(${m.own[0]} + ${F}) calc(${m.own[1]??"0px"} + ${X})`:`${F} ${X}`:"",q=o.grow??1,ue=Math.abs(v-1)<1e-4&&Math.abs(E-1)<1e-4,Te=ue?q===1?"":q.toFixed(4):`${(q*v).toFixed(5)} ${(q*E).toFixed(5)}`;(U!==m.moved||Te!==m.scaled)&&(k=!0),U!==m.moved&&(h.style.translate=m.moved=U),Te!==m.scaled&&(h.style.scale=m.scaled=Te);const ve=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return ve.x=A?m.x.x:0,ve.y=A?m.y.x:0,ve.sx=ue?1:v,ve.sy=ue?1:E,k},C=o=>{const i=re.x-o.screenX,g=re.y-o.screenY,p=Math.hypot(i,g),h=o.cursorLight?re.mix:0;return{aim:h>0&&p>.5?Math.round(Math.atan2(g,i)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:h}},V=(o,i)=>{const g=i.pointerLight!==!1?_(o.glow.x):0;if(g<=0)return null;const p=.2126*i.surface[0]+.7152*i.surface[1]+.0722*i.surface[2],h=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(i.hx,i.hy),m=_(ht.size*2*h,ht.sizeMin,Math.max(ht.sizeMin,ht.sizeMax));return[o.x,o.y,m,g*_(ea(ht.strengthDark,ht.strength,ga(.25,.6,p)))]},K=4,oe=Array.from({length:K},(o,i)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(g=>`${g}[${i}]`)),ge=Array.from({length:K},(o,i)=>`uNearPair[${i}]`),he=oe[0].length*4+2,Q=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*_((1-o.refraction.frost)/.4):0,$=o=>{const i=o.reflection?_(o.reflection.height*ce.reach,ce.reachMin,Math.max(ce.reachMin,ce.reachMax)):0;return{deep:Math.max(.01,ce.depth)*Math.max(1,Math.min(o.hx,o.hy,i||1/0)),reach:Q(o)>0&&o.reflection?i:0,soft:Math.max(0,ce.soft)*i}},ee=new Map;let Se=new Set,Ve=!1;const kt=(o,i)=>{const g=De(o);if(!g||!i||i.width<2||i.height<2)return null;const p=i.scale&&i.scale>0?i.scale:1,h=Math.max(0,Math.min(i.radius,i.hx-.5,i.hy-.5)),m=i.refraction?(i.band??0)*i.unit:0;return{v:o,m:i,host:g,g:p,sx:i.screenX,sy:i.screenY,x:i.screenX+i.bodyX*p,y:i.screenY,hx:Math.max(i.hx,.5*i.unit)*p,hy:Math.max(i.hy,.5*i.unit)*p,r:h*p,fr:Math.min(Math.max(h,m),Math.max(0,Math.min(i.hx,i.hy)-.5))*p,rest:on*i.unit*p,du:i.unit*p}},At=(o,i,g,p,h)=>{const m=1/o.du,v=i.m,E=v.refraction,k=v.border?Math.max(0,v.borderWidth??1):0,A=v.border??v.color;h.push((i.x-o.sx)*m,(i.y-o.sy)*m,i.hx*m,i.hy*m),h.push(i.r*m,i.fr*m,Math.max(g*m,.001),Math.max(v.bevel,2)*i.du*m),h.push(v.color[0],v.color[1],v.color[2],E?_(E.frost):0),h.push(A[0],A[1],A[2],k>0?_(v.borderAlpha??1):0),h.push((E?.refract??0)*i.du*m,E?1:0,k*i.g*m,C(v).aim),h.push(v.shadow*v.strength,v.shadowSoftness*i.du*m,v.shadowOffset*i.du*m,i.du*m);const F=$(v),X=Q(o.m);h.push(F.deep*i.g*m,F.reach*i.g*m,F.soft*i.g*m,X>0?Q(v)/X:0);const U=v.glow??ut(i.v);U?h.push((i.sx+U.x*i.g-o.sx)*m,(i.sy+U.y*i.g-o.sy)*m,U.r*i.g*m,Math.max(0,U.amount)):h.push(0,0,1,0);const q=Ue.get(i.v),ue=q?V(q,v):null;ue?h.push((i.sx+ue[0]*i.g-o.sx)*m,(i.sy+ue[1]*i.g-o.sy)*m,ue[2]*i.g*m,ue[3]):h.push(0,0,1,0),h.push(o.host.compareDocumentPosition(i.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,p)},aa=o=>{const i=[],g=new Set;for(const v of ze){if(v.button!==!0||!v.visible)continue;g.add(v);let E=o.get(v);E===void 0&&o.set(v,E=v.lens(!1));const k=kt(v,E);k&&i.push(k)}Se=g;const p=new Set,h=new Set,m=new Set;for(const v of i){const E=[];for(const U of i){if(U===v||v.host.contains(U.host)||U.host.contains(v.host))continue;const q=en(Math.min(v.rest,U.rest));if(q<=0)continue;const ue=Math.max(Math.abs(U.x-v.x)-v.hx-U.hx,Math.abs(U.y-v.y)-v.hy-U.hy),Te=q*(1-ga(.5,1,ue/q));Te>.05&&E.push({b:U,gap:ue,k:Te,join:(1-ga(q/4,q/2,ue))*_(Tt.light)})}E.sort((U,q)=>U.gap-q.gap);const k=[],A=[];for(const{b:U,k:q,join:ue}of E.slice(0,K))At(v,U,q,ue,k),A.push(U.host);const F=ee.get(v.v);((F?.length??0)!==k.length||k.some((U,q)=>U!==F[q]))&&p.add(v.v),k.length?(ee.set(v.v,k),m.add(v.v)):ee.delete(v.v);const X=v.v.near??[];(X.length!==A.length||A.some(U=>!X.includes(U)))&&(v.v.near=A.length?A:void 0,h.add(v.v))}for(const v of[...ee.keys()])m.has(v)||(ee.delete(v),p.add(v));return{changed:p,regrouped:h}},Xt={grain:32,most:.85},oa=(o,i,g,p,h,m)=>{const v=i.refraction;if(!v?.part||m||(v.blur??0)>0||(v.radial??0)>0||v.bezel&&v.bezel.depth>0||v.magnify<=-1||i.blob||i.droplet&&i.droplet.r>0||i.droplets?.length||o.button===!0&&Tt.on&&ee.get(o)?.length)return null;const E=i.unit,k=v.magnify>=0?1:1/(1+v.magnify),A=Math.max(i.hx,E/2)+2,F=Math.max(i.hy,E/2)+2,X=Math.abs(v.refract)*(1+.35*Math.abs(v.dispersion))*E,U=Math.max(v.blurCenter,v.blurEdge)+Math.log2(Math.max(E*g/2.27,.001)),q=2**(Math.ceil(Math.max(U,0))+2)+4,ue=(Ge,Ce,nt)=>{const yt=Math.max(0,Math.floor(_(Ge*g,0,nt)-q)),ie=Math.min(nt,Math.ceil(_(Ce*g,0,nt)+q)),rt=Math.min(nt,Math.ceil((ie-yt)/Xt.grain)*Xt.grain);return[Math.max(0,Math.min(yt,nt-rt)),rt]},[Te,ve]=ue(i.cx+Math.min(0,k*(i.bodyX-A))-X,i.cx+Math.max(0,k*(i.bodyX+A))+X,p),[_e,Le]=ue(i.cy-k*F-X,i.cy+k*F+X,h);return ve*Le<Xt.most*p*h?{x:Te,y:_e,w:ve,h:Le}:null},na=(o,i)=>!o||!!i&&o.x<=i.x&&o.y<=i.y&&o.x+o.w>=i.x+i.w&&o.y+o.h>=i.y+i.h,Gt={pad:3,most:.85},No=(o,i,g,p,h,m)=>{if(h||m||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;const v=o.unit,E=Math.max(o.hx/v,.5),k=Math.max(o.hy/v,.5);let A=E,F=k,X=k;if(o.shadow*o.strength>0){const Ge=o.shadowSoftness,Ce=o.shadowOffset;if(!(Ge>0)||!Number.isFinite(Ce))return null;A=E+1.5*Ge,F=k+Math.max(0,Ge-Ce,1.5*Ge-1.6*Ce),X=k+Math.max(0,Ge+Ce,1.5*Ge+1.6*Ce)}const U=v*i,q=(o.cx+o.bodyX)/v,ue=o.cy/v,Te=Math.max(0,Math.floor((q-A)*U)-Gt.pad),ve=Math.min(g,Math.ceil((q+A)*U)+Gt.pad),_e=Math.max(0,Math.floor((ue-F)*U)-Gt.pad),Le=Math.min(p,Math.ceil((ue+X)*U)+Gt.pad);return ve>Te&&Le>_e&&(ve-Te)*(Le-_e)<Gt.most*g*p?{x:Te,y:_e,w:ve-Te,h:Le-_e}:null},Ra=(o,i,g,p)=>{const h=p!==void 0?p:o.lens(i);let m=me.get(o);if(m||me.set(o,m={sent:[],box:""}),!h||h.width<2||h.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),m.sent.length=0;return}const v=`${h.left}|${h.top}|${h.width}|${h.height}`;if(v!==m.box){m.box=v;const B=o.canvas.style;B.left=`${h.left}px`,B.top=`${h.top}px`,B.width=`${h.width}px`,B.height=`${h.height}px`}const E=Math.min(window.devicePixelRatio||1,2),k=Math.max(2,Math.round(h.width*E)),A=Math.max(2,Math.round(h.height*E));(o.canvas.width!==k||o.canvas.height!==A)&&(o.canvas.width=k,o.canvas.height=A,m.sent.length=0);const F=h.unit,X=h.refraction;let U=!0,q,ue;const Te=!!X&&X.paint.length>1,ve=T(h,E),_e=X?.part?oa(o,h,E,k,A,ve):null;if(X){q=M.get(o),q||M.set(o,q={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});const B=performance.now(),He=q.w===k&&q.h===A&&q.skip===ve,qe=na(q.held,_e);if(U=!g&&He&&qe&&B-q.at<te,!U){const Ze=ve?Math.max(2,Math.ceil(k/2**ve)):k,pt=ve?Math.max(2,Math.ceil(A/2**ve)):A,$e=S(Ze,pt,Te?k:0,Te?A:0);$e.back.ctx.setTransform(1,0,0,1,0,0),$e.back.ctx.clearRect(0,0,Ze,pt),ve?$e.back.ctx.setTransform(Ze/h.width,0,0,pt/h.height,0,0):$e.back.ctx.setTransform(E,0,0,E,0,0),Te&&$e.front&&($e.front.ctx.setTransform(1,0,0,1,0,0),$e.front.ctx.clearRect(0,0,k,A),$e.front.ctx.setTransform(E,0,0,E,0,0)),U=X.paint($e.back.ctx,($e.front??R).ctx)===!1&&He&&qe,U||(ue=$e,q.w=k,q.h=A,q.skip=ve,q.at=B)}}z.length=ae.length=Me.length=0;const Le=X?_((1-X.frost)/.4):0,Ge=h.strength*Math.max(0,h.tune?.mirror??1)*Le,Ce=Ge>.001?h.reflection:void 0;if(i&&h.reflection&&!Ce){const B=O.get(o);B&&(B.due=!0)}let nt;if(Ce){let B=O.get(o);B||O.set(o,B={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});const He=B,qe=_(Ce.height*ce.reach,ce.reachMin,Math.max(ce.reachMin,ce.reachMax)),Ze=Math.max(2,Math.ceil((h.width+2*qe)*j)),pt=Math.max(2,Math.ceil((h.height+2*qe)*j)),$e=performance.now();if((i||Ce.live&&g||B.w!==Ze||B.h!==pt||B.reach!==qe)&&(B.due=!0),B.due&&B.w&&J&&!Ce.live&&$e-B.at<se)B.busy=!0;else if(B.due&&B.w&&$e-B.at<ne)B.timer||(B.timer=window.setTimeout(()=>{He.timer=0,O.get(o)===He&&(o.repaint=!0,ke())},ne-($e-B.at)));else if(B.due){B.due=!1,(N.canvas.width!==Ze||N.canvas.height!==pt)&&(N.canvas.width=Ze,N.canvas.height=pt);const fa=N.ctx;fa.setTransform(1,0,0,1,0,0),fa.clearRect(0,0,Ze,pt),fa.setTransform(j,0,0,j,qe*j,qe*j),Ce.paint(fa,qe),nt=B,B.w=Ze,B.h=pt,B.at=$e,B.left=h.left,B.top=h.top,B.reach=qe,W.push(B),U=!1}x("uAroundBox",(B.left-h.left-B.reach)/F,(B.top-h.top-B.reach)/F,B.w/j/F,B.h/j/F),x("uAroundScale",j*F),x("uReach",qe/F)}else x("uAroundBox",0,0,1,1),x("uAroundScale",1),x("uReach",0);x("uTextured",X?1:0),x("uRefract",X?.refract??0),x("uMag",X?.magnify??0),x("uDisp",X?.dispersion??0),x("uBlurCenter",X?.blurCenter??0),x("uBlurEdge",X?.blurEdge??0),x("uBlurShift",Math.log2(Math.max(F*E/2.27,.001))),x("uFrost",X?.frost??0),x("uBackSkip",ve),x("uFrostBlur",Math.max(0,X?.blur??0)/F),x("uFrostMix",_(X?.blurMix??1));const yt=Math.max(0,X?.radial??0);x("uRadial",yt*window.innerWidth/F,yt*window.innerHeight/F);const ie=X?.bezel&&X.bezel.depth>0?X.bezel:void 0;x("uBezel",ie?ie.depth/F:0,ie?ie.bend/F:0,ie?_(ie.zoom??1,.25,8):1,ie?Math.max(0,ie.split??0):0),x("uBezelShine",ie?_(ie.shine??0):0),x("uCssPx",1/F),x("uSize",k,A),x("uUnit",F*E),x("uDevicePx",1/(F*E)),x("uCenter",h.cx/F,h.cy/F),x("uHalf",Math.max(h.hx/F,.5),Math.max(h.hy/F,.5));const rt=Math.max(0,Math.min(h.radius,h.hx-.5,h.hy-.5)/F);x("uRadius",rt);const ua=X?ie?ie.depth/F:h.band??0:0;x("uBand",ua);const Ct=B=>Math.min(Math.max(B,ua),Math.max(0,(Math.min(h.hx,h.hy)-.5)/F));x("uFieldRadius",Ct(rt));const[ha,qt,$t,Yt]=h.corners?h.corners.map(B=>Math.max(0,Math.min(B,h.hx-.5,h.hy-.5)/F)):[rt,rt,rt,rt];x("uCorners",ha,qt,$t,Yt),x("uFieldCorners",Ct(ha),Ct(qt),Ct($t),Ct(Yt)),x("uBodyX",h.bodyX/F),x("uDrop",(h.droplet?.x??0)/F,(h.droplet?.r??0)/F,(h.droplet?.k??0)/F);const Fe=h.droplets,Dt=Fe?Math.min(mo.length,Fe.length):0;x("uDropCount",Dt);for(let B=0;B<Dt;B++)x(mo[B],Fe[B].x/F,Fe[B].y/F,Fe[B].r/F,Fe[B].k/F);const Re=h.blob;x("uBlob",(Re?.x??0)/F,(Re?.y??0)/F,(Re?.hx??0)/F,(Re?.hy??0)/F),x("uBlobShape",(Re?.r??0)/F,(Re?.k??0)/F),x("uBlobNeck",(Re?.neck?.x??0)/F,(Re?.neck?.w??0)/F),x("uBlobFade",Re?.fade?.amount??0,Re?.fade?.reach??.5);const at=Re?.material;x("uBlobMat",_(at?.frost??0),Math.max(0,at?.blur??0)/F,Math.max(.05,at?.bendCurve??1.6),.35*Math.max(.05,at?.bendDepth??1)),x("uBlobLine",Math.max(0,at?.borderWidth??0)/F,_(at?.borderAlpha??0),at?1:0,_(at?.borderShade??1));const ka=at?.color??h.color;x("uBlobLook",ka[0],ka[1],ka[2],Math.max(0,at?.saturation??h.tune?.saturation??1)),x("uBevel",Math.max(h.bevel,2));const it=h.tune??{};x("uRim",.55*h.strength*(it.rim??1)),x("uCaustic",.08*h.strength*(it.caustic??1)),x("uInner",.1*h.strength*(it.inner??1)),x("uTopRefl",.3*h.strength*(it.reflection??1)),x("uTopBase",.02*h.strength*(it.reflection??1)),x("uRimWidth",Math.max(.05,it.rimWidth??1)),x("uFresnel",.02*(it.fresnel??1));const Ja=h.reflection?_(h.reflection.height*ce.reach,ce.reachMin,Math.max(ce.reachMin,ce.reachMax)):0,Oo=Math.max(.01,ce.depth)*Math.max(1,Math.min(h.hx,h.hy,Ja||1/0))/F;x("uMirror",_(ce.line)*Ge,ce.band*Ge,Oo,_(ce.dim)),x("uSoft",Math.max(0,ce.soft)*Ja/F);const Aa=Math.max(ce.near+ce.mid+ce.far,.001);x("uSeen",ce.near/Aa,ce.mid/Aa,ce.far/Aa,Math.max(0,ce.gain)),x("uBounce",Math.max(0,ce.bounce),_(ce.tint)*Le),x("uFall",Math.max(.05,ce.fall)),x("uUnder",Math.max(0,ce.under),Math.max(ce.under+.001,ce.underFull)),x("uBendCurve",Math.max(.05,it.bendCurve??1.6)),x("uEdgeBand",.35*Math.max(.05,it.bendDepth??1)),x("uSaturation",Math.max(0,it.saturation??1)),x("uFrostEdge",Math.max(.05,it.frostEdge??1)),x("uShadow",h.shadow*h.strength),x("uShadowSoft",h.shadowSoftness),x("uShadowOffset",h.shadowOffset),x("uShadowFlush",h.shadowFlush?1:0),x("uSurface",...h.surface),x("uColor",...h.color),x("uEdgeClear",h.edgeClear),x("uBorder",...h.border??h.color);const Ca=h.outline&&h.outline.alpha>0?Math.max(0,h.outline.width):0;x("uBorderWidth",h.border?(Math.max(0,h.borderWidth??1)+Ca)/F:0),x("uOutline",...h.outline?.color??h.color,Ca?_(h.outline.alpha):0),x("uOutlineWidth",Ca/F),x("uBorderAlpha",_(h.borderAlpha??1));const{aim:Za,mix:Wo}=C(h);x("uLightDir",Math.cos(Za),Math.sin(Za)),x("uLightMix",Wo);const ft=h.glow??ut(o);x("uGlow",(ft?.x??0)/F,(ft?.y??0)/F,(ft?.r??0)/F,Math.max(0,ft?.amount??0)),x("uGlowHalo",ft?.halo?ft.halo.around==="blob"&&Re?2:1:0,_(ft?.halo?.amount??0)),x("uGlowBlob",_(ft?.blob??1));let be=Ue.get(o);const Ft=h.lightOf&&h.lightOf!==o?Ue.get(h.lightOf):void 0;if(Ft)be={...Ft,x:Ft.x+Ft.sx-Ft.bodyX-h.screenX,y:Ft.y+Ft.sy-h.screenY};else if(h.pointerLight!==!1){if(!be){const He=De(o);be={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!He&&getComputedStyle(He).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Ue.set(o,be)}be.sx=h.screenX+h.bodyX,be.sy=h.screenY,be.hx=h.hx,be.hy=h.hy,be.bodyX=h.bodyX,be.blob=Re?{x:Re.x,y:Re.y,hx:Re.hx,hy:Re.hy}:null;const B=be.press||de.id!==-1&&Je(o,be)&&ct(o);B!==be.press&&(Pe=!0,B&&(be.x=de.x-h.screenX,be.y=de.y-h.screenY,be.onBlob=dt(be)&&(Math.abs(de.x-be.sx)>be.hx||Math.abs(de.y-be.sy)>be.hy))),be.press=B}const Vt=be?V(be,h):null;Vt?x("uLight",Vt[0]/F,Vt[1]/F,Vt[2]/F,Vt[3]):x("uLight",0,0,1,0);const Mt=o.button===!0&&Tt.on?ee.get(o):void 0,da=Mt?Math.min(K,Mt.length/he):0;x("uNearCount",da),da&&x("uNearFade",Math.max(.01,Tt.lightFade));for(let B=0;B<da;B++){const He=oe[B];for(let qe=0;qe<He.length;qe++){const Ze=B*he+qe*4;x(He[qe],Mt[Ze],Mt[Ze+1],Mt[Ze+2],Mt[Ze+3])}x(ge[B],Mt[B*he+he-2],Mt[B*he+he-1])}if(U&&m.sent.length===z.length&&z.every((B,He)=>B===m.sent[He]))return;m.sent=z.slice(),(t.width<k||t.height<A)&&(t.width=Math.max(t.width,k),t.height=Math.max(t.height,A)),e.viewport(0,0,k,A),e.activeTexture(e.TEXTURE0),q&&ue?q.held=f(q.back,ue.back.canvas,!0,_e):e.bindTexture(e.TEXTURE_2D,q?.back.tex??Y.back),e.activeTexture(e.TEXTURE1),q&&ue?.front&&Te?f(q.front,ue.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,Te&&q?.front.tex||Y.front),e.activeTexture(e.TEXTURE2),nt?f(nt.pic,N.canvas,!0):e.bindTexture(e.TEXTURE_2D,Ce&&O.get(o)?.pic.tex||Y.back),Ee();const Qa=X&&!Re?.material?Math.max(0,X.blur??0)*Math.min(1,Math.max(.05,it.frostEdge??1))*E:0,mt=Qa>=G.sigma&&4*h.hx*h.hy*E*E>=G.area?Math.min(G.most,Math.floor(Qa/G.texel)):0,eo=mt>=2?Math.ceil(k/mt)+1:0,to=mt>=2?Math.ceil(A/mt)+1:0;if(mt>=2&&Ie(eo,to)){const B=1/(mt*H.w),He=1/(mt*H.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Y.front),e.bindFramebuffer(e.FRAMEBUFFER,H.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,eo,to),e.uniform4f(fe,1,mt,B,He),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,k,A),e.bindTexture(e.TEXTURE_2D,H.tex),e.uniform4f(fe,2,mt,B,He),ye=2}else ye&&(e.uniform4f(fe,0,1,0,0),ye=0);const Ke=No(h,E,k,A,da,!!ft?.halo);Ke&&(e.enable(e.SCISSOR_TEST),e.scissor(Ke.x,A-Ke.y-Ke.h,Ke.w,Ke.h)),e.drawArrays(e.TRIANGLES,0,3),o.ctx.clearRect(0,0,k,A),Ke?(e.disable(e.SCISSOR_TEST),o.ctx.drawImage(t,Ke.x,t.height-A+Ke.y,Ke.w,Ke.h,Ke.x,Ke.y,Ke.w,Ke.h)):o.ctx.drawImage(t,0,t.height-A,k,A,0,0,k,A),o.drawn?.()},Ht=new Set,Ga=o=>{let i=!1;for(const g of[...Ht])g(o)?i=!0:Ht.delete(g);return i};let ra=!1,ia=0;const Ha=o=>{const i=ia?Math.min((o-ia)/1e3,.03333333333333333):.016666666666666666;ia=o,ra=Ga(i),ra?requestAnimationFrame(Ha):ia=0},qa=()=>{ra||!Ht.size||(ra=!0,requestAnimationFrame(Ha))};let sa=0,la=0;const Io=o=>{if(sa=0,We)return;const i=la?Math.min((o-la)/1e3,1/30):1/60;la=o;const g=pe.matches,p=re.active&&!g?1:0,h=re.mix;re.mix+=(p-re.mix)*Math.min(1,i*6),Math.abs(re.mix-p)<.002&&(re.mix=p);const m=re.moved||re.mix!==h;re.moved=!1;let v=re.mix!==p;J=Z||v,Ga(i)&&(v=J=!0);const E=[];let k=Ve;Ve=!1;for(const A of ze){const F=A.step(i,g),X=Lt(A,i,g),U=F||X,q=ot(A,i,g),ue=xt(A,i,g),Te=q||ue;(U||Te)&&(v=J=!0);const ve=A.button===!0;if(ve&&A.visible!==Se.has(A)&&(k=!0),!A.visible)continue;const _e=A.repaint===!0;if(U||Te||A.dirty||_e||m){const Le=A.dirty;A.dirty=!1,A.repaint=!1,ve?E.push({v:A,refresh:Le,repaint:U||Le||_e}):Ra(A,Le,U||Le||_e)}}if(E.length||k){const A=new Map;for(const U of E)A.set(U.v,U.v.lens(U.refresh));const{changed:F,regrouped:X}=aa(A);for(const U of E)Ra(U.v,U.refresh,U.repaint||X.has(U.v),A.get(U.v));for(const U of F)U.visible&&!E.some(q=>q.v===U)&&Ra(U,!1,X.has(U),A.get(U))}if(Pe&&(v=!0),Pe=!1,v)for(const A of W)A.busy=!0;if(W.length=0,Z=v,v)ke();else{sa||(la=0);let A=!1;for(const[F,X]of O)X.busy&&(X.busy=!1,X.due=!0,X.at=0,F.repaint=!0,A=!0);A&&ke()}},ke=()=>{!sa&&!We&&(sa=requestAnimationFrame(Io))},ca=()=>{for(const o of ze)o.dirty=!0;ke()};window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(re.x=o.clientX,re.y=o.clientY,re.active=!0,re.moved=!0,ke())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{re.active=!1,re.moved=!0,ke()}),window.addEventListener("pointerdown",o=>{if(o.button!==0||pe.matches||!(o.target instanceof Node)||Ba.has(o))return;let i=null,g=null;for(const m of ze){const v=De(m);if(!(m.pull!==!0||!v||!v.contains(o.target)||v.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Xe.get(m)?.by)return;(!g||g.contains(v))&&(i=m,g=v)}}if(!i||!g)return;const p=Et(i);if(!p.moved){const m=getComputedStyle(g).translate;p.own=!m||m==="none"?null:m.split(" ")}const h=vt(g,p);p.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:h.x,cy:h.y,lastX:h.x,lastY:h.y,size:Math.max(g.offsetWidth,g.offsetHeight)},p.driftX=p.driftY=0,i.held=!0,ke()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(const i of Xe.values())i.by?.id===o.pointerId&&(i.by.nowX=o.clientX,i.by.nowY=o.clientY,ke())},{passive:!0,capture:!0});const $a=o=>{for(const[i,g]of Xe)g.by?.id===o.pointerId&&(bt(i,g),ke())};window.addEventListener("pointerup",$a,{passive:!0,capture:!0}),window.addEventListener("pointercancel",$a,{passive:!0,capture:!0});const Ea=()=>{re.moved=!0,ke()};window.addEventListener("pointermove",o=>{o.pointerId===de.id&&(de.x=o.clientX,de.y=o.clientY,de.over=o.target,Ea())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{o.button!==0||Ba.has(o)||(de.x=o.clientX,de.y=o.clientY,de.over=o.target,de.id=o.pointerId,Ea())},{passive:!0,capture:!0});const Ya=o=>{if(o.pointerId===de.id){de.id=-1;for(const i of Ue.values())i.press=!1;Ea()}};window.addEventListener("pointerup",Ya,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ya,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||Ba.has(o)||!(o.target instanceof Node))return;const i=o.target instanceof Element?o.target.closest(et):null,g=i&&!i.matches('[data-disabled], [aria-disabled="true"]')?i:null;let p=null,h=null;for(const v of ze){const E=De(v);!E||E.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(v.button===!0?!(v.pressArea??E).contains(o.target):!g||v.choices===!1||!v.visible||!E.contains(g))||(!h||h.contains(E))&&(p=v,h=E)}const m=p&&Ne(p,o.clientX,o.clientY,p.button===!0?void 0:g??void 0);m&&(m.by=o.pointerId)},{passive:!0,capture:!0});const Va=o=>{for(const i of Be.values())i.by===o.pointerId&&(i.by=-1,ke())};window.addEventListener("pointerup",Va,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Va,{passive:!0,capture:!0});const Ka=o=>{if(o.key!==" "&&o.key!=="Enter")return;const i=o.type==="keydown";if(i&&o.repeat)return;if(!i){for(const E of Be.values())E.key=!1;return ke()}const g=document.activeElement;if(!g)return;const p=g.closest(et),h=p&&!p.matches('[data-disabled], [aria-disabled="true"]')?p:null;let m=null,v=null;for(const E of ze){const k=De(E);if(!(!k||k.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(E.button===!0){if(!g.contains(E.canvas))continue;const A=Ne(E);A&&(A.key=!0)}else h&&E.choices!==!1&&E.visible&&k.contains(h)&&(!v||v.contains(k))&&(m=E,v=k)}if(m&&h){const E=h.getBoundingClientRect(),k=Ne(m,E.left+E.width/2,E.top+E.height/2,h);k&&(k.key=!0)}ke()};window.addEventListener("keydown",Ka,!0),window.addEventListener("keyup",Ka,!0),window.addEventListener("focusout",()=>{for(const o of Be.values())o.key=!1;ke()},!0);const ja=o=>{if(o.key!==" "&&o.key!=="Enter")return;const i=o.type==="keydown";if(i&&o.repeat)return;const g=document.activeElement;for(const[p,h]of Ue){const m=i&&!h.free&&!!g&&g.contains(p.canvas);m&&!h.key&&!h.press&&(h.x=h.bodyX,h.y=0),h.key=m}ke()};return window.addEventListener("keydown",ja,!0),window.addEventListener("keyup",ja,!0),window.addEventListener("focusout",()=>{for(const o of Ue.values())o.key=!1;ke()},!0),new MutationObserver(ca).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ca).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ca),window.addEventListener("resize",ca,{passive:!0}),t.addEventListener("webglcontextlost",()=>{We=!0;for(const o of ze)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(const[o,i]of Xe){const g=De(o);o.held=!1,g&&i.moved&&(g.style.translate=""),g&&i.scaled&&(g.style.scale="")}Xe.clear(),qa(),ya=void 0}),{add:o=>{ze.add(o),Ve=!0,ke()},remove:o=>{ze.delete(o),Ue.delete(o),Be.delete(o),o.button===!0&&(Ve=!0,ke()),ee.delete(o),Se.delete(o),o.near=void 0;const i=Xe.get(o);if(i){Xe.delete(o),o.held=!1;const h=De(o);h&&i.moved&&(h.style.translate=""),h&&i.scaled&&(h.style.scale="")}const g=O.get(o);g&&(O.delete(o),clearTimeout(g.timer),e.deleteTexture(g.pic.tex));const p=M.get(o);p&&(M.delete(o),e.deleteTexture(p.back.tex),e.deleteTexture(p.front.tex))},wake:ke,light:(o,i)=>{o.button===!0||i?.press?Ne(o,void 0,void 0,void 0,i?.on,i?.press===!0&&o.button!==!0,i?.brief):Ne(o,void 0,void 0,i?.on??De(o)??void 0,void 0,!1,i?.brief)},lit:o=>(Be.get(o)?.glow.x??0)>.004||(Ue.get(o)?.glow.x??0)>.004,drive:o=>(Ht.add(o),We?qa():ke(),()=>{Ht.delete(o)}),resolveColor:Rt}}let ya;function Wa(){return typeof window>"u"?null:(ya===void 0&&(ya=sn()),ya)}const we={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},ln=120,cn=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,un=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow((u * 0.5 + 0.2) / 0.9, 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,wa=.19;function hn(t,e,a,r){const n=c=>c*t*Math.exp(-c/a)+e*Math.exp(-2*c/a);if(t*a/Math.E+e*Math.exp(-96/a)<wa)return 0;if(n(r)>=wa)return r;let s=Math.min(a,r);if(n(s)<wa)return s;let d=r;for(let c=0;c<24;c++){const l=(s+d)/2;n(l)>=wa?s=l:d=l}return d}let zt;function To(){if(zt!==void 0)return zt;zt=null;const t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),a=document.createElement("canvas"),r=a.getContext("2d");if(!e||!r)return null;const n=(w,f)=>{const b=e.createShader(w);return b?(e.shaderSource(b,f),e.compileShader(b),b):null},s=n(e.VERTEX_SHADER,cn),d=n(e.FRAGMENT_SHADER,un),c=e.createProgram();if(!s||!d||!c)return null;if(e.attachShader(c,s),e.attachShader(c,d),e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS)){for(const w of[s,d])e.getShaderParameter(w,e.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",e.getShaderInfoLog(w));return null}e.useProgram(c),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const l=e.getAttribLocation(c,"aPos");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0),e.uniform1i(e.getUniformLocation(c,"uPage"),0);const u={};for(const w of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])u[w]=e.getUniformLocation(c,w);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-glass-gather",""),t.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{Nt?.end(),zt=null}),zt={canvas:t,gl:e,at:u,tex:null,tw:0,th:0,picture:a,ctx:r},zt}let Nt=null;const La=t=>t*t*(3-2*t);function Ro(t,e,a,r){if(!dn())return null;const n=Wa(),s=To();if(!n||!s)return null;const{canvas:d,gl:c,at:l,picture:u,ctx:w}=s,f=Math.max(120,e.span??we.span),b=f*we.reach,R=Math.max(0,Math.floor(t.x-b)),P=Math.max(0,Math.ceil(e.above??0),Math.floor(t.y-b)),D=Math.min(innerWidth,Math.ceil(t.x+b)),I=Math.min(innerHeight,Math.ceil(t.y+b)),L=D-R,S=I-P;if(L<8||S<8)return null;const y=Math.min(2,devicePixelRatio||1),T=Nt?.gather??0;Nt?.end();const M=x=>x.hasAttribute("data-glass-skip")||!!e.skip?.(x);let N=!1;const W=()=>{N=!1,w.setTransform(y,0,0,y,0,0),w.fillStyle=So(document.body),w.fillRect(0,0,L,S),Oa(w,document.body,{origin:{left:R,top:P},region:{left:R,top:P,right:D,bottom:I},skip:M,onStale:()=>{N=!0}}),c.texSubImage2D(c.TEXTURE_2D,0,0,0,c.RGBA,c.UNSIGNED_BYTE,u),c.generateMipmap(c.TEXTURE_2D)},O=()=>document.getAnimations().some(x=>{if(x.playState!=="running")return!1;const le=x.effect?.target;if(!le)return!1;for(let me=le;me;me=me.parentElement)if(M(me))return!1;const Ee=le.getBoundingClientRect();return Ee.width>0&&Ee.height>0&&Ee.right>R&&Ee.left<D&&Ee.bottom>P&&Ee.top<I});u.width=Math.round(L*y),u.height=Math.round(S*y),d.width=u.width,d.height=u.height,d.style.left=`${R}px`,d.style.top=`${P}px`,d.style.width=`${L}px`,d.style.height=`${S}px`,c.viewport(0,0,d.width,d.height),c.activeTexture(c.TEXTURE0),!s.tex||s.tw!==u.width||s.th!==u.height?(s.tex&&c.deleteTexture(s.tex),s.tex=c.createTexture(),c.bindTexture(c.TEXTURE_2D,s.tex),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texStorage2D(c.TEXTURE_2D,Math.floor(Math.log2(Math.max(u.width,u.height)))+1,c.RGBA8,u.width,u.height),s.tw=u.width,s.th=u.height):c.bindTexture(c.TEXTURE_2D,s.tex),W();let j=performance.now();const ne=_(f/600,.25,1),se=.5*b/Math.sqrt(we.tight);c.uniform2f(l.uRes,L,S),c.uniform1f(l.uDpr,y),c.uniform2f(l.uO,t.x-R,t.y-P),c.uniform1f(l.uSpan,f),c.uniform1f(l.uReach,b),c.uniform1f(l.uScale,ne),c.uniform1f(l.uWidth,se);const J=we.pull,Z=we.falloff*f,Y=(e.haze??we.haze)*ne;c.uniform2f(l.uLean,J,we.falloff),c.uniform4f(l.uWave,e.haze??we.haze,we.crest,we.trough,we.wake),c.uniform1f(l.uSplit,we.split);const te=e.keep&&parseFloat(getComputedStyle(e.keep).borderTopLeftRadius)||0;let G="";const fe=()=>{const x=e.keep?.getBoundingClientRect(),le=x?`${x.left},${x.top},${x.width},${x.height}`:"";!x||le===G||(G=le,c.uniform4f(l.uKeep,x.left+x.width/2-R,x.top+x.height/2-P,x.width/2,x.height/2),c.uniform1f(l.uKeepR,Math.min(x.width/2,x.height/2,te)))};c.uniform4f(l.uKeep,0,0,0,0),c.uniform1f(l.uKeepR,0),fe();const ye=performance.now();let H=!1,Ie=()=>{};const xe=()=>{H||(H=!0,Ie(),removeEventListener("scroll",Oe,{capture:!0}),removeEventListener("resize",xe),d.remove(),Nt===z&&(Nt=null))},Oe=()=>{r?.()||xe()},z={end:xe,gather:T};Nt=z;let ae=!0;const Me=()=>{if(H)return!1;const x=performance.now();r?.()||(N?W():x-j>=ln&&(j=x,O()&&W())),e.keep?.isConnected&&!r?.()&&fe();const le=a(x-ye,T,b);if(!le)return xe(),!1;z.gather=le.gather;const Ee=le.ring>0?b:hn(Math.abs(le.gather)*J,Math.abs(le.haze)*Y,Z,b);if(Ee<=0)return ae||(ae=!0,c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT)),!0;ae=!1,c.uniform1f(l.uGather,le.gather),c.uniform1f(l.uHaze,le.haze),c.uniform1f(l.uFront,le.front),c.uniform1f(l.uRing,le.ring),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT);const me=Math.max(0,Math.floor((t.x-R-Ee-1)*y)),ze=Math.min(d.width,Math.ceil((t.x-R+Ee+1)*y)),pe=Math.max(0,Math.floor((t.y-P-Ee-1)*y)),We=Math.min(d.height,Math.ceil((t.y-P+Ee+1)*y)),je=ze-me<d.width||We-pe<d.height;return je&&(c.enable(c.SCISSOR_TEST),c.scissor(me,d.height-We,Math.max(0,ze-me),Math.max(0,We-pe))),c.drawArrays(c.TRIANGLES,0,3),je&&c.disable(c.SCISSOR_TEST),!0};return addEventListener("scroll",Oe,{capture:!0,passive:!0}),addEventListener("resize",xe),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),document.body.appendChild(d),Ie=n.drive(Me),{end:xe,canvas:d}}function dn(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!Wa()&&!!To()}function hr(t,e={}){let a=1;const r=Ro(t,e,(n,s,d)=>{if(n<we.in){const b=n/we.in;return a=s+(1-s)*La(b)*b,{gather:a,haze:a,front:0,ring:0}}const c=n-we.in,l=_(c/we.run);if(l>=1)return null;const u=a*Math.max(0,1-c/we.release)**2,w=(we.peek+(1-we.peek)*(1-(1-l)**2.4))*d,f=(1-l)**1.2*La(_(c/we.ramp))*La(_(c/we.ringIn));return{gather:u,haze:u,front:w,ring:f}});return r&&r.end}const po=2;function fn(t,e={}){let a=0,r=0,n=0,s=0,d=!1;const c=Ro(t,e,(l,u,w)=>({gather:a,haze:r,front:n*w,ring:s}),()=>d);return c&&{lean:(l,u=l)=>{a=_(l,0,po),r=_(u)},ripple:(l,u)=>{n=_(l),s=_(u,0,po)},still:()=>{d=!0},end:c.end,canvas:c.canvas}}const go={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]}};function mn(t){const e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:go.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:go.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Eo(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function Xa(t,e,a,r){const n=(s,d,c)=>{const l=1-s;return 3*l*l*s*d+3*l*s*s*c+s*s*s};return s=>{if(s<=0)return 0;if(s>=1)return 1;let d=0,c=1;for(let l=0;l<24;l++){const u=(d+c)/2;n(u,t,a)<s?d=u:c=u}return n((d+c)/2,e,r)}}const ko=Xa(.22,1,.36,1);let jt=[.22,1,.36,1],wo=ko;function pn(t){const e=t.easeX1??.22,a=t.easeY1??1,r=t.easeX2??.36,n=t.easeY2??1;return e===.22&&a===1&&r===.36&&n===1?ko:((e!==jt[0]||a!==jt[1]||r!==jt[2]||n!==jt[3])&&(jt=[e,a,r,n],wo=Xa(Math.min(Math.max(e,0),1),a,Math.min(Math.max(r,0),1),n)),wo)}const xo=Xa(.42,0,.58,1),Ye=(t,e,a)=>{const r=Math.min(Math.max((a-t)/(e-t),0),1);return r*r*(3-2*r)};function Ao(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}const Ma=60,gn=1.4,wn=.22,xn=.5,vn=100,bn=.45,yn=.2,Mn=.55;function Sn(t,e,a,r,n,s,d){const c=Eo(n),l=Math.min(Math.max(t,0),1)*c,u=l-n.anticipation,w=Ye(0,Math.max(n.anticipation,.001),l),f=Math.min(Math.max(u/n.travel,0),1),b=pn(n)(f),R=n.type==="center",P=n.type==="horizontal",D=R?1:gn,I=e.x+e.w/2,L=e.y+e.h/2,S=Math.min(e.w,e.h)/2,y=P?e.h:e.w,T=R?0:Math.max(0,y/2-S),M=P?Math.PI/2:0,N=Math.cos(M),W=Math.sin(M);let O=0;const j=O*y/2*n.orientation,ne=O*n.orientation*bn,se=M+ne,J=Ye(0,.45,b),Z=Math.cos(se),Y=Math.sin(se);let te=0;for(let Me=0;Me<4;Me++){const x=(Me&1?a:0)-I-j*N,le=(Me&2?r:0)-L-j*W;te=Math.max(te,Math.hypot((Z*x+Y*le)*D,-Y*x+Z*le))}const G=te+(n.swell+Ma)*D,fe=1-Ye(yn,Mn,f),ye=S+Math.max(n.launchGap,0),H=u<0?ye+n.inhale*(1-w):ye+(G+vn-ye)*b,Ie=Math.min(xn*Math.max(n.gatherGlow,0),1),xe=S-n.rimSoftness,Oe=te+(n.rimSoftness+n.swell)*D,z=d??Ao(),ae=Ye(0,.1,b);return z.ox=I+j*ae*N,z.oy=L+j*ae*W,z.tilt=M+ne*ae,z.spine=T*(1-J),z.radius=H,z.moved=b,z.squash=1+(D-1)*Ye(0,.5,b),z.time=l,z.energy=Ye(0,.05,f)*fe,z.swell=n.swell*Ye(0,.3,b),z.width=a,z.height=r,z.gravity=n.pull*w*(1-Ye(0,wn,u)),z.glow=u<0?Ie*w:(Ie+(1-Ie)*Ye(0,.07,f))*fe,z.clearRadius=xe+(Oe-xe)*xo((u-n.linger)/Math.max(n.rimFade,.01)),z.hairClearRadius=xe+(Oe-xe)*xo((u-n.linger-n.hairlineLinger)/Math.max(n.hairlineFade,.01)),z.rim=n.rimStrength*Ye(0,.1,f)*(1-Ye(.9,1,l/c)),z.sparkle=Ye(0,Math.max(n.anticipation,.001)*.35,l),z.flying=Math.max(u,0),z.launched=u>0,z.hasCleared=H>G,z.ring=R,z.sideways=P,z.hold=R?S:0,z}const Ot=7,Tn=new Float32Array(Ot*3),Da=(t,e,a)=>{const r=Math.sin(t*e+a)*43758.5453;return r-Math.floor(r)};function Rn(t,e,a,r,n){const s=Math.max(e/2-r,0),d=Math.max(a/2-r,0),c=4*(s+d+.5*Math.PI*r),l=Tn;for(let u=0;u<Ot;u++){const w=Da(u,12.9898,1.3),f=Da(u,78.233,4.1),b=Da(u,39.425,2.7),R=c*(u+.35*w)/Ot+t*(-22+44*f)*(1+2*n),P=c/Ot*(.2+.25*b),D=(.25+.3*n)*Math.sin(t*(1.1+1.2*w)*(1+n)+u*2.4);l[u*3]=R,l[u*3+1]=P,l[u*3+2]=(.2+2.6*f)*(1+D)}return l}const En=.22,kn=.3,xa=(t,e,a)=>{const r=Math.sin(t*12.9898+e*78.233+a*37.719)*43758.5453;return r-Math.floor(r)};function An(t){const e=[];for(let a=0;a<Math.round(t.particleCount);a++){const r=a+1,n=d=>r*d%1,s=n(.5497004779);e.push({index:r,column:(n(.7548776662)*2-1)*.92,heading:n(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(n(.8191725134)),drift:15+50*n(.6710436067),sway:3+11*n(.4142135624),swayRate:2.5+3.5*n(.7320508076),twinkleRate:8+12*n(.2360679775),phase:n(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*n(.6457513111)),size:t.particleSize*(.55+.45*s*s),brightness:.3+.7*n(.6055512755),hop:.16+.14*n(.1231056256),hopOffset:n(.472135955)})}return e}function Cn(t,e,a,r,n={x:0,y:0,a:0}){const s=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),d=t.brightness*(.7+.3*s),c=Math.min(Math.max(r.particleSpread,0),1),l=a.x+a.w/2,u=a.y+a.h/2;if(!e.launched){const y=e.time/t.hop+t.hopOffset,T=Math.floor(y),M=y-T,N=Ye(0,.25,M)*(1-Ye(.55,1,M)),W=1-Ye(r.anticipation*.75,r.anticipation,e.time),O=e.sparkle*N*W*d*r.gatherDots;if(e.ring){const z=xa(t.index,T,1)*2*Math.PI,ae=Math.min(a.w,a.h)/2+r.particleGap+r.particleFlight,x=ae+Math.max(r.particleReach-ae,0)*xa(t.index,T,2)-r.particleFlight*M*M;return n.x=l+Math.cos(z)*x,n.y=u+Math.sin(z)*x,n.a=O,n}const j=(e.sideways?a.h:a.w)/2,ne=(e.sideways?a.w:a.h)/2,se=(xa(t.index,T,1)*2-1)*(j+24),J=r.particleGap+r.particleFlight,Z=J+Math.max(r.particleReach-J,0)*xa(t.index,T,2),Y=Math.min(a.w,a.h)/2,te=ne+Z,G=Math.min(Math.max(se,-j+Y),j-Y),fe=e.sideways?l+te:l+se,ye=e.sideways?u+se:u-te,H=(e.sideways?l+ne:l+G)-fe,Ie=(e.sideways?u+G:u-ne)-ye,xe=Math.max(Math.hypot(H,Ie),1),Oe=r.particleFlight*M*M;return n.x=fe+H/xe*Oe,n.y=ye+Ie/xe*Oe,n.a=O,n}const f=(1-Ye(t.life*.55,t.life,e.flying))*d,b=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){const y=Math.min(a.w,a.h)/2,T=y+((e.radius-y)*t.pace+t.drift*e.flying)*c,M=Math.cos(t.heading),N=Math.sin(t.heading);return n.x=e.ox+M*T-N*b,n.y=e.oy+N*T+M*b,n.a=f,n}const R=Math.min(a.w,a.h)/2,P=1+En*e.moved*t.pace*c,D=t.column*(e.sideways?a.h:a.w)/2*P+b,I=(R+(e.radius-R)*t.pace*c)*(1-kn*t.column*t.column)+t.drift*e.flying*c,L=Math.cos(e.tilt),S=Math.sin(e.tilt);return n.x=e.ox+L*D+S*I,n.y=e.oy+S*D-L*I,n.a=f,n}function _a(t){const e=l=>{const u=l/255;return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)},[a,r,n]=[e(t[0]),e(t[1]),e(t[2])],s=Math.cbrt(.4122214708*a+.5363325363*r+.0514459929*n),d=Math.cbrt(.2119034982*a+.6806995451*r+.1073969566*n),c=Math.cbrt(.0883024619*a+.2817188376*r+.6299787005*n);return[.2104542553*s+.793617785*d-.0040720468*c,1.9779984951*s-2.428592205*d+.4505937099*c,.0259040371*s+.7827717662*d-.808675766*c]}const za=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Fn=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,Pn=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Bn=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${Ot}];
out vec4 outColor;

const float coverZone = ${Ma.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${Ot}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,Ln=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Dn=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;function vo(t,e,a){const r=t.createShader(e);if(t.shaderSource(r,a),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(r)}`);return r}function va(t,e,a){const r=t.createProgram();if(t.attachShader(r,vo(t,t.VERTEX_SHADER,e)),t.attachShader(r,vo(t,t.FRAGMENT_SHADER,a)),t.bindAttribLocation(r,0,"aPos"),t.bindAttribLocation(r,0,"aDot"),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(r)||"link");const n=new Map;return{p:r,loc:d=>(n.has(d)||n.set(d,t.getUniformLocation(r,d)),n.get(d))}}const _n=["uC0","uC1","uC2","uR0","uR1","uR2"],Pt=7;function bo(t){const e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}class zn{constructor(e,a={}){this.canvas=e,this.alpha=!!a.alpha;const r=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=va(r,za,Bn),this.blur=va(r,za,Fn),this.copy=va(r,za,Pn),this.dot=va(r,Ln,Dn),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,a,r,n=!1){const s=this.gl,d=s.createTexture();return s.bindTexture(s.TEXTURE_2D,d),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,r):s.texImage2D(s.TEXTURE_2D,0,s.RGBA,e,a,0,s.RGBA,s.UNSIGNED_BYTE,null),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,n?s.LINEAR_MIPMAP_LINEAR:s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),n&&s.generateMipmap(s.TEXTURE_2D),d}target(e,a){const r=this.gl,n=this.texture(e,a),s=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,n,0),{tex:n,fb:s,w:e,h:a}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){const a=this.gl;a.useProgram(e.p),a.bindBuffer(a.ARRAY_BUFFER,this.quad),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.drawArrays(a.TRIANGLE_STRIP,0,4)}blurred(e,a,r,n,s){const d=this.gl,c=a/this.sizePt.w,l=n*c,u=Math.max(1,Math.round(l/5)),w=Math.max(1,Math.round(a/u)),f=Math.max(1,Math.round(r/u));let b=s;(!b||b.w!==w||b.h!==f)&&(this.drop(b),b=this.target(w,f));const R=this.scratch(w,f);d.viewport(0,0,w,f),d.bindFramebuffer(d.FRAMEBUFFER,b.fb),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,e),d.useProgram(this.copy.p),d.uniform1i(this.copy.loc("uTex"),0),d.uniform1f(this.copy.loc("uLod"),Math.log2(u)),this.quadDraw(this.copy);const P=l/u;return d.useProgram(this.blur.p),d.uniform1i(this.blur.loc("uTex"),0),d.uniform1f(this.blur.loc("uSigma"),Math.max(P,.01)),d.bindFramebuffer(d.FRAMEBUFFER,R.fb),d.bindTexture(d.TEXTURE_2D,b.tex),d.uniform2f(this.blur.loc("uStep"),1/w,0),this.quadDraw(this.blur),d.bindFramebuffer(d.FRAMEBUFFER,b.fb),d.bindTexture(d.TEXTURE_2D,R.tex),d.uniform2f(this.blur.loc("uStep"),0,1/f),this.quadDraw(this.blur),d.bindFramebuffer(d.FRAMEBUFFER,null),b}scratches=new Map;scratch(e,a){const r=`${e}x${a}`;let n=this.scratches.get(r);return n||(n=this.target(e,a),this.scratches.set(r,n)),n}setScreen(e,a,r,n,s="content"){if(!this.ok)return;const d=this.gl,{w:c,h:l}=bo(e);this.sizePt.w=a,this.sizePt.h=r;let u=this.screens[s];u&&(u.w!==c||u.h!==l)&&(this.dropScreen(u),u=null),u?(d.bindTexture(d.TEXTURE_2D,u.sharp),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,e),d.generateMipmap(d.TEXTURE_2D)):u={sharp:this.texture(c,l,e,!0),near:null,far:null,w:c,h:l},u.near=this.blurred(u.sharp,u.w,u.h,Pt,u.near),u.far=this.blurred(u.sharp,u.w,u.h,Math.max(n,Pt),u.far),this.screens[s]=u,this.farBlur=n}setSize(e,a){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(a,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,a,r,n){if(!this.ok)return;const s=this.screens[e];if(!s)return;const{w:d,h:c}=bo(a);if(r<0||n<0||r+d>s.w||n+c>s.h)return;const l=this.gl;l.bindTexture(l.TEXTURE_2D,s.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,r,n,l.RGBA,l.UNSIGNED_BYTE,a),l.generateMipmap(l.TEXTURE_2D)}reblur(e){if(!this.ok)return;const a=this.screens[e];a&&(a.near=this.blurred(a.sharp,a.w,a.h,Pt,a.near),a.far=this.blurred(a.sharp,a.w,a.h,Math.max(this.farBlur,Pt),a.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(const a of[this.screens.content,this.screens.revealed])a&&(a.far=this.blurred(a.sharp,a.w,a.h,Math.max(e,Pt),a.far))}}clear(){if(!this.ok)return;const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){const e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,a,r,n,s={}){if(!this.ok)return;const d=this.screens.content;if(!d&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}const c=s.same?d:this.screens.revealed??d,l=this.gl,u=this.canvas.width,w=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,u,w),l.disable(l.BLEND);const f=this.main;l.useProgram(f.p);const b=d?null:this.blankTexture();for(let T=0;T<6;T++){const M=T<3?d:c,N=M?T%3===0?M.sharp:T%3===1?M.near.tex:M.far.tex:b;l.activeTexture(l.TEXTURE0+T),l.bindTexture(l.TEXTURE_2D,N),l.uniform1i(f.loc(_n[T]),T)}l.uniform2f(f.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(f.loc("uPx"),u,w);const R=!!e;if(l.uniform1i(f.loc("uLive"),R?1:0),!e){l.uniform1i(f.loc("uRevealed"),0),this.quadDraw(f);return}const P=d?Math.min(Math.max(s.gain??1,0),1):0,D=e.energy*P,I=e.gravity*P,L=this.field;L[0]=e.ox,L[1]=e.oy,L[2]=e.spine,L[3]=e.radius,L[4]=e.squash,L[5]=e.time,L[6]=D,L[7]=e.swell,L[8]=e.width,L[9]=e.height,L[10]=I,L[11]=e.glow,L[12]=e.clearRadius,L[13]=e.rim,L[14]=e.tilt,L[15]=e.ring?1:0,L[16]=e.hold,L[17]=e.launched?1:0,L[18]=e.hairClearRadius,l.uniform1fv(f.loc("uF"),L);const S=D>0;l.uniform1i(f.loc("uContent"),e.hasCleared?0:1),l.uniform1i(f.loc("uRevealed"),e.launched?1:0),l.uniform1i(f.loc("uLens"),S||I>0?1:0),l.uniform1i(f.loc("uSame"),s.same||c===d?1:0),l.uniform1i(f.loc("uRound"),s.round?1:0),l.uniform1f(f.loc("uFloor"),Math.min(Math.max(s.floor??(this.alpha?0:1),0),1)),l.uniform1f(f.loc("uRelease"),Math.max(s.release??0,0)),l.uniform1f(f.loc("uAmplitude"),a.amplitude),l.uniform1f(f.loc("uLensWidth"),a.lensWidth),l.uniform1f(f.loc("uAberration"),a.aberration),l.uniform1f(f.loc("uBlur"),S?Math.max(a.blur,Pt):0),l.uniform1f(f.loc("uBlurAhead"),a.blurAhead),l.uniform1f(f.loc("uBlurBehind"),a.blurBehind),l.uniform1f(f.loc("uNear"),Pt);const y=Math.min(a.palette.colors.length,9);if(this.palKey!==a.palette){this.palKey=a.palette;for(let T=0;T<y;T++)this.pal.set(_a(a.palette.colors[T]),T*3);this.ahead.set(_a(a.palette.ahead)),this.behind.set(_a(a.palette.behind))}if(l.uniform3fv(f.loc("uPal"),this.pal),l.uniform1i(f.loc("uPalCount"),Math.max(y,1)),l.uniform3fv(f.loc("uAhead"),this.ahead),l.uniform3fv(f.loc("uBehind"),this.behind),l.uniform1f(f.loc("uLead"),a.lead),l.uniform1f(f.loc("uTail"),a.tail),l.uniform1f(f.loc("uStrength"),a.strength),l.uniform1f(f.loc("uRimWidth"),a.rimWidth),l.uniform1f(f.loc("uRimSoftness"),a.rimSoftness),l.uniform1f(f.loc("uCorner"),a.cornerRadius),l.uniform1f(f.loc("uUneven"),a.rimUnevenness),l.uniform1f(f.loc("uPulse"),a.rimPulse),l.uniform1f(f.loc("uHairW"),a.hairlineWidth),l.uniform1f(f.loc("uHairO"),a.hairlineOpacity),l.uniform1f(f.loc("uHairWhite"),a.hairlineWhite),l.uniform3fv(f.loc("uLumps"),r),this.quadDraw(f),n&&n.count>0){const T=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(T.p),l.uniform2f(T.loc("uSize"),this.sizePt.w,this.sizePt.h);const M=u/this.sizePt.w;l.uniform1f(T.loc("uScale"),M),l.uniform1f(T.loc("uPoint"),Math.ceil((a.particleSize+1)*M)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<n.data.length&&(l.bufferData(l.ARRAY_BUFFER,n.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=n.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,n.data,0,n.count*3),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,n.count),l.disable(l.BLEND)}}prime(e,a,r,n,s={}){if(!this.ok)return;const d=this.gl;d.enable(d.SCISSOR_TEST),d.scissor(0,0,1,1),this.render(e,a,r,n,s),d.disable(d.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;const e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(const a of this.scratches.values())this.drop(a);this.scratches.clear();for(const a of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(a.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}}const Un=["top","bottom","left","right","center"],Co={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},Nn=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,Fo=200,Sa=["pointerdown","wheel","keydown"],In=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,On=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`;let Ut;function Wn(){if(Ut!==void 0)return Ut;Ut=null;const t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!e)return null;const a=(l,u)=>{const w=e.createShader(l);return w?(e.shaderSource(w,u),e.compileShader(w),w):null},r=a(e.VERTEX_SHADER,In),n=a(e.FRAGMENT_SHADER,On),s=e.createProgram();if(!r||!n||!s)return null;if(e.attachShader(s,r),e.attachShader(s,n),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(n)),null;e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const d=e.getAttribLocation(s,"a");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);const c={};for(const l of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])c[l]=e.getUniformLocation(s,l);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),Ut=void 0}),Po(),Ut={canvas:t,gl:e,at:c,hue:Math.random()*.4,born:performance.now()},Ut}function Po(){if(document.querySelector("style[data-sweep-css]"))return;const t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=Nn,document.head.appendChild(t)}function Ta(t){const e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT);let a=e.nextNode();for(;a;){let r=!0;if(!t.has(a)&&!a.hasAttribute("data-glass-gather")&&!a.hasAttribute("data-sweep-band")){const n=getComputedStyle(a),s=n.getPropertyValue("view-transition-name");s&&s!=="none"&&(a.setAttribute("data-sweep-unnamed",""),t.add(a)),r=n.display!=="none"}a=r?e.nextNode():Xn(e)}}function Xn(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function Bo(t){for(const e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}let Jt;const Gn=393*852,Hn=9e6,qn={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function $n(){if(Jt!==void 0)return Jt;Jt=null;const t=document.createElement("canvas"),e=new zn(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";const a=()=>{const n=document.createElement("canvas");return n.setAttribute("aria-hidden","true"),n.setAttribute("data-glass-skip",""),n.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",n},r={canvas:t,renderer:e,pictures:[a(),a()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(const n of r.pictures)n.remove();Jt=void 0}),Po();try{const n=document.createElement("style");n.setAttribute("data-sweep-cut",""),document.head.appendChild(n);const s=n.sheet;s&&(s.insertRule("html[data-sweep]::view-transition-old(root) {}",0),s.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[s.cssRules[0],s.cssRules[1]])}catch{}return Jt=r,r}const Yn=t=>{const[e,a,r]=Do(t);return[e*255,a*255,r*255]},ba=(t,e,a)=>[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a];function Vn(t,e){if(t){const[r,n,s,d]=[0,1,2,3].map(c=>Yn(t[c%t.length]));return{colors:[n,s,r,d,n,ba(s,d,.5),ba(n,r,.5)],ahead:d,behind:r}}const a=r=>[0,1,2].map(n=>_(e.a[n]+e.b[n]*Math.cos(2*Math.PI*(e.c[n]*r+e.d[n])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>a(r/7)),ahead:ba(a(.2),[255,255,255],.45),behind:ba(a(.7),[0,0,0],.3)}}function Kn({point:t,keep:e,under:a,span:r,above:n,work:s,change:d,S:c,from:l,colors:u,taken:w,engine:f,w:b}){Bt=!0;const R=e instanceof HTMLElement?e:null,P=R?.contains(document.activeElement)?document.activeElement:null;R&&(R.inert=!0);const D=()=>{!R||!R.inert||(R.inert=!1,P?.isConnected&&document.activeElement===document.body&&P.focus({preventScroll:!0}))},{canvas:I,renderer:L,pictures:S}=b,y=document.documentElement,T=innerWidth,M=innerHeight,N=w?.lean.canvas.isConnected?w:null;let W=N?N.lean:zo(t,r,e,n);const O=N?.gather??0,j=N?.haze??0,ne=Uo(e,t,c.sink,O),se=()=>c.beat>0?Wt(c.beat):void 0,J=l==="center",Z=J?"center":l==="left"||l==="right"?"horizontal":"vertical",Y=l==="right",te=l==="top",G=_(Math.sqrt(T*M/Gn),.6,2.2),fe=T/G,ye=M/G,H=mn(Z),Ie=H;for(const[C,V]of Object.entries({...qn,...c.wave}))typeof V=="number"&&Number.isFinite(V)&&(Ie[C]=V);H.palette=Vn(u,c.palette),H.cornerRadius=0,H.hairlineWidth/=Math.sqrt(G),H.particleSize/=Math.sqrt(G);const xe=Eo(H),Oe=An(H),z={data:new Float32Array(Oe.length*3),count:0},ae=Ao(),Me={x:0,y:0,a:0},x=J&&a?.isConnected?a.getBoundingClientRect():null,le=Y?T-t.x:t.x,Ee=te?M-t.y:t.y;let me;if(J)me=x&&x.width>0?{x:x.left,y:x.top,w:x.width,h:x.height}:{x:le-29*G,y:Ee-29*G,w:58*G,h:58*G};else if(Z==="horizontal"){const C=Math.min(M*.5,240*G);me={x:-20*G,y:Ee-C/2,w:40*G,h:C}}else{const C=Math.min(T-48*G,345*G);me={x:le-C/2,y:M-20*G,w:C,h:40*G}}const ze={x:me.x/G,y:me.y/G,w:me.w/G,h:me.h/G},pe=Math.min(2,devicePixelRatio||1,Math.sqrt(Hn/(T*M))),We=Math.max(1,Math.round(T*pe)),je=Math.max(1,Math.round(M*pe)),Qe=C=>C.hasAttribute("data-glass-skip")||C===e,wt=(C,V)=>{const K=S[C];K.isConnected||document.body.appendChild(K),(K.width!==We||K.height!==je)&&(K.width=We,K.height=je);const oe=K.getContext("2d");return oe?(oe.setTransform(Y?-pe:pe,0,0,te?-pe:pe,Y?We:0,te?je:0),oe.globalAlpha=1,oe.fillStyle=So(document.body),oe.fillRect(0,0,T,M),Oa(oe,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:T,bottom:M},skip:Qe}),L.setScreen(K,fe,ye,H.blur,V),!0):!1};I.width=We,I.height=je,I.style.width=`${T}px`,I.style.height=`${M}px`,I.style.transform=Y||te?`scale(${Y?-1:1}, ${te?-1:1})`:"",L.clear();const lt=(C=0,V=0)=>{const K=ae.radius-Ma;if(K<=0)return"none";const oe=[],ge=($,ee)=>oe.push(`${($-C).toFixed(1)}px ${(ee-V).toFixed(1)}px`);for(const[$,ee]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])ge($*T,ee*M);const he=Math.cos(ae.tilt),Q=Math.sin(ae.tilt);for(let $=0;$<=56;$++){const ee=$/56*Math.PI*2,Se=((Math.cos(ee)>=0?ae.spine:-ae.spine)+K*Math.cos(ee))/ae.squash,Ve=K*Math.sin(ee),kt=(ae.ox+he*Se-Q*Ve)*G,At=(ae.oy+Q*Se+he*Ve)*G;ge(Y?T-kt:kt,te?M-At:At)}return`polygon(evenodd, ${oe.join(", ")})`},Rt=Ma+H.swell+12;let re="waiting";const de=performance.now();let Ue=0,Pe=0,De=0,dt=1,Je={gather:O,haze:j},ct=!1,ot=null,et=null;const Be=new Set,tt=()=>{for(const C of b.cut??[])C.style.clipPath=""},Ne=()=>{const C=!!ot&&!ae.hasCleared;ot?.skipTransition(),W?.end(),W=null,D(),C&&ct&&(ct=!1,wt(1,"content"))},xt=C=>{Ne(),C instanceof PointerEvent&&C.isPrimary&&C.button===0&&_o(C)},ut=()=>{ot=null,et?.cancel(),et=null,tt();for(const C of Sa)removeEventListener(C,xt,!0);y.removeAttribute("data-sweep"),Bo(Be),e?.removeAttribute("data-sweep-kept"),re==="run"&&Ne()},Xe=()=>{De=performance.now(),dt=Je.gather,re="run"},Et=C=>C.catch(()=>{}).then(()=>{Ne(),ct=!1,wt(0,"content"),requestAnimationFrame(Xe)}),vt=()=>{re="turn",W?.still(),wt(0,"content"),document.body.appendChild(I),Ta(Be),y.setAttribute("data-sweep",""),x&&e?.setAttribute("data-sweep-kept","");let C=Promise.resolve(),V=!1;const K=document.startViewTransition(async()=>{C=Promise.resolve().then(d),V=!await Promise.race([C.then(()=>!0,()=>!0),Wt(Fo).then(()=>!1)]),V||(ct=wt(1,"revealed"),Ta(Be))});ot=K,K.finished.catch(()=>{}).then(ut),K.ready.then(()=>{if(V){K.skipTransition(),Et(C);return}if(x)try{et=y.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),et.pause()}catch{}for(const oe of Sa)addEventListener(oe,xt,{capture:!0,passive:!0});Xe()},()=>{Et(C)})},bt=()=>{W?.end(),W=null,ne.end(),ot?.skipTransition(),tt(),L.lost||L.clear(),I.remove(),Bt=!1,D()};Promise.all([s,Wt(c.gather)]).then(se).then(()=>{Ue=performance.now(),Pe=Je.gather,re="snap"},bt);const Lt=x?Math.max(...[x.left,x.right].flatMap(C=>[x.top,x.bottom].map(V=>Math.hypot(C-(x.left+x.width/2),V-(x.top+x.height/2))))):0;return f.drive(()=>{if(!Bt)return!1;const C=performance.now();let{gather:V,haze:K}=Je;if(re==="waiting"||re==="snap"){const oe=_((C-de)/(c.gather+c.beat));if(V=O+Math.max(0,c.hold-O)*st(oe)*oe,K=j,re==="snap"){const ge=Math.max(c.strike,Pe),he=ge>0?c.snap*(1-Pe/ge):0,Q=he>0?_((C-Ue)/he):1;if(V=Pe+(ge-Pe)*Lo(Q),K=j+(1-j)*st(Q),Q>=1)return Je={gather:V,haze:K},W?.lean(V,K),ne.to(V),vt(),!0}}else if(re==="run"){if(L.lost)return bt(),!1;const oe=C-De,ge=_(oe/(xe*1e3)),he=Math.max(0,1-oe/Math.max(1,c.letGo))**2;if(V=dt*he,K=Math.min(1,dt)*he,ge>=1)return bt(),!1;if(Sn(ge,ze,fe,ye,H,null,ae),ot){if(ae.hasCleared)Ne();else if(b.cut){b.cut[0].style.clipPath=lt();const $=W?.canvas.getBoundingClientRect();b.cut[1].style.clipPath=$?lt($.left,$.top):""}et&&(et.currentTime=st(_((ae.radius*G-Lt-24)/(.3*M)))*1e3)}let Q=0;for(const $ of Oe)Cn($,ae,ze,H,Me),!(Me.a<=.002)&&(z.data[Q*3]=Me.x,z.data[Q*3+1]=Me.y,z.data[Q*3+2]=Math.floor($.size*10)+Math.min(Me.a,.999),Q++);z.count=Q,L.setSize(fe,ye),L.setBlur(H.blur),L.render(ae,H,Rn(ge*xe,fe,ye,0,H.rimPulse),z,{floor:0,gain:1,round:!0,same:!ct,release:ct?Rt:0})}return Je={gather:V,haze:K},W?.lean(V,K),ne.to(V),!0}),!0}const st=t=>t*t*(3-2*t),Lo=t=>1-(1-t)**3,Do=t=>{const e=t.replace("#",""),a=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(a>>16)/255,(a>>8&255)/255,(a&255)/255]},Wt=t=>new Promise(e=>setTimeout(e,t));function _o(t){const e=n=>{if(r(),n.target!==document.documentElement)return;const s=document.elementFromPoint(t.clientX,t.clientY);!(s instanceof HTMLElement)||s===document.documentElement||(n.stopImmediatePropagation(),s.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),s.click())},a=setTimeout(()=>r(),1500),r=()=>{clearTimeout(a),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function jn({zone:t,along:e,lag:a,center:r,sideways:n,far:s}){const l=a+t,u=Math.ceil((l+t+1.5*e)/4),w=u*4,f=document.createElement("canvas");f.width=n?u:96,f.height=n?96:u;const b=f.getContext("2d");if(!b)return null;const R=b.createImageData(f.width,f.height);for(let I=0;I<96;I++){const L=_(((I+.5)/96-r)/.5,-1,1),S=l-a*L*L;for(let y=0;y<u;y++){const T=_(((y+.5)*4-S+t)/(2*t)),M=s?u-1-y:y;R.data[(n?I*f.width+M:M*f.width+I)*4+3]=Math.round(255*T*T*(3-2*T))}}b.putImageData(R,0,0);const P=f.toDataURL("image/png"),D=new Image;return D.src=P,D.decode?.().catch(()=>{}),{url:P,length:w,crest:l,read:D}}let Bt=!1;const Jn=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,zo=(t,e,a,r)=>fn(t,{span:e??Math.min(innerWidth,innerHeight),keep:a,above:r,skip:a&&(n=>n===a)});function Uo(t,e,a,r){const n=a>0&&t instanceof HTMLElement?t:null;if(!n)return{to:c=>{},end:()=>{}};const s=n.getBoundingClientRect(),d={origin:n.style.transformOrigin,transform:n.style.transform};return n.style.transformOrigin=`${e.x-s.left}px ${e.y-s.top}px`,{to:c=>{n.style.transform=`scale(${(1/(1+a*we.pull*Math.max(0,c-r))).toFixed(4)})`},end:()=>{n.style.transformOrigin=d.origin,n.style.transform=d.transform}}}let yo=null;function dr({at:t,keep:e,under:a=e,span:r,above:n,tune:s,work:d,change:c,...l}){const u={...Co,...s},w=l.from??u.from,f=l.colors!==void 0?l.colors:u.colors,b=yo;yo=null;const R=Jn()&&!Bt?Wa():null,P=R&&u.look==="wave"?$n():null;if(R&&P)return Kn({point:t,keep:e,under:a,span:r,above:n,work:d,change:c,S:u,from:w,colors:f?.length?f:null,taken:b,engine:R,w:P});const D=R&&Wn();if(!R||!D)return b?.lean.end(),!1;Bt=!0;const I=e instanceof HTMLElement?e:null,L=I?.contains(document.activeElement)?document.activeElement:null;I&&(I.inert=!0);const{canvas:S,gl:y,at:T}=D,M=document.documentElement,N=innerWidth,W=innerHeight,O=Math.min(2,devicePixelRatio||1),j=b?.lean.canvas.isConnected?b:null;let ne=j?j.lean:zo(t,r,e,n);const se=j?.gather??0,J=j?.haze??0,Z=Uo(e,t,u.sink,se),Y=()=>u.beat>0?Wt(u.beat):void 0,te=f?.length?f:null,G=w==="center",fe=w==="left"||w==="right",ye=w==="bottom"||w==="right",H=u.wake>0&&!!te,Ie=Math.max(.2,u.linger),xe=H?Ie:Math.max(.2,Math.sqrt(4.6/u.tight)),Oe=Math.hypot(Math.max(t.x,N-t.x),Math.max(t.y,W-t.y))/W,z=G?{start:0,end:Oe+xe}:{start:-.2,end:1+xe+u.curve},ae=_(fe?t.y/W:t.x/N),Me=(C,V)=>{const K=ye?1-V:V;return fe?[K*N,C*W]:[C*N,K*W]},x=(C,V=0,K=0)=>{const oe=z.start+(z.end-z.start)*C,ge=[],he=(Q,$)=>ge.push(`${(Q-V).toFixed(1)}px ${($-K).toFixed(1)}px`);if(G){const Q=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(const[$,ee]of Q)he($*N,ee*W);for(let $=0;$<=48;$++){const ee=$/48*Math.PI*2;he(t.x+Math.cos(ee)*oe*W,t.y+Math.sin(ee)*oe*W)}return`polygon(evenodd, ${ge.join(", ")})`}for(let Q=0;Q<=32;Q++){const $=-.02+1.04*Q/32,ee=_(($-ae)/.5,-1,1);he(...Me($,oe-u.curve*ee*ee))}return he(...Me(1.02,oe+3)),he(...Me(-.02,oe+3)),`polygon(${ge.join(", ")})`},le=fe?N:W,Ee=G?0:Math.max(0,u.soft)*.5*le/Math.sqrt(u.tight),me=Ee>0?jn({zone:Ee,along:le,lag:u.curve*le,center:ae,sideways:fe,far:ye}):null,ze=((G?Oe:1+u.curve+Ee/le)-z.start)/(z.end-z.start);S.width=Math.round(N*O),S.height=Math.round(W*O),S.style.width=`${N}px`,S.style.height=`${W}px`,y.viewport(0,0,S.width,S.height),y.uniform2f(T.uRes,S.width,S.height),y.uniform1f(T.uTight,u.tight),y.uniform2f(T.uTravel,z.start,z.end),y.uniform1f(T.uHue,D.hue),y.uniform1f(T.uBrightness,M.getAttribute("data-theme")==="dark"?u.dim:u.brightness),y.uniform1f(T.uSwell,u.swell),y.uniform1f(T.uCurve,u.curve),y.uniform1f(T.uCenter,ae),y.uniform1f(T.uFrom,Un.indexOf(w)),y.uniform2f(T.uOrigin,t.x*O,t.y*O),y.uniform1f(T.uEdge,u.edge*O),y.uniform1f(T.uTones,u.tones),y.uniform1f(T.uWake,u.wake*O),y.uniform1f(T.uLine,Math.max(.5,u.line)*O),y.uniform1f(T.uDots,u.dots),y.uniform1f(T.uDpr,O),y.uniform1f(T.uLinger,Ie);const pe=G&&a?a.getBoundingClientRect():null,We=()=>{const C=a?.isConnected?a.getBoundingClientRect():null;if(!a||!C||C.width<=0)return;const V=Math.min(C.width/2,C.height/2,parseFloat(getComputedStyle(a).borderTopLeftRadius)||0);y.uniform4f(T.uUnder,(C.left+C.width/2)*O,(C.top+C.height/2)*O,C.width/2*O,C.height/2*O),y.uniform1f(T.uUnderR,V*O)};y.uniform4f(T.uUnder,0,0,0,0),pe&&We();const je=pe?Math.max(Math.hypot(pe.left-t.x,pe.top-t.y),Math.hypot(pe.right-t.x,pe.top-t.y),Math.hypot(pe.left-t.x,pe.bottom-t.y),Math.hypot(pe.right-t.x,pe.bottom-t.y)):0,Qe=[(je+24)/(z.end*W),(je+24)/(z.end*W)+.3/z.end].map(C=>_(C,0,.98)),wt=C=>1-st(_((C-Qe[0])/Math.max(.001,Qe[1]-Qe[0])));if(y.uniform1f(T.uStops,te?1:0),te)for(let C=0;C<4;C++)y.uniform3f(T[`uC${C}`],...Do(te[C%te.length]));const{a:lt,b:Rt,c:re,d:de}=u.palette;y.uniform3f(T.uPalA,lt[0],lt[1],lt[2]),y.uniform3f(T.uPalB,Rt[0],Rt[1],Rt[2]),y.uniform3f(T.uPalC,re[0],re[1],re[2]),y.uniform3f(T.uPalD,de[0],de[1],de[2]),y.clearColor(0,0,0,0),y.clear(y.COLOR_BUFFER_BIT),document.body.appendChild(S);const Ue=u.hold>=u.strike;let Pe="waiting";const De=performance.now();let dt=0,Je=0,ct=0,ot=1,et=1,Be={gather:se,haze:J,progress:0,strength:0},tt=null,Ne=[];const xt=new Set,ut=()=>{tt?.skipTransition(),ne?.end(),ne=null},Xe=C=>{ut(),C instanceof PointerEvent&&C.isPrimary&&C.button===0&&_o(C)},Et=()=>{tt=null;for(const C of Ne)C.cancel();Ne=[];for(const C of Sa)removeEventListener(C,Xe,!0);M.removeAttribute("data-sweep"),Bo(xt),e?.removeAttribute("data-sweep-kept"),Pe==="run"&&ut()},vt=()=>{ct=performance.now(),ot=Be.strength,et=Be.gather,Pe="run"},bt=()=>{Pe="turn",ne?.still(),Ta(xt),M.setAttribute("data-sweep",""),pe&&e?.setAttribute("data-sweep-kept","");let C=Promise.resolve(),V=!1;const K=document.startViewTransition(async()=>{C=Promise.resolve().then(c),V=!await Promise.race([C.then(()=>!0,()=>!0),Wt(Fo).then(()=>!1)]),V||Ta(xt)});tt=K,K.finished.catch(()=>{}).then(Et),K.ready.then(()=>{if(V){K.skipTransition(),C.catch(()=>{}).then(()=>{ut(),requestAnimationFrame(vt)});return}const oe=($,ee=0,Se=0)=>{try{const Ve=M.animate({clipPath:[x(0,ee,Se),x(1,ee,Se)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:$});Ve.pause(),Ne.push(Ve)}catch{}},ge=($,ee=0,Se=0)=>{if(!me)return!1;try{const Ve=Xt=>{const oa=(z.start+(z.end-z.start)*Xt)*le-me.crest,na=ye?le-oa-me.length:oa;return fe?`${(na-ee).toFixed(1)}px ${-Se}px`:`${-ee}px ${(na-Se).toFixed(1)}px`},kt=fe?`${me.length}px ${W}px`:`${N}px ${me.length}px`,At=`url("${me.url}")`,aa=M.animate({maskImage:[At,At],maskSize:[kt,kt],maskRepeat:["no-repeat","no-repeat"],maskPosition:[Ve(0),Ve(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:$});return aa.pause(),Ne.push(aa),!0}catch{return!1}},he=($,ee=0,Se=0)=>{ge($,ee,Se)||oe($,ee,Se)};he("::view-transition-old(root)");const Q=ne?.canvas.getBoundingClientRect();if(Q&&he("::view-transition-new(sweep-lean)",Q.left,Q.top),pe)try{const $=M.animate({opacity:[1,1,0,0],offset:[0,Qe[0],Qe[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});$.pause(),Ne.push($)}catch{}for(const $ of Sa)addEventListener($,Xe,{capture:!0,passive:!0});vt()},()=>C.catch(()=>{}).then(()=>{ut(),vt()}))},Lt=()=>{ne?.end(),ne=null,Z.end(),tt?.skipTransition(),S.remove(),Bt=!1,I&&(I.inert=!1,L?.isConnected&&document.activeElement===document.body&&L.focus({preventScroll:!0}))};return Promise.all([d,Wt(u.gather)]).then(Y).then(()=>{dt=performance.now(),Je=Be.gather,Pe="snap"},Lt),R.drive(()=>{if(!Bt)return!1;const C=performance.now();let{gather:V,haze:K,progress:oe,strength:ge}=Be,he={along:0,ring:0};if(Pe==="waiting"||Pe==="snap"){const Q=_((C-De)/(u.gather+u.beat));if(V=se+Math.max(0,u.hold-se)*st(Q)*Q,K=Ue?Math.max(J,Math.min(1,V)):J,ge=(Ue?1:.55)*st(Q),oe=u.peek*st(Q),Pe==="snap"){const $=Math.max(u.strike,Je),ee=$>0?u.snap*(1-Je/$):0,Se=ee>0?_((C-dt)/ee):1;V=Je+($-Je)*Lo(Se),K=J+(1-J)*st(Se),ge=Math.max(ge,st(Se)),Se>=1&&bt()}}else if(Pe==="run"){const Q=C-ct,$=_(Q/u.run),ee=Math.max(0,1-Q/u.release)**2;V=et*ee,K=Math.min(1,et)*ee;const Se=u.rippleRun>0?_(Q/u.rippleRun):1;he={along:we.peek+(1-we.peek)*(1-(1-Se)**2.4),ring:u.ripple*(1-Se)**1.2*st(_(Q/u.ramp))},oe=u.peek+(1-u.peek)*(1-(1-$)**2.4),ge=(H?1-st(_(($-.7)/.3)):(1-$)**1.2)*(ot+(1-ot)*st(_(Q/u.ramp)));for(const Ve of Ne)Ve.currentTime=_(oe)*1e3;if(tt&&oe>=ze&&ut(),$>=1)return Lt(),!1}return Be={gather:V,haze:K,progress:oe,strength:ge},ne?.lean(V,K),Z.to(V),ne?.ripple(he.along,he.ring),y.uniform1f(T.uTime,(C-D.born)/1e3),y.uniform1f(T.uProgress,oe),y.uniform1f(T.uAlpha,_(ge*u.alpha,0,1.5)),y.uniform1f(T.uUnderA,Pe==="run"?wt(oe):1),y.uniform1f(T.uDusk,_(u.dusk)*_(V)),pe&&We(),y.clear(y.COLOR_BUFFER_BIT),y.drawArrays(y.TRIANGLE_STRIP,0,4),!0}),!0}function fr(t,e=Co.from){const a=t.getBoundingClientRect(),r=e==="center"&&t.matches('[role="slider"]'),n={x:r?a.right-a.height/2:a.left+a.width/2,y:a.top+a.height/2};let s=0;for(const w of document.querySelectorAll("[data-sweep-above]"))s=Math.max(s,w.getBoundingClientRect().bottom);const d=s<n.y?s:0,c=e==="top"?{x:n.x,y:d}:e==="bottom"?{x:n.x,y:innerHeight}:e==="left"?{x:0,y:n.y}:e==="right"?{x:innerWidth,y:n.y}:n,l=e==="center"&&s<n.y?(n.y-s)/we.reach:1/0,u=r&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:c,keep:t.closest("[data-sweep-keep]")??t,under:u,span:Math.min(innerWidth,innerHeight,l),above:d,from:e}}export{tr as B,on as D,ir as G,Ba as H,ht as L,sr as M,Ae as P,ar as Q,er as S,rr as T,Zn as a,Kt as b,_ as c,Oa as d,ga as e,en as f,Wa as g,fr as h,dr as i,lr as j,uo as k,ea as l,cr as m,Qt as n,or as o,Qn as p,Ua as q,ur as r,So as s,nr as t,dn as u,hr as v,we as w};
