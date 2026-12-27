import { useEffect, useRef } from "react";

// The animated backdrop: blue strands of light drawn on a <canvas> with WebGL,
// plus a faint grid, a soft glow and a vignette (styled in index.css).
// If WebGL isn't available the CSS layers still look fine on their own.

const VERTEX = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

// Runs once per pixel. Each strand is a wavy line; pixels near it glow.
const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform vec2 uMouse;
uniform float uTime;
uniform float uScroll;

const vec3 BLUE = vec3(0.32, 0.60, 1.0);
const vec3 INK = vec3(0.020, 0.039, 0.086);

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uSize) / uSize.y;
  vec2 m = (uMouse - 0.5) * vec2(uSize.x / uSize.y, 1.0);
  float t = uTime * 0.07;

  // Strands bend gently away from the pointer
  vec2 away = p - m;
  p += away * 0.10 * exp(-dot(away, away) * 7.0);

  float light = 0.0;
  for (int i = 0; i < 6; i++) {
    float k = float(i);
    float angle = 0.45 + k * 0.33 + 0.22 * sin(t + k * 1.7) + uScroll * 0.55;
    float c = cos(angle), s = sin(angle);
    vec2 q = vec2(c * p.x + s * p.y, -s * p.x + c * p.y);

    float curve = 0.24 * sin(q.x * 1.7 + t * 1.6 + k * 2.1)
                + 0.12 * (noise(vec2(q.x * 1.6 + k * 9.0, t * 1.3)) - 0.5)
                + (k - 2.5) * 0.13;
    float d = abs(q.y - curve);

    // Focus changes along the strand: sharp in places, blurred in others
    float width = mix(0.0015, 0.022, pow(noise(vec2(q.x * 1.8 - t, k * 5.3)), 2.0));
    // Only parts of each strand are lit, and those parts travel
    float lit = smoothstep(0.52, 0.88, noise(vec2(q.x * 1.5 + t * 2.2 + k * 13.0, k * 3.1 + t * 0.6)));

    light += lit * (0.42 * exp(-d * d / (width * width)) + 0.05 * exp(-d * 11.0));
  }

  vec3 color = INK + BLUE * light * 0.62 + vec3(0.85, 0.93, 1.0) * light * light * 0.18;
  color += BLUE * 0.035 * exp(-dot(away, away) * 6.0);
  color += (hash(gl_FragCoord.xy) - 0.5) / 160.0; // tiny grain hides color banding
  gl_FragColor = vec4(color, 1.0);
}`;

function createProgram(gl) {
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export default function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    const program = gl && createProgram(gl);
    if (!program) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name) => gl.getUniformLocation(program, name);
    const uSize = uniform("uSize");
    const uMouse = uniform("uMouse");
    const uTime = uniform("uTime");
    const uScroll = uniform("uScroll");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: 0.5, y: 0.5 };
    const mouse = { x: 0.5, y: 0.5 };
    let scroll = window.scrollY / window.innerHeight;
    let frame = 0;

    const draw = (ms) => {
      // Ease toward the real pointer / scroll position so movement feels smooth
      mouse.x += (target.x - mouse.x) * 0.05;
      mouse.y += (target.y - mouse.y) * 0.05;
      scroll += (window.scrollY / window.innerHeight - scroll) * 0.06;
      gl.uniform2f(uSize, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uTime, 40 + ms / 1000);
      gl.uniform1f(uScroll, still ? 0 : scroll);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (ms) => {
      draw(ms);
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      // Drawn below full resolution: the light is soft, and it saves battery
      canvas.width = Math.round(window.innerWidth * 0.75);
      canvas.height = Math.round(window.innerHeight * 0.75);
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (still) draw(0);
    };

    const onPointer = (e) => {
      target.x = e.clientX / window.innerWidth;
      target.y = 1 - e.clientY / window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);
    if (!still) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      frame = requestAnimationFrame(loop); // browsers pause this in hidden tabs
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="bg-grid absolute inset-0" />
      <div className="bg-glow absolute inset-0" />
      <div className="bg-vignette absolute inset-0" />
    </div>
  );
}
