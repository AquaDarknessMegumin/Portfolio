/** Draws many talisay leaves in one instanced WebGL2 call. No library: the whole renderer is this file. */

const COLUMNS = 10
const ROWS = 26
/** x, y, length, order | rotation matrix (9) | turn, curl, seed, flutter */
export const FLOATS = 17

/** The leaf's outline and its curved surface, shared by the leaves and their shadows. */
const shape = `float halfWidth(float v) {
  if (v <= 0.0) return 0.007;
  return max(0.007, 0.29 * pow(max(sin(3.14159 * pow(v, 1.55)), 0.0), 0.82));
}

vec3 surface(vec2 q) {
  float v = mix(-0.14, 1.0, q.y);
  float w = halfWidth(v) * (1.0 + 0.025 * sin(v * 31.0 + look.z * 40.0) * smoothstep(0.0, 0.25, v));
  float x = q.x * w;
  float y = v - 0.5;
  float z = -look.y * x * x * 3.4 + look.y * y * y * 0.75;
  z += 0.045 * look.w * sin(v * 5.0 - time * 2.4 + look.z * 30.0) * (0.3 + v);
  z += 0.02 * look.w * sin(time * 1.7 + look.z * 50.0) * q.x;
  z += 0.03 * sin(v * 9.0 + look.z * 60.0) * abs(q.x) * w * 3.0;
  return vec3(x, y, z);
}`

const vertexSource = `#version 300 es
precision highp float;
layout(location=0) in vec2 grid;
layout(location=1) in vec4 place;
layout(location=2) in vec3 r0;
layout(location=3) in vec3 r1;
layout(location=4) in vec3 r2;
layout(location=5) in vec4 look;
uniform vec2 size;
uniform float time;
uniform float count;
out vec3 vNormal;
out vec2 vLeaf;
out float vAcross;
out float vWidth;
flat out vec2 vLook;

${shape}
void main() {
  mat3 rotation = mat3(r0, r1, r2);
  vec3 p = surface(grid);
  vec3 dx = surface(grid + vec2(0.02, 0.0)) - p;
  vec3 dy = surface(grid + vec2(0.0, 0.01)) - p;
  vNormal = rotation * cross(dx, dy);
  vec3 world = rotation * p * place.z;
  vec2 screen = place.xy + world.xy * (1500.0 / (1500.0 - world.z));
  float depth = 0.95 - (place.w + 0.5 + 0.45 * world.z / place.z) / count * 1.9;
  gl_Position = vec4(screen / size * vec2(2.0, -2.0) + vec2(-1.0, 1.0), depth, 1.0);
  vLeaf = vec2(p.x, mix(-0.14, 1.0, grid.y));
  vAcross = grid.x;
  vWidth = abs(grid.x) > 0.0 ? abs(p.x / grid.x) : halfWidth(vLeaf.y);
  vLook = vec2(look.x, look.z);
}`

const fragmentSource = `#version 300 es
precision highp float;
in vec3 vNormal;
in vec2 vLeaf;
in float vAcross;
in float vWidth;
flat in vec2 vLook;
out vec4 colour;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

// Green, ochre, flame, bark: the order a talisay leaf turns in.
vec3 season(float t) {
  vec3 c = mix(vec3(0.06, 0.33, 0.21), vec3(0.32, 0.52, 0.18), smoothstep(0.0, 0.32, t));
  c = mix(c, vec3(0.96, 0.66, 0.15), smoothstep(0.3, 0.5, t));
  c = mix(c, vec3(0.93, 0.27, 0.13), smoothstep(0.5, 0.72, t));
  return mix(c, vec3(0.45, 0.05, 0.10), smoothstep(0.78, 1.0, t));
}

void main() {
  vec3 n = normalize(vNormal);
  float under = step(n.z, 0.0);
  if (under > 0.5) n = -n;

  float along = vLeaf.y - pow(abs(vAcross), 1.4) * 0.13;
  float wave = along * 10.0;
  float line = abs(fract(wave) - 0.5);
  float soft = fwidth(wave) * 0.9;
  float side = smoothstep(0.055 * (1.1 - abs(vAcross)) + soft, 0.0, line) * smoothstep(0.04, 0.12, vLeaf.y) * smoothstep(0.96, 0.88, vLeaf.y) * smoothstep(0.98, 0.7, abs(vAcross));
  float ribSoft = fwidth(vLeaf.x);
  float rib = smoothstep(0.009 * (1.25 - vLeaf.y) + ribSoft, 0.001, abs(vLeaf.x));
  float vein = max(side * 0.55, rib * 0.9);

  float patches = noise(vLeaf * 7.0 + vLook.y * 90.0) * 0.65 + noise(vLeaf * 23.0 + vLook.y * 40.0) * 0.35;
  float t = clamp(vLook.x + (patches - 0.5) * 0.42 + (abs(vAcross) - 0.55) * 0.12 - side * 0.08, 0.0, 1.0);
  vec3 c = season(t);
  c *= 1.0 + 0.09 * cos(fract(wave) * 6.2832 + 3.14159);
  c = mix(c, c * 0.55, smoothstep(0.74, 0.80, noise(vLeaf * 34.0 + vLook.y * 17.0)) * 0.3);
  c = mix(c, mix(c, vec3(1.0, 0.86, 0.72), 0.62), vein);
  c = mix(c, mix(c, vec3(0.96, 0.72, 0.62), 0.34), under);

  float light = dot(n, normalize(vec3(-0.45, -0.65, 0.62))) * 0.5 + 0.5;
  vec3 shade = c * vec3(0.42, 0.34, 0.42);
  c = mix(shade, c * 1.1, smoothstep(0.15, 0.85, light));
  c += pow(max(dot(n, normalize(vec3(-0.3, -0.45, 0.84))), 0.0), 26.0) * 0.12 * (1.0 - under);
  // Smooth the edge here. Multisampling the whole canvas looks the same, but slowed Firefox from about 160 to 120 frames a second on an integrated GPU.
  // Where the leaf is thinner than a pixel, leave it solid.
  float pixel = max(fwidth(vLeaf.x), 0.00001);
  float edge = mix(1.0, clamp((vWidth - abs(vLeaf.x)) / pixel, 0.0, 1.0), smoothstep(0.5, 1.5, vWidth / pixel));
  colour = vec4(c * edge, edge);
}`

// Shadows are the same leaves drawn flat: in one colour, with a soft edge. look.x is the strength.
// Each leaf hides the shadows behind it, right up to its faded edge. That leaves a light line around every leaf,
// so you can count them, and overlaps never get darker.
const shadowVertexSource = `#version 300 es
precision highp float;
layout(location=0) in vec2 grid;
layout(location=1) in vec4 place;
layout(location=2) in vec3 r0;
layout(location=3) in vec3 r1;
layout(location=4) in vec3 r2;
layout(location=5) in vec4 look;
uniform vec2 size;
uniform float time;
uniform float count;
out vec2 vLeaf;
// Half the leaf's width here, and how much its slant narrows the soft edge. Worked out per vertex to keep each pixel cheap.
out vec2 vEdge;
flat out float vStrength;
${shape}
void main() {
  vec3 p = surface(grid);
  float v = mix(-0.2, 1.06, grid.y);
  float w = halfWidth(min(v, 1.0));
  float slope = (halfWidth(min(v + 0.02, 1.0)) - halfWidth(min(v, 1.0) - 0.02)) / 0.04;
  p.xy = vec2(grid.x * (w + 0.02), v - 0.5);
  vEdge = vec2(w, 1.0 / sqrt(1.0 + slope * slope));
  vec2 screen = place.xy + (mat3(r0, r1, r2) * p * place.z).xy;
  gl_Position = vec4(screen / size * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.999 - 0.04 * place.w / count, 1.0);
  vLeaf = vec2(p.x, v);
  vStrength = look.x;
}`

const shadowFragmentSource = `#version 300 es
precision highp float;
in vec2 vLeaf;
in vec2 vEdge;
flat in float vStrength;
out vec4 colour;
void main() {
  float inside = (vEdge.x - abs(vLeaf.x)) * vEdge.y;
  float a = smoothstep(-0.026, 0.026, inside) * smoothstep(1.03, 0.97, vLeaf.y) * smoothstep(-0.18, -0.12, vLeaf.y) * vStrength;
  colour = vec4(vec3(0.59, 0.2, 0.16) * a, a);
}`

export function createLeafRenderer(canvas: HTMLCanvasElement) {
  const options: WebGLContextAttributes = { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' }
  // Chrome refuses the first request when it would have to draw in software. The second takes what there is.
  const fast = canvas.getContext('webgl2', { ...options, failIfMajorPerformanceCaveat: true }) as WebGL2RenderingContext | null
  const gl = fast ?? canvas.getContext('webgl2', options) as WebGL2RenderingContext | null
  if (!gl) return null

  const build = (vertex: string, fragment: string) => {
    const program = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program
    console.warn('Leaves are off:', gl.getProgramInfoLog(program))
    return null
  }
  const program = build(vertexSource, fragmentSource)
  const shadowProgram = build(shadowVertexSource, shadowFragmentSource)
  if (!program || !shadowProgram) return null

  const grid: number[] = []
  const index: number[] = []
  for (let row = 0; row <= ROWS; row++) {
    for (let column = 0; column <= COLUMNS; column++) {
      grid.push((column / COLUMNS) * 2 - 1, row / ROWS)
      if (row === ROWS || column === COLUMNS) continue
      const a = row * (COLUMNS + 1) + column
      const b = a + COLUMNS + 1
      index.push(a, b, a + 1, a + 1, b, b + 1)
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(grid), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  let offset = 0
  for (const [location, length] of [[1, 4], [2, 3], [3, 3], [4, 3], [5, 4]]) {
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, length, gl.FLOAT, false, FLOATS * 4, offset * 4)
    gl.vertexAttribDivisor(location, 1)
    offset += length
  }
  gl.enable(gl.DEPTH_TEST)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const sizeUniform = gl.getUniformLocation(program, 'size')
  const timeUniform = gl.getUniformLocation(program, 'time')
  const shadowSizeUniform = gl.getUniformLocation(shadowProgram, 'size')
  const shadowTimeUniform = gl.getUniformLocation(shadowProgram, 'time')
  const countUniform = gl.getUniformLocation(program, 'count')
  const shadowCountUniform = gl.getUniformLocation(shadowProgram, 'count')
  let empty = false

  return {
    /** `quality` is the most canvas pixels drawn per CSS pixel. */
    resize(width: number, height: number, quality: number) {
      const ratio = Math.min(window.devicePixelRatio || 1, quality)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.useProgram(shadowProgram)
      gl.uniform2f(shadowSizeUniform, width, height)
      gl.useProgram(program)
      gl.uniform2f(sizeUniform, width, height)
      empty = false
    },
    draw(data: Float32Array, count: number, shadows: Float32Array, shadowCount: number, time: number) {
      if (!count && !shadowCount && empty) return
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      empty = !count && !shadowCount
      if (shadowCount) {
        gl.useProgram(shadowProgram)
        // Shadows lie behind every leaf: their depths start where the leaves' end.
        gl.disable(gl.BLEND)
        gl.uniform1f(shadowTimeUniform, time)
        gl.uniform1f(shadowCountUniform, shadowCount)
        gl.bufferData(gl.ARRAY_BUFFER, shadows.subarray(0, shadowCount * FLOATS), gl.DYNAMIC_DRAW)
        gl.drawElementsInstanced(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0, shadowCount)
      }
      if (!count) return
      gl.useProgram(program)
      // Leaves are drawn from back to front, so their soft edges blend with whatever is behind.
      gl.enable(gl.BLEND)
      gl.uniform1f(timeUniform, time)
      gl.uniform1f(countUniform, count)
      gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, count * FLOATS), gl.DYNAMIC_DRAW)
      gl.drawElementsInstanced(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0, count)
    },
    software: !fast,
    destroy: () => gl.getExtension('WEBGL_lose_context')?.loseContext(),
  }
}

export type LeafRenderer = NonNullable<ReturnType<typeof createLeafRenderer>>
