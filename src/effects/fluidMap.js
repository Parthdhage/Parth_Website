import { makeProgram, makeTexture, quadVertex } from './gl';

const fragment=`precision mediump float;
varying vec2 vUv;uniform sampler2D uPrevious;uniform vec2 uTexel;uniform vec4 uPointer;uniform float uDt,uImpulse,uAspect;
vec2 velocity(vec4 c){return (c.rg-vec2(128./255.))*2.;}
void main(){
 vec4 here=texture2D(uPrevious,vUv);vec2 v=velocity(here);
 vec2 back=clamp(vUv-v*uDt,vec2(0.),vec2(1.));vec4 advected=texture2D(uPrevious,back);
 vec4 l=texture2D(uPrevious,back-vec2(uTexel.x,0.)),r=texture2D(uPrevious,back+vec2(uTexel.x,0.));
 vec4 b=texture2D(uPrevious,back-vec2(0.,uTexel.y)),t=texture2D(uPrevious,back+vec2(0.,uTexel.y));
 vec4 diffused=mix(advected,(l+r+b+t)*.25,.12);
 v=velocity(diffused)*pow(.9,uDt*30.);float dye=diffused.b*pow(.90,uDt*30.);
 // Density gradients curl the advected wake around each pointer impulse.
 v+=vec2(t.b-b.b,l.b-r.b)*.045;
 vec2 delta=(vUv-uPointer.xy)*vec2(uAspect,1.);float force=exp(-dot(delta,delta)*650.)*uImpulse;
 v+=uPointer.zw*force*.24;dye=min(1.,dye+force*.55);
 gl_FragColor=vec4(clamp(v,vec2(-.7),vec2(.7))*.5+vec2(128./255.),dye,1.);
}`;

// Advected velocity and pigment in two small RGBA8 buffers. No float-texture dependency.
export function createFluidMap(gl){
  const program=makeProgram(gl,quadVertex,fragment);if(!program)return null;
  const width=192,height=128,targets=[];
  for(let i=0;i<2;i++){
    const texture=makeTexture(gl,null,width,height),framebuffer=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,framebuffer);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texture,0);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){gl.deleteTexture(texture);gl.deleteFramebuffer(framebuffer);for(const target of targets){gl.deleteTexture(target.texture);gl.deleteFramebuffer(target.framebuffer);}gl.deleteProgram(program);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return null;}
    gl.viewport(0,0,width,height);gl.clearColor(128/255,128/255,0,1);gl.clear(gl.COLOR_BUFFER_BIT);targets.push({texture,framebuffer});
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  const u=Object.fromEntries(['uPrevious','uTexel','uPointer','uDt','uImpulse','uAspect'].map(n=>[n,gl.getUniformLocation(program,n)]));let front=0;
  return {
    step(dt,pointer,impulse,aspect){
      gl.useProgram(program);const a=gl.getAttribLocation(program,'aPosition');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
      gl.bindFramebuffer(gl.FRAMEBUFFER,targets[1-front].framebuffer);gl.viewport(0,0,width,height);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,targets[front].texture);
      gl.uniform1i(u.uPrevious,0);gl.uniform2f(u.uTexel,1/width,1/height);gl.uniform4fv(u.uPointer,pointer);gl.uniform1f(u.uDt,Math.min(.06,dt));gl.uniform1f(u.uImpulse,impulse);gl.uniform1f(u.uAspect,aspect);gl.drawArrays(gl.TRIANGLES,0,6);front=1-front;gl.bindFramebuffer(gl.FRAMEBUFFER,null);return targets[front].texture;
    },
    dispose(){targets.forEach(t=>{gl.deleteTexture(t.texture);gl.deleteFramebuffer(t.framebuffer);});gl.deleteProgram(program);}
  };
}
