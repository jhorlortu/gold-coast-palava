import { Part } from '/home/user/gcp/build/lib.mjs';
import * as D from './ed5d.mjs';
const names = ['streetNight', 'gateSoldiers', 'diningRoom', 'vanGate', 'plainsStorm', 'councilRoom', 'tribunalHall', 'prisonWall', 'rangeDawn', 'portYard', 'rainyGate'];
const p = new Part({ id: 'scenetest', dur: names.length * 3, T0: 0 });
names.forEach((n, i) => p.scene(i * 3, i * 3 + 2.9, D[n](p, i * 3, i * 3 + 3, n === 'plainsStorm' ? { fireAt: i * 3 } : n === 'rangeDawn' ? { recorderAt: i * 3 } : n === 'streetNight' ? { roadblock: true } : {}), { bg: 'none', enter: 'cut', drift: 0 }));
p.write('/home/user/gcp/ed5/build/hf/scenetest');
