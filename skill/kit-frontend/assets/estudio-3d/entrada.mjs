// Pacote do estúdio 3D: só o que a cena usa, num arquivo que abre sem servidor de módulos.
// Monte numa pasta de trabalho (fora do projeto, se preferir):
//   npm install --save-exact three@0.187.0 three-gpu-pathtracer@0.0.31 three-mesh-bvh@0.10.1 esbuild@0.28.2
//   npx esbuild entrada.mjs --bundle --minify --format=iife --outfile=vendor/estudio.min.js
// Os quatro pacotes usam MIT. Mantenha o lockfile porque a API WebGPU ainda muda.
import * as THREE from 'three/webgpu';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { WebGPUPathTracer } from 'three-gpu-pathtracer/webgpu';
import { GradientEquirectTexture } from 'three-gpu-pathtracer';

window.ESTUDIO = { THREE, RoundedBoxGeometry, WebGPUPathTracer, GradientEquirectTexture };
