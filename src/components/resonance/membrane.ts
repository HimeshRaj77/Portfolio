/* The Resonance: 620 metal threads drawn live in WebGL2.
   Same height functions, camera, lights and lens as the Blender scene behind /film/resonance.mp4,
   plus three live forces: scroll speed (kick), pointer pressure and strikes. */

export type Figure = "hero" | "erp" | "loan" | "speech" | "sentinel" | "atithi" | "rest";

export type DrawState = {
  a: Figure;
  b?: Figure;
  mix?: number;
  ta?: number;
  tb?: number;
  kick?: number;
  idle?: number;
  time?: number;
  dt?: number;
  amp?: number;
  open?: number;
  quiet?: number;
};

export type Membrane = {
  tier: number;
  auto: boolean;
  strike(clientX: number, clientY: number, strength?: number): void;
  point(clientX: number, clientY: number): void;
  leave(): void;
  pluck(strength?: number): void;
  draw(state: DrawState): void;
  dispose(): void;
};

type Vec3 = [number, number, number];
type Camera = { C: Vec3; F: Vec3; R: Vec3; U: Vec3; lens: number; rot: number; mob: number };
type Program = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };

const FIG: Record<Figure, number> = { hero: 0, erp: 1, loan: 2, speech: 3, sentinel: 4, atithi: 5, rest: 6 };
// rotation, elevation, lens, target y, focus y, slope gain
const STAGE: Record<Figure, number[]> = {
  hero: [24, 25, 58, .6, 1.2, 1.5], erp: [-20, 30, 60, .6, 1, 1.7], loan: [0, 30, 58, .5, .6, 1.3], speech: [22, 26, 58, .6, 1, 1.25],
  sentinel: [-18, 30, 58, .6, 1, 1.1], atithi: [16, 30, 54, .6, 1, 1.7], rest: [4, 25, 60, .8, 4.35, 1],
};
const WALLS: Partial<Record<Figure, number[]>> = { loan: [0], atithi: [-3.3, .1, 3.5] };
const TIERS = [[620, 620], [440, 460], [300, 320]];
const MAXP = 6, DIST = 15;

const VERT = `#version 300 es
precision highp float; precision highp int;
uniform vec2 uRes; uniform int uA,uB,uN,uSeg,uCount,uLit; uniform float uMix,uTA,uTB,uIdle,uKick,uTime,uAmp,uPluck,uMob,uOpen,uQuiet;
uniform float uRot,uLens,uGain,uFocus; uniform vec3 uCam,uF,uR,uU; uniform vec4 uP[${MAXP}]; uniform vec3 uPtr; uniform vec4 uWall;
out vec3 vC; out float vE; out float vPeak; out float vSoft;
const float PI2=6.2831853;
const vec3 GROUND=vec3(.00335,.00857,.00651),PATINA=vec3(.0482,.1946,.1329),MINT=vec3(.2918,.7454,.5149),COPPER=vec3(.5841,.2232,.0953),GLINT=vec3(1.,.7682,.5647);
float hsh(float i,float s){ return fract(sin(mod(i*127.1+s*311.7,PI2))*43758.5453); }
float ss(float a,float b,float x){ float u=clamp((x-a)/(b-a),0.,1.); return u*u*(3.-2.*u); }
float pulse(float d,float w){ float q=(abs(d)-2.1*w)/w; return exp(-d*d/(w*w))-.32*exp(-q*q); }
float fig(int f,vec2 q,float t){
  float x=q.x,y=q.y,p=PI2*t+uIdle;
  if(f==0){ float wx=x+.55*sin(.55*y+p*.5),wy=y+.5*sin(.5*x-p*.4+1.);
    float z=.26*sin(1.15*wx+.75*wy-p)+.17*sin(-.9*wx+1.7*wy+p*1.3+1.2)+.10*sin(2.3*wx+1.2*wy-p*1.7+2.6);
    float r=length(q-vec2(2.2,1.6)); z+=.20*sin(3.1*r-p*2.)*exp(-r*.42); return z*(.72+.28*sin(.35*x-.3*y+p*.6)); }
  if(f==1){ float r=length(q-vec2(1.5,1.3)),R=1.2+7.*t;
    return .17*cos(5.2*r-9.*t-uIdle*1.6)*exp(-r*.24)*(1.-ss(R-.6,R+.6,r))*ss(0.,.5,r+.25)-.42*exp(-(r/.34)*(r/.34)); }
  if(f==2){ float s=1.-ss(-.42,-.02,x); if(s<=0.) return 0.;
    float z=.19*sin(1.7*x+1.3*y-p)+.14*sin(-2.4*x+1.9*y+p*1.4+1.)+.08*sin(3.6*x+2.6*y+2.-p)+.035*sin(4.6*x-4.*y+p);
    return s*z*(.75+.5*sin(.8*y+1.1*x+.6)); }
  if(f==3){ float sep=3.6*pow(max(1.-t,0.),1.2),c=x-.10*y-.6+.12*sin(uIdle*.7);
    return .52*pulse(c-sep*.35,.42)+.34*(1.-ss(.8,1.,t))*pulse(c+sep*.65,.42); }
  if(f==4){ float z=-.10,j0=floor((y-.5)/1.9+.5);
    for(int a=-1;a<=1;a++){ float j=j0+float(a),off=mod(j,2.)>.5?1.15:0.,i=floor((x-off)/2.3+.5);
      for(int b=-1;b<=1;b++) z+=.62*exp(-length(q-vec2((i+float(b))*2.3+off,j*1.9+.5))/.36); }
    return z+((1.-ss(0.,.85,t))*.16+.012)*sin(3.*x+2.2*y-p); }
  if(f==5){ float z=0.;
    for(int k=0;k<4;k++){ float a=k==0?-99.:k==1?-3.3:k==2?.1:3.5,b=k==0?-3.3:k==1?.1:k==2?3.5:99.;
      vec3 c=k==0?vec3(-5.,.8,4.2):k==1?vec3(-1.6,2.,6.4):k==2?vec3(1.8,.4,3.4):vec3(5.4,2.,5.);
      float w=ss(0.,.8,x-a)*ss(0.,.8,b-x),r=length(q-c.xy); z+=w*.14*cos(c.z*r-p*(1.+.3*float(k)))*exp(-r*.22); }
    return z; }
  return .035*sin(.7*x+1.1*y+uIdle*.4)+.02*sin(1.3*x-.8*y+1.-uIdle*.3);
}
float H(vec2 q){
  float z=(1.-uMix)*fig(uA,q,uTA); if(uMix>0.) z+=uMix*fig(uB,q,uTB);
  z*=uAmp;
  for(int k=0;k<uCount;k++){ float r=length(q-uP[k].xy),a=uP[k].z,fr=4.2*a;
    z+=uP[k].w*cos(5.4*r-13.*a)*exp(-r*.30-a*1.25)*(1.-ss(fr-.7,fr+.3,r)); }
  float d=length(q-uPtr.xy)/.75; return z-uPtr.z*exp(-d*d);
}
float mk(int f,float u,float v){
  float top=1.-ss(.80,1.02,v),m;
  if(uMob>.5) m=.01+.99*pow(ss(.46,.74,v),1.2);
  else if(f==0) m=.08+.92*ss(.26,.60,v);
  else if(f==3||f==4||f==5) m=.012+.988*pow(ss(.36,.66,v),1.4);
  else if(f==1) m=.05+.95*ss(.30,.62,v);
  else if(f==2) m=u<.5?.35+.65*ss(0.,.35,v):.30+.35*ss(.35,.8,v);
  else m=.08+.92*ss(.45,.80,v);
  return m*top*ss(0.,.14,v);
}
vec3 n0; vec3 V0;
float sp(vec3 n,vec3 l,float p){ return pow(clamp(dot(n,normalize(normalize(l)+V0)),0.,1.),p); }
float lift(vec3 l,float p,float k,float F){
  vec3 m=vec3(-l.x,l.yz); float q=mix(sp(n0,l,p),sp(n0,m,p),F),b=mix(sp(vec3(0,0,1),l,p),sp(vec3(0,0,1),m,p),F); return clamp(q-k*b,0.,1.); }
void main(){
  bool wall=uWall.w>.5; float fi=float(uN-1-gl_InstanceID); int seg=gl_VertexID/2; float side=float(gl_VertexID%2)*2.-1.;
  float s=float(seg)/float(uSeg),pitch=24.8/float(uN),x,y,z,zx=0.,zy=0.,R; vec3 C=GROUND; bool lit=!wall&&int(fi)==uLit;
  if(wall){ x=uWall.x; y=mix(-9.,12.,s); z=.02; R=.013; }
  else{
    y=(fi-float(uN)*.5)*pitch+(hsh(fi,5.)-.5)*pitch*.7; x=mix(-11.5,11.5,s)+(hsh(fi,3.)-.5)*.02;
    const float e=.012; float jit=1.+.10*(hsh(fi,2.)-.5); vec2 q=vec2(x,y);
    float h=H(q); zx=(H(q+vec2(e,0.))-h)/e; zy=(H(q+vec2(0.,e))-h)/e; z=h*jit;
    // scroll speed knocks the threads out of step with one another
    float ph=PI2*hsh(fi,12.),k1=2.2+1.6*hsh(fi,11.),w1=uTime*(7.+5.*hsh(fi,9.)),am=uKick*.055;
    z+=am*sin(x*k1+ph-w1); zx+=am*k1*cos(x*k1+ph-w1);
    z+=.0022*sin(x*(9.+5.*hsh(fi,11.))+ph);
    if(lit){ float g=exp(-pow((x-.6)/3.4,2.)); z+=uWall.z*g*(.42+(.30*cos(uTime*1.1)*.35+uPluck*cos(uTime*17.))*sin(2.1*(x-.6)+.8)); }
    R=(.0034+.0048*hsh(fi,4.))*mix(1.,pitch/.04,.8);
  }
  float ca=cos(uRot),sa=sin(uRot); vec3 P=vec3(x*ca-y*sa,x*sa+y*ca,z),T=wall?vec3(-sa,ca,0.):vec3(ca,sa,zx);
  float K=uLens/36.*max(uRes.x,uRes.y); vec3 d=P-uCam; float dz=dot(d,uF); vec2 sc=vec2(dot(d,uR),dot(d,uU))/dz*K;
  vec3 d2=d+T*.01; vec2 sc2=vec2(dot(d2,uR),dot(d2,uU))/dot(d2,uF)*K; vec2 tn=sc2-sc; tn/=max(length(tn),1e-5);
  vec2 uv=.5+sc/uRes; uv.y+=.14*uMob; float px=K/dz;
  vec2 mv=vec2(uv.x,uv.y-uQuiet);  // uQuiet raises the dark area behind taller text
  float mA=mk(uA,mv.x,mv.y),mask=uMix>0.?mix(mA,mk(uB,mv.x,mv.y),uMix):mA;
  mask=mix(mask,(1.-ss(.86,1.06,uv.y))*ss(-.04,.2,uv.y),uOpen);  // between chapters the light fills the frame
  mask*=1.-.42*uMob*ss(.78,.88,uv.y);  // keeps the nav readable on phones
  if(wall){
    float b=(uMob>.5?ss(.46,.74,mv.y):uWall.y<1.5?ss(.02,.45,mv.y):ss(.36,.62,mv.y))*(1.-ss(.82,1.02,uv.y))*uWall.z;
    b*=.45+.75*exp(-pow((uv.y-.62)/.22,2.)); C=GROUND+b*(COPPER*.8+GLINT*.5); vPeak=ss(0.,.05,b);
  } else {
    float sx=zx*ca-zy*sa,sy=zx*sa+zy*ca; n0=normalize(vec3(-sx*uGain,-sy*uGain,1.)); V0=normalize(-d);
    float F=(uA==3?1.-uMix:0.)+(uB==3?uMix:0.);
    float warm=lift(vec3(.55,.75,.50),46.,.85,F),hot=lift(vec3(.55,.75,.50),220.,1.,F)*.85,cool=lift(vec3(-.85,.45,.42),30.,.45,F);
    float var=.55+.9*pow(hsh(fi,7.),2.),pat=.5+.5*sin(x*.9+PI2*hsh(fi,8.)+y*.6);
    vec3 c=PATINA*.16*(.6+.8*pat)+warm*COPPER*.95+hot*GLINT*1.25+cool*(PATINA*.75+MINT*.12);
    C=GROUND+c*var*mask*(1.+.35*uKick); vPeak=1.;
    if(lit){ float g=exp(-pow((x-.6)/4.2,2.))*uWall.z; C=mix(C,MINT*1.05,g); R=mix(R,.0125,g); }
  }
  // thin lens: blur radius from distance to the focal plane, spread over the ribbon width
  float rp=R*px,coc=.5*(uLens*.001/.30)*abs(dz-uFocus)/uFocus*px; if(lit||wall) coc*=.5;
  float hw=sqrt(rp*rp+coc*coc)+.7; vPeak*=min(1.,1.75*rp/hw); vSoft=clamp(coc/(rp+.5),0.,1.);
  vec2 off=vec2(-tn.y,tn.x)*side*hw; vE=side; vC=C;
  vec2 ndc=(uv+off/uRes)*2.-1.; gl_Position=dz<1.?vec4(2.,2.,2.,1.):vec4(ndc,0.,1.);
}`;
const FRAG = `#version 300 es
precision highp float; in vec3 vC; in float vE,vPeak,vSoft; out vec4 o;
void main(){ float e=vE*vE,a=vPeak*mix(1.-smoothstep(.35,1.,e),exp(-3.2*e)*(1.-e),vSoft); o=vec4(vC*a,a); }`;
const POSTV = `#version 300 es
out vec2 uv; void main(){ uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.); gl_Position=vec4(uv*2.-1.,0.,1.); }`;
const POSTF = `#version 300 es
precision highp float; in vec2 uv; uniform sampler2D uT; uniform float uTime; out vec4 o;
float h(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
void main(){ vec3 c=texture(uT,uv).rgb; c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
  float g=h(gl_FragCoord.xy+floor(uTime*24.)*vec2(5.6,3.1)); o=vec4(c+(g-.5)*.018,1.); }`;

function program(gl: WebGL2RenderingContext, v: string, f: string): Program {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as [number, string][]) {
    const sh = gl.createShader(t)!; gl.shaderSource(sh, s); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? "Shader failed");
    gl.attachShader(p, sh);
  }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "Program failed");
  const u: Program["u"] = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i)!.name; u[a.replace('[0]', '')] = gl.getUniformLocation(p, a); }
  return { p, u };
}

export function createMembrane(canvas: HTMLCanvasElement): Membrane | null {
  const context = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!context) return null;
  const gl: WebGL2RenderingContext = context;
  let main: Program, post: Program, vao: WebGLVertexArrayObject | null, msaa: WebGLRenderbuffer | null = null, tex: WebGLTexture | null = null, fbA: WebGLFramebuffer | null = null, fbB: WebGLFramebuffer | null = null, W = 0, Hh = 0, tier = 0;
  const strikes: { x: number; y: number; a: number; k: number }[] = []; const ptr = { x: 0, y: 0, z: 0, want: 0, tx: 0, ty: 0 };
  let cam: Camera | null = null, pluck = 0, slow = 0, frames = 0;

  function init() {
    main = program(gl, VERT, FRAG); post = program(gl, POSTV, POSTF); vao = gl.createVertexArray(); W = 0; msaa = tex = fbA = fbB = null;
  }
  function resize() {
    const cw = canvas.clientWidth, ch = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt([5.2e6, 2.6e6, 1.3e6][tier] / Math.max(cw * ch, 1)));
    const w = Math.max(2, Math.round(cw * dpr)), h = Math.max(2, Math.round(ch * dpr));
    if (w === W && h === Hh) return;
    W = canvas.width = w; Hh = canvas.height = h;
    for (const f of [fbA, fbB]) if (f) gl.deleteFramebuffer(f);
    if (msaa) gl.deleteRenderbuffer(msaa); if (tex) gl.deleteTexture(tex);
    msaa = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, msaa);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, Math.min(tier ? 2 : 4, gl.getParameter(gl.MAX_SAMPLES)), gl.SRGB8_ALPHA8, w, h);
    fbA = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbA); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, msaa);
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.SRGB8_ALPHA8, w, h);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    fbB = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbB); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  }
  // client point -> position on the resting membrane, in thread space
  function ground(cx: number, cy: number): [number, number] | null {
    if (!cam) return null; const view = cam;
    const K = view.lens / 36 * Math.max(W, Hh), r = canvas.getBoundingClientRect();
    const sx = ((cx - r.left) / r.width - .5) * W / K, sy = (.5 - (cy - r.top) / r.height - .14 * view.mob) * Hh / K;
    const d = [0, 1, 2].map((i) => view.F[i] + sx * view.R[i] + sy * view.U[i]);
    if (d[2] > -.02) return null;
    const t = -view.C[2] / d[2], wx = view.C[0] + d[0] * t, wy = view.C[1] + d[1] * t, c = Math.cos(view.rot), s = Math.sin(view.rot);
    return t > 60 ? null : [wx * c + wy * s, -wx * s + wy * c];
  }
  const lost = (e: Event) => e.preventDefault();
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', init);
  init();

  return {
    get tier() { return tier; }, set tier(v) { tier = v; }, auto: true,
    dispose() { canvas.removeEventListener('webglcontextlost', lost); canvas.removeEventListener('webglcontextrestored', init); },
    strike(cx, cy, k = .2) { const g = ground(cx, cy); if (!g) return; strikes.unshift({ x: g[0], y: g[1], a: 0, k }); strikes.length = Math.min(strikes.length, MAXP); },
    point(cx, cy) { const g = ground(cx, cy); if (!g) { ptr.want = 0; return; } ptr.tx = g[0]; ptr.ty = g[1]; ptr.want = .17; },
    leave() { ptr.want = 0; },
    pluck(k = .5) { pluck = k; },
    draw({ a, b, mix = 0, ta = 0, tb = 0, kick = 0, idle = 0, time = 0, dt = .016, amp = 1, open = 0, quiet = 0 }) {
      if (gl.isContextLost()) return;
      resize();
      const [N, SEG] = TIERS[tier], m = b ? mix : 0, A = STAGE[a], B = STAGE[b || a], q = A.map((v, i) => v + (B[i] - v) * m);
      const [rot, elv, lens, ty, fy, gain] = q, el = elv * Math.PI / 180, mob = Hh > W ? 1 : 0;
      const C: Vec3 = [0, ty - DIST * Math.cos(el), DIST * Math.sin(el)], F: Vec3 = [0, Math.cos(el), -Math.sin(el)], R: Vec3 = [1, 0, 0], U: Vec3 = [0, Math.sin(el), Math.cos(el)];
      cam = { C, F, R, U, lens, rot: rot * Math.PI / 180, mob };
      const f = 1 - Math.exp(-dt * 7); ptr.x += (ptr.tx - ptr.x) * f; ptr.y += (ptr.ty - ptr.y) * f; ptr.z += (ptr.want - ptr.z) * (1 - Math.exp(-dt * 4));
      for (const s of strikes) s.a += dt; while (strikes.length && strikes[strikes.length - 1].a > 3.6) strikes.pop(); pluck *= Math.exp(-dt * 1.7);
      const u = main.u, rest = (a === 'rest' ? 1 - m : 0) + (b === 'rest' ? m : 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbA); gl.viewport(0, 0, W, Hh); gl.clearColor(.00335, .00857, .00651, 1); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(main.p); gl.bindVertexArray(vao); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform2f(u.uRes, W, Hh); gl.uniform1i(u.uA, FIG[a]); gl.uniform1i(u.uB, FIG[b || a]); gl.uniform1i(u.uN, N); gl.uniform1i(u.uSeg, SEG);
      gl.uniform1f(u.uMix, m); gl.uniform1f(u.uTA, ta); gl.uniform1f(u.uTB, tb); gl.uniform1f(u.uIdle, idle); gl.uniform1f(u.uKick, kick); gl.uniform1f(u.uTime, time);
      gl.uniform1f(u.uAmp, amp); gl.uniform1f(u.uOpen, open); gl.uniform1f(u.uQuiet, quiet); gl.uniform1f(u.uPluck, pluck); gl.uniform1f(u.uMob, mob); gl.uniform1f(u.uRot, cam.rot); gl.uniform1f(u.uLens, lens); gl.uniform1f(u.uGain, gain);
      gl.uniform1f(u.uFocus, (fy - C[1]) * F[1] - C[2] * F[2]); gl.uniform3fv(u.uCam, C); gl.uniform3fv(u.uF, F); gl.uniform3fv(u.uR, R); gl.uniform3fv(u.uU, U);
      gl.uniform1i(u.uCount, strikes.length); if (strikes.length) gl.uniform4fv(u.uP, strikes.flatMap((s) => [s.x, s.y, s.a, s.k]));
      gl.uniform3f(u.uPtr, ptr.x, ptr.y, ptr.z);
      gl.uniform1i(u.uLit, rest > .01 ? Math.round(4.35 / (24.8 / N) + N / 2) : -1); gl.uniform4f(u.uWall, 0, 0, rest, 0);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, N);
      for (const [n, w] of [[a, 1 - m], [b, m]] as [Figure | undefined, number][]) for (const x of (n && w > .003 && WALLS[n]) || []) {
        gl.uniform4f(u.uWall, x, n === 'loan' ? 1 : 2, w * (n === 'loan' ? 1 : .8), 1); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, 1);
      }
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fbA); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fbB); gl.blitFramebuffer(0, 0, W, Hh, 0, 0, W, Hh, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.BLEND); gl.useProgram(post.p); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1f(post.u.uTime, time); gl.drawArrays(gl.TRIANGLES, 0, 3);
      // step down one quality tier if frames stay slow
      if (this.auto && dt < .2) { frames++; slow += dt > .024 ? 1 : 0; if (frames >= 90) { if (slow > 54 && tier < 2) tier++; frames = slow = 0; } }
    },
  };
}
