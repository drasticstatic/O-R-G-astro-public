var e={night:{mode:0,base:`#100e1c`,inks:[`#8b6cf6`,`#e26db1`,`#4fd1c5`,`#e9be72`],scale:.5},prism:{mode:1,base:`#f5f3fa`,inks:[`#ffb3c7`,`#ffd9a0`,`#a8e3f5`,`#c9b8ff`],scale:.5},stone:{mode:2,base:`#ecebe6`,inks:[`#22408a`,`#a07a2c`,`#4d5566`,`#f7f6f2`],scale:.8}},t={still:0,gentle:.28,vivid:.75};function n(e){let t=parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}var r=()=>{let e=document.documentElement.dataset;return{theme:e.theme??`night`,motion:e.motion??`gentle`}},i=document.getElementById(`marble`);i instanceof HTMLCanvasElement&&function(i){let a=i.getContext(`webgl`,{antialias:!1});if(!a){i.dataset.fallback=`true`;return}let o=(e,t)=>{let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n},s=a.createProgram();if(a.attachShader(s,o(a.VERTEX_SHADER,`attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}`)),a.attachShader(s,o(a.FRAGMENT_SHADER,`precision highp float;
uniform vec2 u_res;uniform float u_time;uniform vec2 u_mouse;uniform float u_stir;uniform float u_mode;
uniform vec3 u_base;uniform vec3 u_ink0;uniform vec3 u_ink1;uniform vec3 u_ink2;uniform vec3 u_ink3;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.0-2.0*f);
return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),u.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),u.x),u.y);}
float fbm(vec2 p){float v=0.0,a=0.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);
for(int i=0;i<5;i++){v+=a*noise(p);p=m*p;a*=0.5;}return v;}
vec3 ramp(float t){t=fract(t)*4.0;
if(t<1.0)return mix(u_ink0,u_ink1,smoothstep(0.0,1.0,t));
if(t<2.0)return mix(u_ink1,u_ink2,smoothstep(1.0,2.0,t));
if(t<3.0)return mix(u_ink2,u_ink3,smoothstep(2.0,3.0,t));
return mix(u_ink3,u_ink0,smoothstep(3.0,4.0,t));}
void main(){
vec2 uv=gl_FragCoord.xy/u_res;float asp=u_res.x/u_res.y;
vec2 p=vec2(uv.x*asp,uv.y)*2.2;vec2 m=vec2(u_mouse.x*asp,u_mouse.y)*2.2;
vec2 d=p-m;float sw=u_stir*2.6*exp(-dot(d,d)*2.4);float c=cos(sw),s=sin(sw);
p=m+mat2(c,-s,s,c)*d;float t=u_time;
vec2 q=vec2(fbm(p+vec2(0.0,0.07*t)),fbm(p+vec2(5.2,1.3)-0.05*t));
vec2 r=vec2(fbm(p+3.5*q+vec2(1.7,9.2)+0.12*t),fbm(p+3.5*q+vec2(8.3,2.8)-0.1*t));
float f=fbm(p+3.0*r);float bands=0.5+0.5*sin(f*14.0+r.x*6.0);
vec3 ink=ramp(f*1.3+r.y*0.8+q.x*0.4);vec3 col;
if(u_mode<0.5){float glow=pow(bands,6.0)*0.9+pow(f,3.0)*0.4;col=u_base+ink*glow+ink*0.06;}
else if(u_mode<1.5){col=mix(u_base,ink,0.5+0.38*bands);col=mix(col,vec3(1.0),0.18*pow(bands,4.0));}
else{float w=abs(sin(f*6.0+r.x*2.5));
float broad=1.0-smoothstep(0.0,0.28,w);float vein=1.0-smoothstep(0.0,0.045,w);
float fine=1.0-smoothstep(0.0,0.03,abs(sin(f*17.0+q.y*4.0)));
col=u_base-0.07*fbm(p*1.5+r);col=mix(col,mix(u_base,u_ink2,0.4),broad*0.4);
col=mix(col,u_ink0,vein*0.7);col=mix(col,u_ink1,fine*0.55*smoothstep(0.45,0.65,q.x));}
gl_FragColor=vec4(col,1.0);}`)),a.linkProgram(s),!a.getProgramParameter(s,a.LINK_STATUS)){i.dataset.fallback=`true`;return}a.useProgram(s),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);let c=a.getAttribLocation(s,`a`);a.enableVertexAttribArray(c),a.vertexAttribPointer(c,2,a.FLOAT,!1,0,0);let l=e=>a.getUniformLocation(s,e),u={res:l(`u_res`),time:l(`u_time`),mouse:l(`u_mouse`),stir:l(`u_stir`),mode:l(`u_mode`),base:l(`u_base`),ink0:l(`u_ink0`),ink1:l(`u_ink1`),ink2:l(`u_ink2`),ink3:l(`u_ink3`)},d=i.parentElement??i,f=7.3,p=0,m={x:.62,y:.5,tx:.62,ty:.5},h=!0,g=0,_=performance.now(),v=()=>e[r().theme]??e.night,y=()=>{let e=v();i.width=Math.round(Math.min(1400,Math.max(1,i.clientWidth))*e.scale),i.height=Math.round(Math.max(1,i.clientHeight)*e.scale),a.viewport(0,0,i.width,i.height)},b=()=>{let e=v();a.uniform2f(u.res,i.width,i.height),a.uniform1f(u.time,f),a.uniform2f(u.mouse,m.x,m.y),a.uniform1f(u.stir,p),a.uniform1f(u.mode,e.mode),a.uniform3fv(u.base,n(e.base)),a.uniform3fv(u.ink0,n(e.inks[0])),a.uniform3fv(u.ink1,n(e.inks[1])),a.uniform3fv(u.ink2,n(e.inks[2])),a.uniform3fv(u.ink3,n(e.inks[3])),a.drawArrays(a.TRIANGLES,0,3)},x=e=>{g=0;let n=Math.min(.05,(e-_)/1e3);_=e;let i=t[r().motion]??0;f+=n*i,m.x+=(m.tx-m.x)*.12,m.y+=(m.ty-m.y)*.12,p*=.965,b(),h&&!document.hidden&&(i>0||p>.002)&&(g=requestAnimationFrame(x))},S=()=>{!g&&h&&!document.hidden&&(_=performance.now(),g=requestAnimationFrame(x))};d.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`||document.documentElement.dataset.cursor===`off`)return;let t=i.getBoundingClientRect(),n=(e.clientX-t.left)/t.width,r=1-(e.clientY-t.top)/t.height;p=Math.min(1,p+Math.hypot(n-m.tx,r-m.ty)*2.2),m.tx=n,m.ty=r,S()}),new IntersectionObserver(([e])=>{h=e.isIntersecting,S()}).observe(i),new ResizeObserver(()=>{y(),b()}).observe(i),new MutationObserver(()=>{y(),b(),S()}).observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`,`data-motion`]}),document.addEventListener(`visibilitychange`,S),y(),b(),S()}(i);