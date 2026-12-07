export const surfaceFragment = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uSize,uPointer;
uniform float uTime,uProgress,uHover,uKind,uVariant,uDepth;
const vec3 paper=vec3(.929,.945,.929),yellow=vec3(.949,1.,.239),petrol=vec3(.04,.15,.18);
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float line(float d,float w){return 1.-smoothstep(w,w+.009,abs(d));}
vec3 artwork(vec2 p){
 float t=uTime*.16;float ink=0.,accent=0.;
 if(uVariant<.5){
  for(int i=0;i<7;i++){float k=float(i);float y=(k-3.)*.18;float wave=y+sin(p.x*4.+k+t)*.11*(1.-abs(p.x)*.3);ink+=line(p.y-wave,.0025);accent+=exp(-length((p-vec2(sin(t+k)*.72,wave))*vec2(1.,1.4))*65.);}
  for(int j=0;j<5;j++){float x=(float(j)-2.)*.37;ink+=line(p.x-x,.001)*.14;}
 }else if(uVariant<1.5){
  for(int i=0;i<10;i++){float k=float(i);float x=(k-4.5)*.155;float h=.2+hash(vec2(k,3.))*.6;float d=max(abs(p.x-x)-.038,abs(p.y+h*.4)-h*.65);ink+=line(d,.002);accent+=line(p.y+h*.4-sin(p.x*9.+t)*.1,.002)*step(abs(p.x-x),.03);}
 }else if(uVariant<2.5){
  for(int i=0;i<13;i++){float k=float(i);float y=(k-6.)*.12+sin(p.x*3.+t)*.16+cos(p.x*6.-t)*.05;ink+=line(p.y-y,.002);}
  accent=line(length(p-vec2(-.5,.2))-.075,.003)+line(length(p-vec2(.5,-.2))-.075,.003);
 }else if(uVariant<3.5){
  ink=line(p.y-(p.x*.45+.16*sin(p.x*2.)),.004);
  for(int i=0;i<26;i++){float k=float(i);vec2 q=vec2(hash(vec2(k,1.))*1.8-.9,0.);q.y=q.x*.45+(hash(vec2(k,4.))-.5)*.5;accent+=1.-smoothstep(.009,.016,length(p-q));}
 }else if(uVariant<4.5){
  float a=atan(p.y,p.x),r=length(p);float teeth=sin(a*18.+t)*.025;
  ink=line(r-.47-teeth,.004)+line(r-.31,.003)+line(r-.16,.003);
  accent=line(p.x*cos(t)+p.y*sin(t),.002)*step(r,.7)+line(r-.67,.002)*.5;
 }else if(uVariant<5.5){
  for(int i=0;i<5;i++){float k=float(i);vec2 q=p-vec2((k-2.)*.32,sin(k*1.5)*.23);float d=max(abs(q.x)-.12,abs(q.y)-.2);ink+=line(d,.003);accent+=line(q.y-.12,.002)*step(abs(q.x),.1);}
 }else{
  float r=length(p*vec2(1.,1.4));ink=line(r-.5,.003)+line(p.y,.002)*step(abs(p.x),.8);accent=line(r-.3,.003);
 }
 float grain=(hash(gl_FragCoord.xy)-.5)*.006;
 return petrol+paper*clamp(ink,0.,1.)*.43+yellow*clamp(accent,0.,1.)*.85+grain;
}
void main(){
 vec2 uv=vUv;vec2 delta=uv-uPointer;float proximity=exp(-dot(delta,delta)*12.)*uHover;
 uv-=delta*proximity*.018; // Local elastic displacement, bounded to the artwork.
 if(uKind<1.5){
  vec4 photo=texture2D(uImage,uv);float light=dot(photo.rgb,vec3(.299,.587,.114));
  vec2 cell=fract(uv*uSize/5.)-.5;float dotMask=1.-smoothstep(.44,.5,length(cell)/max(.15,sqrt(light)));
  float engraving=step(.45,fract((uv.x+uv.y)*uSize.x*.24+light*2.));
  vec3 ink=mix(petrol,paper,dotMask*.78+engraving*.12);
  vec3 detail=mix(petrol,paper,light);vec3 color=mix(ink,detail,.82+smoothstep(.08,.7,proximity)*.18);
  color+=yellow*proximity*.018;gl_FragColor=vec4(color,photo.a);
 }else{
  vec2 p=(uv-.5)*vec2(uSize.x/uSize.y,1.)*2.;
  vec3 color=artwork(p);float alpha=smoothstep(.15,.9,uProgress);
  if(uVariant>5.5){alpha*=clamp(length(color-petrol)*1.8,0.,.85);color=mix(paper,yellow,.5);}
  gl_FragColor=vec4(color,alpha);
 }
}`;
