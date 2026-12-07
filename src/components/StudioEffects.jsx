import { useEffect } from 'react';
import { makeProgram, makeTexture, quadVertex } from '../effects/gl';
import { surfaceFragment } from '../effects/studioShaders';

const variants = ['emotion', 'analyst', 'agri', 'gpa', 'axlemetry', 'varcas', 'ebaja'];
const selector = '.portrait-material,[data-shader-project]';

export default function StudioEffects({ quiet, suspended }) {
  useEffect(() => {
    const media = matchMedia('(min-width:768px) and (hover:hover) and (pointer:fine) and (forced-colors:none)');
    const surfaces = new Map();
    let frame = 0;

    function wake(surface, duration = 1200) {
      surface.until = performance.now() + duration;
      if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
    }

    function draw(now) {
      frame = 0;
      let moving = false;
      for (const surface of surfaces.values()) {
        if (!surface.gl || now > surface.until) continue;
        moving = true;
        if (now - surface.last < surface.interval) continue;
        const dt = Math.min(50, now - (surface.last || now));
        surface.last = now;
        surface.time += dt * .001;
        const ease = 1 - Math.exp(-dt / 95);
        surface.x += (surface.tx - surface.x) * ease;
        surface.y += (surface.ty - surface.y) * ease;
        surface.hover += (surface.targetHover - surface.hover) * ease;
        const { gl, uniforms: u, canvas } = surface;
        gl.uniform2f(u.uSize, canvas.clientWidth, canvas.clientHeight);
        gl.uniform2f(u.uPointer, surface.x, surface.y);
        gl.uniform1f(u.uTime, surface.time);
        gl.uniform1f(u.uHover, surface.hover);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        if (surface.ready) surface.el.dataset.gpuReady = 'true';
      }
      if (moving && !document.hidden) frame = requestAnimationFrame(draw);
    }

    function destroy(surface) {
      const { gl, canvas } = surface;
      surface.el.removeAttribute('data-gpu-ready');
      if (!gl) return;
      canvas.removeEventListener('webglcontextlost', surface.lost);
      surface.image?.removeEventListener('load', surface.upload);
      gl.deleteBuffer(surface.buffer);
      gl.deleteTexture(surface.texture);
      gl.deleteProgram(surface.program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
      surface.gl = null;
    }

    function create(surface) {
      if (surface.gl || quiet || suspended || !media.matches || navigator.connection?.saveData) return;
      const canvas = document.createElement('canvas');
      canvas.className = 'material-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      const gl = canvas.getContext('webgl', { alpha:true, antialias:true, depth:false, stencil:false, premultipliedAlpha:false, powerPreference:'low-power' });
      if (!gl) return;
      const program = makeProgram(gl, quadVertex, surfaceFragment);
      if (!program) { gl.getExtension('WEBGL_lose_context')?.loseContext(); return; }
      const debug = gl.getExtension('WEBGL_debug_renderer_info');
      const software = debug && /swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
      const ratio = Math.min(software ? 1 : 1.5, devicePixelRatio || 1, 900 / surface.el.clientWidth);
      canvas.width = Math.max(1, Math.round(surface.el.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(surface.el.clientHeight * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(program, 'aPosition');
      gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      const uniforms = Object.fromEntries(['uImage','uSize','uPointer','uTime','uHover','uKind','uVariant','uProgress','uDepth'].map(name => [name, gl.getUniformLocation(program, name)]));
      Object.assign(surface, { gl, canvas, program, buffer, uniforms, interval:software?1000/30:1000/60, last:0, time:0, x:.5, y:.5, tx:.5, ty:.5, hover:0, targetHover:0, bounds:null });
      surface.texture = makeTexture(gl, null);
      gl.uniform1i(uniforms.uImage, 0);
      gl.uniform1f(uniforms.uKind, surface.kind);
      gl.uniform1f(uniforms.uVariant, variants.indexOf(surface.el.dataset.shaderProject));
      gl.uniform1f(uniforms.uProgress, 1);
      gl.uniform1f(uniforms.uDepth, 0);
      surface.ready = surface.kind === 2;
      if (surface.kind === 1) {
        surface.image = surface.el.querySelector('img');
        surface.upload = () => {
          if (!surface.gl || !surface.image?.naturalWidth) return;
          const image = surface.image, source = document.createElement('canvas');
          source.width = canvas.width; source.height = canvas.height;
          const scale = Math.min(source.width/image.naturalWidth, source.height/image.naturalHeight);
          const width = image.naturalWidth*scale, height = image.naturalHeight*scale;
          source.getContext('2d').drawImage(image, (source.width-width)/2, source.height-height, width, height);
          gl.deleteTexture(surface.texture); surface.texture = makeTexture(gl, source);
          surface.ready = true; wake(surface);
        };
        surface.image.addEventListener('load', surface.upload);
        if (surface.image.complete) surface.upload();
      }
      surface.lost = event => { event.preventDefault(); surface.ready = false; surface.until=0; surface.el.removeAttribute('data-gpu-ready'); };
      canvas.addEventListener('webglcontextlost', surface.lost);
      surface.el.append(canvas);
      wake(surface, 1100);
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const surface = surfaces.get(entry.target);
        if (!surface) continue;
        surface.visible = entry.isIntersecting;
        if (surface.visible) create(surface); else destroy(surface);
      }
    });
    function sync() {
      for (const [el, surface] of surfaces) if (!el.isConnected) { observer.unobserve(el); destroy(surface); surfaces.delete(el); }
      document.querySelectorAll(selector).forEach(el => {
        if (surfaces.has(el)) return;
        surfaces.set(el, { el, kind:el.matches('.portrait-material')?1:2, visible:false }); observer.observe(el);
      });
    }
    const mutations = new MutationObserver(sync);
    mutations.observe(document.querySelector('main'), { childList:true, subtree:true });
    function move(event) {
      if (event.pointerType !== 'mouse') return;
      const target = event.target.closest(selector);
      for (const surface of surfaces.values()) if (surface.gl) {
        if (surface.el === target) {
          surface.bounds ||= surface.el.getBoundingClientRect();
          surface.tx = (event.clientX-surface.bounds.left)/surface.bounds.width;
          surface.ty = 1-(event.clientY-surface.bounds.top)/surface.bounds.height;
          surface.targetHover = 1; wake(surface);
        } else if (surface.targetHover) { surface.targetHover = 0; wake(surface); }
      }
    }
    function scroll() { for (const surface of surfaces.values()) surface.bounds = null; }
    function resize() { for (const surface of surfaces.values()) { destroy(surface); if (surface.visible) create(surface); } }
    function visibility() { cancelAnimationFrame(frame); frame=0; if (!document.hidden) for (const surface of surfaces.values()) if (surface.gl) wake(surface, 250); }
    document.addEventListener('pointermove', move, { passive:true });
    window.addEventListener('scroll', scroll, { passive:true });
    window.addEventListener('resize', resize); media.addEventListener('change', resize);
    document.addEventListener('visibilitychange', visibility);
    sync();
    return () => {
      observer.disconnect(); mutations.disconnect(); cancelAnimationFrame(frame);
      for (const surface of surfaces.values()) destroy(surface);
      document.removeEventListener('pointermove', move); window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', resize); media.removeEventListener('change', resize);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [quiet, suspended]);
  return null;
}
