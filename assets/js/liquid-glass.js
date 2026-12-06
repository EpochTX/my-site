(() => {
  'use strict';

  const vertexSource = `#version 300 es
    void main() {
      vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
      gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
    }
  `;

  const fragmentSource = `#version 300 es
    precision highp float;

    uniform sampler2D u_labels;
    uniform vec2 u_resolution;
    uniform vec2 u_size;
    uniform vec4 u_lens;
    uniform float u_motion;
    uniform float u_dark;
    out vec4 color;

    vec4 inkAt(vec2 point) {
      return texture(u_labels, point / u_size);
    }

    vec4 pigment(vec3 rgb, float alpha) {
      return vec4(rgb * alpha, alpha);
    }

    vec4 over(vec4 top, vec4 bottom) {
      return top + bottom * (1.0 - top.a);
    }

    void main() {
      vec2 point = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y) * u_size / u_resolution;
      vec4 plainInk = inkAt(point);
      vec2 halfSize = u_lens.zw * 0.5;
      vec2 center = u_lens.xy + halfSize;
      vec2 local = point - center;
      float radius = min(halfSize.x, halfSize.y);
      vec2 corner = abs(local) - (halfSize - radius);
      float distanceToRim = length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - radius;

      if (distanceToRim > 0.8) {
        color = plainInk;
        return;
      }

      // Flatten the face and bend the rays more strongly at the curved edge.
      float inside = max(0.0, -distanceToRim);
      float bevel = 1.0 - smoothstep(0.0, 9.0 + 5.0 * u_motion, inside);
      vec2 normal = sign(local) * normalize(max(corner, vec2(0.001)));
      vec2 refracted = center + local / (1.04 + 0.19 * u_motion)
        - normal * bevel * bevel * (4.4 + 9.0 * u_motion);

      vec4 bentInk = inkAt(refracted);
      float fringe = bevel * (0.32 + 0.76 * u_motion);
      vec4 redInk = inkAt(refracted + normal * fringe);
      vec4 blueInk = inkAt(refracted - normal * fringe);
      vec4 splitInk = vec4(redInk.r, bentInk.g, blueInk.b, max(max(redInk.a, bentInk.a), blueInk.a));
      bentInk = mix(bentInk, splitInk, 0.42);

      float fromLight = dot(normal, vec2(-0.56, -0.83));
      float gleam = exp(-inside / 0.87) * (0.21 + 0.38 * max(fromLight, 0.0));
      float bevelShade = exp(-inside / 3.1) * max(-fromLight, 0.0);
      float face = mix(0.23, 0.052, u_dark) + (0.022 + 0.018 * u_motion) * max(fromLight, 0.0);
      vec4 glass = pigment(vec3(0.98, 0.99, 1.0), face);
      glass = over(pigment(vec3(0.07, 0.085, 0.11), bevelShade * mix(0.20, 0.28, u_dark)), glass);
      glass = over(bentInk, glass);
      glass = over(pigment(vec3(0.93, 0.97, 1.0), gleam * mix(0.82, 0.69, u_dark)), glass);
      color = mix(plainInk, glass, 1.0 - smoothstep(-0.55, 0.65, distanceToRim));
    }
  `;

  function linkProgram(gl) {
    const program = gl.createProgram();
    if (!program) return null;

    for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]]) {
      const shader = gl.createShader(type);
      if (!shader) {
        gl.deleteProgram(program);
        return null;
      }
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }

    gl.linkProgram(program);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
    gl.deleteProgram(program);
    return null;
  }

  function makeRenderer(track, useFallback) {
    const canvas = document.createElement('canvas');
    const labels = document.createElement('canvas');
    const text = labels.getContext('2d');
    const gl = canvas.getContext('webgl2', { depth: false, antialias: false, powerPreference: 'low-power' });
    if (!text || !gl) return null;

    const program = linkProgram(gl);
    const texture = gl.createTexture();
    if (!program || !texture) return null;

    gl.useProgram(program);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

    const uniforms = {};
    for (const name of ['labels', 'resolution', 'size', 'lens', 'motion', 'dark']) {
      uniforms[name] = gl.getUniformLocation(program, `u_${name}`);
    }
    gl.uniform1i(uniforms.labels, 0);

    canvas.className = 'liquid-tab-optics';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.hidden = true;
    canvas.addEventListener('webglcontextlost', useFallback);
    track.prepend(canvas);

    function paintLabels(tabs, { left, top, width, height }) {
      if (gl.isContextLost()) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2.5, 2048 / width);
      const pixelWidth = Math.ceil(width * ratio);
      const pixelHeight = Math.ceil(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      if (canvas.width !== pixelWidth) canvas.width = labels.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = labels.height = pixelHeight;

      text.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
      text.clearRect(0, 0, width, height);
      text.textBaseline = 'alphabetic';
      text.textAlign = 'left';

      // Draw each real label at its DOM position so the texture follows scripts,
      // changes of language, different font widths, and horizontal scrolling.
      const range = document.createRange();
      for (const tab of tabs) {
        const walker = document.createTreeWalker(tab, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          const label = node.textContent.trim();
          if (!label) continue;
          const style = getComputedStyle(node.parentElement);
          if (style.visibility === 'hidden' || style.display === 'none') continue;
          const start = node.textContent.indexOf(label);
          range.setStart(node, start);
          range.setEnd(node, start + label.length);
          const ink = range.getBoundingClientRect();
          if (!ink.width || !ink.height) continue;
          text.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
          text.fillStyle = style.color;
          const metrics = text.measureText(label);
          const ascent = metrics.fontBoundingBoxAscent ?? metrics.actualBoundingBoxAscent;
          const descent = metrics.fontBoundingBoxDescent ?? metrics.actualBoundingBoxDescent;
          text.fillText(label, ink.left - left, ink.top - top + (ink.height + ascent - descent) / 2, ink.width);
        }
      }

      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, labels);
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.uniform2f(uniforms.resolution, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.uniform2f(uniforms.size, width, height);
      gl.uniform1f(uniforms.dark, Number(document.documentElement.dataset.theme === 'dark'));
    }

    function paintLens(box, motion) {
      if (gl.isContextLost()) return false;
      gl.uniform4f(uniforms.lens, box.x, box.y, box.width, box.height);
      gl.uniform1f(uniforms.motion, motion);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    }

    return { canvas, paintLabels, paintLens };
  }

  function mountTabLens(track) {
    const tabs = [...track.querySelectorAll('[role="tab"]')];
    const fallback = document.createElement('span');
    fallback.className = 'liquid-tab-lens';
    fallback.setAttribute('aria-hidden', 'true');
    fallback.hidden = true;
    track.classList.add('liquid-tab-track');
    track.prepend(fallback);

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const reducedTransparency = matchMedia('(prefers-reduced-transparency: reduce)');
    const forcedColors = matchMedia('(forced-colors: active)');
    let frame = 0;
    let animation = null;
    let visibleBox = null;
    let previousTab = null;

    const renderer = makeRenderer(track, useFallback);

    function useFallback() {
      cancelAnimationFrame(frame);
      animation = null;
      if (renderer) renderer.canvas.hidden = true;
      track.classList.remove('has-refracting-tabs');
    }

    function render(box, motion) {
      if (!renderer.paintLens(box, motion)) {
        useFallback();
        return;
      }
      visibleBox = box;
      renderer.canvas.hidden = false;
      track.classList.add('has-refracting-tabs');
    }

    function animate(now) {
      const { from, to, since } = animation;
      const time = Math.max(0, Math.min(1, (now - since) / 430));
      const move = 1 - (1 - time) ** 3;
      const swell = Math.sin(Math.PI * time);
      const width = from.width + (to.width - from.width) * move;
      const height = from.height + (to.height - from.height) * move;
      render({
        x: from.x + (to.x - from.x) * move - 3 * swell,
        y: from.y + (to.y - from.y) * move - 4.5 * swell,
        width: width + 6 * swell,
        height: height + 9 * swell
      }, swell);
      if (animation && time < 1) frame = requestAnimationFrame(animate);
      else animation = null;
    }

    function align(animateSelection = false) {
      const selected = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true');
      if (!selected?.offsetWidth || !track.clientHeight) {
        fallback.hidden = true;
        track.classList.remove('has-liquid-selection');
        useFallback();
        return;
      }

      const bounds = track.getBoundingClientRect();
      const left = bounds.left + track.clientLeft - track.scrollLeft;
      const top = bounds.top + track.clientTop - track.scrollTop;
      const selectedBounds = selected.getBoundingClientRect();
      const box = {
        x: selectedBounds.left - left,
        y: selectedBounds.top - top,
        width: selectedBounds.width,
        height: selectedBounds.height
      };
      fallback.hidden = false;
      fallback.style.width = `${box.width}px`;
      fallback.style.height = `${box.height}px`;
      fallback.style.setProperty('--lens-x', `${box.x}px`);
      fallback.style.setProperty('--lens-y', `${box.y}px`);
      track.classList.add('has-liquid-selection');

      const previous = previousTab;
      previousTab = selected;
      if (!renderer || reducedTransparency.matches || forcedColors.matches) {
        useFallback();
        return;
      }

      const right = Math.max(...tabs.map((tab) => tab.getBoundingClientRect().right - left));
      const paddingRight = parseFloat(getComputedStyle(track).paddingRight);
      renderer.paintLabels(tabs, {
        left,
        top,
        width: Math.ceil(Math.max(track.clientWidth, right + paddingRight)),
        height: track.clientHeight
      });

      if (animateSelection && previous && previous !== selected && visibleBox &&
          !reducedMotion.matches && !selected.matches(':focus-visible')) {
        cancelAnimationFrame(frame);
        animation = { from: visibleBox, to: box, since: performance.now() };
        frame = requestAnimationFrame(animate);
      } else if (animation && animation.to.x === box.x && animation.to.y === box.y &&
          animation.to.width === box.width && animation.to.height === box.height && !reducedMotion.matches) {
        render(visibleBox, 0);
      } else {
        cancelAnimationFrame(frame);
        animation = null;
        render(box, 0);
      }
    }

    const changes = new MutationObserver(() => align(true));
    changes.observe(track, { subtree: true, attributes: true, attributeFilter: ['aria-selected'] });

    const redraw = () => align();
    if ('ResizeObserver' in window) {
      const size = new ResizeObserver(redraw);
      size.observe(track);
      for (const tab of tabs) size.observe(tab);
    }
    window.addEventListener('resize', redraw);
    document.addEventListener('site:language', redraw);
    document.addEventListener('site:theme', redraw);
    reducedMotion.addEventListener('change', redraw);
    reducedTransparency.addEventListener('change', redraw);
    forcedColors.addEventListener('change', redraw);
    align();
  }

  document.addEventListener('DOMContentLoaded', () => {
    for (const track of document.querySelectorAll('.home-tabs, .mode-tabs')) mountTabLens(track);
  }, { once: true });
})();
