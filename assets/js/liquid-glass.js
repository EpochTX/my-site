(() => {
  'use strict';

  const vertexShader = `
    #version 300 es
    void main() {
      vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
      gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
    }
  `.trim();

  const fragmentShader = `
    #version 300 es
    precision highp float;

    uniform vec2 u_viewport;
    uniform vec2 u_pixels;
    uniform float u_bufferHeight;
    uniform vec4 u_rect;
    uniform float u_dark;
    uniform float u_material;
    out vec4 color;

    float glow(vec2 p, vec2 center, vec2 spread) {
      vec2 d = (p - center) / spread;
      return exp(-dot(d, d));
    }

    vec3 wallpaper(vec2 position) {
      vec2 p = position / u_viewport;
      vec3 ice = mix(vec3(0.94, 0.97, 1.0), vec3(0.040, 0.075, 0.123), u_dark);
      vec3 blue = mix(vec3(0.57, 0.77, 0.92), vec3(0.075, 0.246, 0.398), u_dark);
      vec3 mint = mix(vec3(0.60, 0.86, 0.81), vec3(0.049, 0.295, 0.286), u_dark);
      vec3 white = mix(vec3(1.0), vec3(0.19, 0.38, 0.49), u_dark);
      vec3 base = mix(ice, blue, 0.76 * glow(p, vec2(0.10, 0.62), vec2(0.53, 0.72)));
      base = mix(base, mint, 0.83 * glow(p, vec2(0.94, 0.23), vec2(0.59, 0.69)));

      // The two sides of a soft fold give the lens a highlight to bend.
      float fold = p.y - (0.80 - 0.51 * p.x + 0.17 * sin(p.x * 5.9 - 0.4));
      float lit = fold / 0.113;
      float shaded = (fold - 0.11) / 0.115;
      base = mix(base, blue, 0.29 * exp(-shaded * shaded));
      base = mix(base, white, 0.61 * exp(-lit * lit));
      return mix(base, ice, 0.44 * glow(p, vec2(0.14, 0.02), vec2(0.65, 0.43)));
    }

    void main() {
      // Each surface is drawn into the top-left corner of the shared buffer.
      vec2 uv = vec2(gl_FragCoord.x, u_bufferHeight - gl_FragCoord.y) / u_pixels;
      vec2 pixel = u_rect.xy + uv * u_rect.zw;
      if (u_material == 0.0) {
        color = vec4(wallpaper(pixel), 1.0);
        return;
      }

      vec2 halfSize = u_rect.zw * 0.5;
      vec2 local = (uv * 2.0 - 1.0) * halfSize;
      float radius = min(halfSize.x, halfSize.y);
      vec2 corner = abs(local) - (halfSize - radius);
      float distanceToEdge = length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - radius;
      float coverage = 1.0 - smoothstep(-0.85, 0.45, distanceToEdge);
      float depth = max(-distanceToEdge, 0.0);
      vec2 normal = sign(local) * normalize(max(corner, vec2(0.001)));

      float bevel = 1.0 - smoothstep(0.0, min(17.0, radius), depth);
      float bend = 24.0 * bevel * bevel;
      vec3 refracted = wallpaper(pixel + normal * bend);
      float lit = dot(normal, vec2(-0.42, -0.91));
      float rim = exp(-depth / 1.8);
      float sheen = exp(-depth / 5.0);
      vec3 glass = mix(refracted, vec3(0.91, 0.99, 1.0), 0.22 + 0.45 * u_dark);
      glass = mix(glass, vec3(1.0), max(lit, 0.0) * rim * 0.69);
      glass = mix(glass, vec3(0.35, 0.64, 0.79), max(-lit, 0.0) * sheen * 0.52);
      float alpha = 0.11 + bevel * 0.59;

      if (u_material == 2.0) {
        // The accent fill under the lens keeps action labels readable.
        alpha *= 0.46;
      }
      color = vec4(glass, alpha * coverage);
    }
  `.trim();

  function createProgram(gl) {
    const program = gl.createProgram();
    if (!program) return null;

    for (const [type, source] of [[gl.VERTEX_SHADER, vertexShader], [gl.FRAGMENT_SHADER, fragmentShader]]) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }

    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return null;
    }
    return program;
  }

  function makeLayer(host, className) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    canvas.className = className;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.hidden = true;
    host.prepend(canvas);
    return { canvas, ctx, host };
  }

  function mountOptics() {
    const ambient = document.querySelector('.ambient-bg');
    if (!ambient) return;

    const buffer = document.createElement('canvas');
    const gl = buffer.getContext('webgl2', {
      depth: false,
      antialias: false,
      premultipliedAlpha: false,
      powerPreference: 'low-power'
    });
    if (!gl) return;

    const program = createProgram(gl);
    if (!program) return;
    gl.useProgram(program);

    const uniforms = {};
    for (const key of ['viewport', 'pixels', 'bufferHeight', 'rect', 'dark', 'material']) {
      uniforms[key] = gl.getUniformLocation(program, `u_${key}`);
    }

    const wall = makeLayer(ambient, 'liquid-wallpaper');
    if (!wall) return;

    const surfaces = [];
    const selector = '.home-nav, .site-header-inner, .profile-cta, .error-actions .btn-primary, #query-submit, #draw-start';
    for (const host of document.querySelectorAll(selector)) {
      const layer = makeLayer(host, 'liquid-optics');
      if (!layer) continue;
      host.classList.add('liquid-optic');
      layer.material = host.matches('.profile-cta, .btn-primary') ? 2 : 1;
      surfaces.push(layer);
    }

    const transparency = matchMedia('(prefers-reduced-transparency: reduce)');
    const forcedColors = matchMedia('(forced-colors: active)');
    let scale = 1;
    let frame = 0;
    let sceneKey = '';

    function paint(layer, x, y, width, height, material) {
      const pixelWidth = Math.min(gl.drawingBufferWidth, Math.max(1, Math.round(width * scale)));
      const pixelHeight = Math.min(gl.drawingBufferHeight, Math.max(1, Math.round(height * scale)));
      if (layer.canvas.width !== pixelWidth) layer.canvas.width = pixelWidth;
      if (layer.canvas.height !== pixelHeight) layer.canvas.height = pixelHeight;
      gl.viewport(0, gl.drawingBufferHeight - pixelHeight, pixelWidth, pixelHeight);
      gl.uniform2f(uniforms.pixels, pixelWidth, pixelHeight);
      gl.uniform4f(uniforms.rect, x, y, width, height);
      gl.uniform1f(uniforms.material, material);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      layer.ctx.clearRect(0, 0, pixelWidth, pixelHeight);
      layer.ctx.drawImage(buffer, 0, 0, pixelWidth, pixelHeight, 0, 0, pixelWidth, pixelHeight);
      layer.canvas.hidden = false;
    }

    function render() {
      frame = 0;
      if (gl.isContextLost() || transparency.matches || forcedColors.matches) return;

      const view = ambient.getBoundingClientRect();
      if (!view.width || !view.height) return;
      const dark = document.documentElement.dataset.theme === 'dark';
      // Bound the drawing buffer on high-DPI and ultrawide displays.
      scale = Math.min(window.devicePixelRatio || 1, 1.5, 2304 / view.width, 1536 / view.height);
      const width = Math.round(view.width * scale);
      const height = Math.round(view.height * scale);
      const nextScene = `${view.width}/${view.height}/${width}/${height}/${dark}`;

      if (nextScene !== sceneKey) {
        if (buffer.width !== width) buffer.width = width;
        if (buffer.height !== height) buffer.height = height;
        gl.uniform2f(uniforms.viewport, view.width, view.height);
        gl.uniform1f(uniforms.bufferHeight, gl.drawingBufferHeight);
        gl.uniform1f(uniforms.dark, Number(dark));
        paint(wall, 0, 0, view.width, view.height, 0);
        sceneKey = nextScene;
      }

      for (const layer of surfaces) {
        const box = layer.host.getBoundingClientRect();
        if (!box.width || !box.height || box.bottom < view.top || box.top > view.bottom) continue;
        const x = box.left - view.left;
        const y = box.top - view.top;
        const key = `${sceneKey}/${x}/${y}/${box.width}/${box.height}`;
        if (layer.key === key) continue;
        paint(layer, x, y, box.width, box.height, layer.material);
        layer.key = key;
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }

    function repaint() {
      if (frame) cancelAnimationFrame(frame);
      render();
    }

    buffer.addEventListener('webglcontextlost', () => {
      wall.canvas.hidden = true;
      for (const layer of surfaces) layer.canvas.hidden = true;
    });
    window.addEventListener('resize', schedule, { passive: true });
    document.addEventListener('scroll', schedule, { passive: true, capture: true });
    document.addEventListener('site:theme', repaint);
    document.addEventListener('site:language', schedule);
    transparency.addEventListener('change', schedule);
    forcedColors.addEventListener('change', schedule);
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(schedule);
      observer.observe(ambient);
      const header = document.querySelector('.site-header');
      if (header) observer.observe(header);
      for (const layer of surfaces) observer.observe(layer.host);
    }
    render();
  }

  function mountTabLens(track) {
    const lens = document.createElement('span');
    lens.className = 'liquid-tab-lens';
    lens.setAttribute('aria-hidden', 'true');
    lens.hidden = true;
    track.classList.add('liquid-tab-track');
    track.prepend(lens);

    function align() {
      const selected = track.querySelector('[aria-selected="true"]');
      const visible = Boolean(selected?.offsetWidth);
      lens.hidden = !visible;
      track.classList.toggle('has-liquid-selection', visible);
      if (!visible) return;

      lens.style.width = `${selected.offsetWidth}px`;
      lens.style.height = `${selected.offsetHeight}px`;
      lens.style.setProperty('--lens-x', `${selected.offsetLeft}px`);
      lens.style.setProperty('--lens-y', `${selected.offsetTop}px`);
    }

    const observer = new MutationObserver(align);
    observer.observe(track, { subtree: true, attributes: true, attributeFilter: ['aria-selected'] });
    if ('ResizeObserver' in window) {
      const resize = new ResizeObserver(align);
      resize.observe(track);
      for (const tab of track.querySelectorAll('[role="tab"]')) resize.observe(tab);
    } else {
      window.addEventListener('resize', align);
      document.addEventListener('site:language', align);
    }
    align();
  }

  document.addEventListener('DOMContentLoaded', () => {
    for (const track of document.querySelectorAll('.home-tabs, .mode-tabs')) mountTabLens(track);
    mountOptics();
  }, { once: true });
})();
