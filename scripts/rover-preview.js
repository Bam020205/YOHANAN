import { mountStudio } from 'asciify-engine/studio';

const panel = document.querySelector('.rover-preview');
const canvas = panel.querySelector('canvas');
const still = panel.querySelector('img');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let inView = false;
let started = false;
let disposed = false;
let studio;
const settings = {
  version: 1, aspectRatio: 'original', style: 'dots', cellSize: 7, charset: ' .:-=+*#%@',
  colorMode: 'source', ink: '#e6e3da',
  print: {density: 1, weight: 1, angle: -35, roughness: .35, invert: false, secondaryInk: '#ec6752', registration: .2, seed: 7},
  warps: [], warpEdge: 'clamp', crop: {x:.5,y:.5,zoom:1,rotation:0},
  backdrop: {mode:'transparent',opacity:0},
  color: {brightness:.05,contrast:1.2,saturation:1.2,levels:'auto'},
  dither: {algorithm:'atkinson',palette:'original',colors:['#080808','#e6e3da'],amount:1,scale:4,threshold:.5,motion:'none',speed:1,direction:45,colorSpace:'rgb'},
  mask:{enabled:false,invert:false,shapes:[]}, lights:[], effects:{characterBloom:0},
  motion:{type:'none',speed:1,amount:1},hover:{effect:'trail',strength:.8,radius:.42,edgeSafe:false}
};
function sync() {
  studio?.pause(!inView || reduced.matches || document.body.classList.contains('motion-off') || document.hidden);
}
async function start() {
  const mounted = await mountStudio(canvas, still.src, {settings,maxDimension:960});
  if (disposed) {
    mounted.destroy();
    return;
  }
  studio = mounted;
  studio.redraw();
  still.hidden = true;
  sync();
}
const visibility = new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  if (inView && !started) {
    started = true;
    start().catch(() => {canvas.hidden = true; still.hidden = false});
  }
  sync();
});
visibility.observe(panel);
const motion = new MutationObserver(sync);
motion.observe(document.body,{attributes:true,attributeFilter:['class']});
reduced.addEventListener('change',sync);
document.addEventListener('visibilitychange',sync);
window.addEventListener('pagehide',event => {
  if (event.persisted) return;
  disposed = true;
  visibility.disconnect();
  motion.disconnect();
  reduced.removeEventListener('change',sync);
  document.removeEventListener('visibilitychange',sync);
  studio?.destroy();
});
