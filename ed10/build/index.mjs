import * as A from './ed10.mjs';
export const SEGMENTS = A.SEGMENTS;
export const BUILDERS = Object.fromEntries(['cold', 'combo1', 'nest', 'front', 'headlead', 'lead', 'wire', 'palava', 'thennow', 'headteam', 'team', 'editor', 'headletters', 'letters', 'dispatch', 'credits'].filter((k) => A.BUILDERS[k]).map((k) => [k, A.BUILDERS[k]]));
