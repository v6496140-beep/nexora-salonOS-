import { useEffect, useRef } from "react";

const vsSource = `
    attribute vec4 a_position;
    varying vec2 v_texCoord;
    void main() {
        gl_Position = a_position;
        v_texCoord = a_position.xy * 0.5 + 0.5;
    }
`;

const fsSource = `
    precision highp float;
    varying vec2 v_texCoord;
    uniform float u_time;
    uniform vec2 u_resolution;

    void main() {
        vec2 uv = v_texCoord;
        
        // Background base: Smooth premium gradient
        vec3 color1 = vec3(0.1, 0.0, 0.04); // Deep Nexora Pink
        vec3 color2 = vec3(0.05, 0.01, 0.03); // Near Black
        
        // Organic breathing oscillations (slow, harmonic rhythms)
        float breath1 = 0.5 + 0.5 * sin(u_time * 0.75);
        float breath2 = 0.5 + 0.5 * sin(u_time * 0.55 + 1.8);
        float pulseCenter = 0.5 + 0.5 * sin(u_time * 0.9 + 3.14);

        // Moving ambient orbs with breathing radius and intensity
        float orbRadius1 = 0.55 + 0.12 * breath1;
        float orbRadius2 = 0.45 + 0.10 * breath2;

        float orb1 = smoothstep(orbRadius1, 0.0, distance(uv, vec2(0.8 + 0.1 * cos(u_time * 0.4), 0.8 + 0.1 * sin(u_time * 0.5))));
        float orb2 = smoothstep(orbRadius2, 0.0, distance(uv, vec2(0.2 + 0.1 * sin(u_time * 0.3), 0.2 + 0.1 * cos(u_time * 0.4))));
        
        // Central subtle radiant warmth bloom
        float centerGlow = smoothstep(0.7, 0.0, distance(uv, vec2(0.5, 0.45))) * (0.15 + 0.10 * pulseCenter);

        // Modulate orb weights dynamically to produce an organic living glow
        float weight1 = 0.25 + 0.15 * breath1;
        float weight2 = 0.18 + 0.12 * breath2;
        
        vec3 finalColor = mix(color2, color1, uv.y + orb1 * weight1 + orb2 * weight2 + centerGlow);
        
        // Subtle animated particles (simulated in shader)
        float particles = 0.0;
        for(float i = 0.0; i < 5.0; i++) {
            vec2 pPos = vec2(fract(sin(i * 453.1) * 1000.0), fract(cos(i * 123.4) * 1000.0));
            pPos.y = fract(pPos.y - u_time * 0.05);
            float p = smoothstep(0.005, 0.0, distance(uv, pPos));
            particles += p * (0.5 + 0.5 * sin(u_time + i));
        }
        finalColor += particles * 0.2;

        gl_FragColor = vec4(finalColor, 1.0);
    }
`;

export default function WebGLBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl");
    if (!gl) return;

    function createShader(gl: WebGLRenderingContext, type: number, source: string) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fsSource);

    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    const positions = [
      -1.0, -1.0,
       1.0, -1.0,
      -1.0,  1.0,
      -1.0,  1.0,
       1.0, -1.0,
       1.0,  1.0,
    ];
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const timeLocation = gl.getUniformLocation(program, "u_time");
    const resolutionLocation = gl.getUniformLocation(program, "u_resolution");

    let animationFrameId: number;

    const resize = () => {
      const displayWidth = canvas.clientWidth;
      const displayHeight = canvas.clientHeight;
      if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
        canvas.width = displayWidth;
        canvas.height = displayHeight;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const render = (time: number) => {
      resize();
      gl.uniform1f(timeLocation, time * 0.001);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
    />
  );
}
