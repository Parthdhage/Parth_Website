export const surfaceFragment = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uSize,uPointer;
uniform float uTime,uProgress,uHover,uKind,uVariant,uDepth;
const vec3 paper=vec3(.929,.945,.929),yellow=vec3(.949,1.,.239),petrol=vec3(.04,.15,.18);
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float line(float d,float w){return 1.-smoothstep(w,w+.003,abs(d));}
vec3 artwork(vec2 p){
 float t=uTime*.16;float ink=0.,accent=0.;
 if(uVariant<.5){
  // Branching signal paths and classification layers.
  for(int i=0;i<7;i++){float k=float(i);float y=(k-3.)*.18;float wave=y+sin(p.x*4.+k+t)*.11*(1.-abs(p.x)*.3);ink+=line(p.y-wave,.0025);accent+=exp(-length((p-vec2(sin(t+k)*.72,wave))*vec2(1.,1.4))*65.);}
  for(int j=0;j<5;j++){float x=(float(j)-2.)*.37;ink+=line(p.x-x,.001)*.14;}
 }else if(uVariant<1.5){
  // Ribbons gather into structured columns.
  for(int i=0;i<10;i++){float k=float(i);float x=(k-4.5)*.155;float h=.2+hash(vec2(k,3.))*.6;float d=max(abs(p.x-x)-.038,abs(p.y+h*.4)-h*.65);ink+=line(d,.002);accent+=line(p.y+h*.4-sin(p.x*9.+t)*.1,.002)*step(abs(p.x-x),.03);}
 }else if(uVariant<2.5){
  // A contour landscape and connected market nodes.
  for(int i=0;i<13;i++){float k=float(i);float y=(k-6.)*.12+sin(p.x*3.+t)*.16+cos(p.x*6.-t)*.05;ink+=line(p.y-y,.002);}
  accent=line(length(p-vec2(-.5,.2))-.075,.003)+line(length(p-vec2(.5,-.2))-.075,.003);
 }else if(uVariant<3.5){
  // Sample points and a fitted regression curve.
  ink=line(p.y-(p.x*.45+.16*sin(p.x*2.)),.004);
  for(int i=0;i<26;i++){float k=float(i);vec2 q=vec2(hash(vec2(k,1.))*1.8-.9,0.);q.y=q.x*.45+(hash(vec2(k,4.))-.5)*.5;accent+=1.-smoothstep(.009,.016,length(p-q));}
 }else if(uVariant<4.5){
  // Concentric mechanical profiles and gear teeth.
  float a=atan(p.y,p.x),r=length(p);float teeth=sin(a*18.+t)*.025;
  ink=line(r-.47-teeth,.004)+line(r-.31,.003)+line(r-.16,.003);
  accent=line(p.x*cos(t)+p.y*sin(t),.002)*step(r,.7)+line(r-.67,.002)*.5;
 }else if(uVariant<5.5){
  // Connected pages in a responsive site structure.
  for(int i=0;i<5;i++){float k=float(i);vec2 q=p-vec2((k-2.)*.32,sin(k*1.5)*.23);float d=max(abs(q.x)-.12,abs(q.y)-.2);ink+=line(d,.003);accent+=line(q.y-.12,.002)*step(abs(q.x),.1);}
 }else{
  float r=length(p*vec2(1.,1.4));ink=line(r-.5,.003)+line(p.y,.002)*step(abs(p.x),.8);accent=line(r-.3,.003);
 }
 float grain=(hash(gl_FragCoord.xy)-.5)*.045;
 return petrol+paper*clamp(ink,0.,1.)*.43+yellow*clamp(accent,0.,1.)*.85+grain;
}
void main(){
 vec2 uv=vUv;vec2 delta=uv-uPointer;float proximity=exp(-dot(delta,delta)*12.)*uHover;
 uv-=delta*proximity*.055; // Local elastic displacement, bounded to the artwork.
 if(uKind>2.5){
  float edge=.44+sin(uv.x*10.+uTime*.23)*.13+sin(uv.x*19.-uTime*.13)*.055;
  float alpha=smoothstep(edge-.018,edge+.018,1.-uv.y);
  gl_FragColor=vec4(uVariant>.5?vec3(.0275,.106,.1255):paper,alpha);
 }else if(uKind<.5){
  vec4 glyph=texture2D(uImage,uv);
  float grain=step(.045,hash(floor(uv*uSize*1.8)));
  vec3 color=mix(paper,yellow,smoothstep(.15,.8,proximity));
  gl_FragColor=vec4(color,glyph.a*grain*smoothstep(.35,.9,uProgress));
 }else if(uKind<1.5){
  uv.y+=uDepth*.015;
  vec4 photo=texture2D(uImage,uv);float light=dot(photo.rgb,vec3(.299,.587,.114));
  vec2 cell=fract(uv*uSize/5.)-.5;float dotMask=1.-smoothstep(.44,.5,length(cell)/max(.15,sqrt(light)));
  float engraving=step(.45,fract((uv.x+uv.y)*uSize.x*.24+light*2.));
  vec3 ink=mix(petrol,paper,dotMask*.78+engraving*.12);
  vec3 detail=mix(petrol,paper,light);vec3 color=mix(ink,detail,smoothstep(.08,.7,proximity));
  color+=yellow*proximity*.06;gl_FragColor=vec4(color,photo.a);
 }else{
  vec2 p=(uv-.5)*vec2(uSize.x/uSize.y,1.)*2.;
  vec3 color=artwork(p);float alpha=smoothstep(.15,.9,uProgress);
  if(uVariant>5.5){alpha*=clamp(length(color-petrol)*1.8,0.,.85);color=mix(paper,yellow,.5);}
  gl_FragColor=vec4(color,alpha);
 }
}`;

export const particleVertex = `
precision mediump float;
attribute vec2 aPoint;
uniform sampler2D uImage;
uniform vec2 uSize;
uniform float uProgress,uKind,uVariant,uPixelRatio;
varying float vAlpha;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
 vec2 q=aPoint;float seed=hash(q);vec2 destination=q;
 if(uKind>1.5){
  if(uVariant<.5){float row=floor(q.y*7.);destination=vec2(q.x,.2+row*.1+sin(q.x*8.+row)*.045);}
  else if(uVariant<1.5){float column=floor(q.x*10.);destination=vec2(.12+column*.08,.15+q.y*(.3+hash(vec2(column,3.))*.5));}
  else if(uVariant<2.5){float row=floor(q.y*12.);destination=vec2(q.x,.1+row*.07+sin(q.x*6.)*.07);}
  else if(uVariant<3.5){destination=vec2(q.x,.25+q.x*.5+(q.y-.5)*.08);}
  else if(uVariant<4.5){float a=q.x*6.28318;float r=.15+floor(q.y*3.)*.1;destination=.5+vec2(cos(a),sin(a))*r*vec2(uSize.y/uSize.x,1.);}
  else{float column=floor(q.x*5.);destination=vec2(.12+column*.16+fract(q.x*5.)*.12,.2+q.y*.6);}
 }
 vec2 scatter=vec2(hash(q+3.7),hash(q+9.3));
 float settle=1.-pow(1.-uProgress,3.);
 vec2 p=mix(scatter,destination,settle);
 float mask=uKind<.5?texture2D(uImage,q).a:1.;
 vAlpha=mask*(1.-smoothstep(.5,1.,uProgress))*.8;
 gl_Position=vec4(p*2.-1.,0.,1.);gl_PointSize=(1.2+seed*1.3)*uPixelRatio;
}`;
export const particleFragment = `precision mediump float;varying float vAlpha;void main(){float a=1.-smoothstep(.2,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(.949,1.,.239,a*vAlpha);}`;
