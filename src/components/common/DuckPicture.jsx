import React from 'react';

// The debug duck in the prank window: 24x24 pixels, one letter per --pix-<letter> colour, '.' for none.
// Only the head changes between the three faces.
const HEADS = {
  helpful: [
    '........................',
    '.........kkkkk..........',
    '........kyyyyykk........',
    '.......kyykkkkkkk.......',
    '......kyyykyyyykk.......',
    '......kkkkkykwykkkk.....',
    '......kyyykykkykoook....',
    '......kyyykyyyykooook...',
    '......kyyykkkkkkoook....',
    '.......kyyyyyyyykkk.....'
  ],
  nosy: [
    '........................',
    '.........kkkkk..........',
    '........kyyyyykk........',
    '.......kyykkkkkkk.......',
    '......kyyykkyyykk.......',
    '......kkkkkyooykkkk.....',
    '......kyyykykkykoook....',
    '......kyyykyyyykooook...',
    '......kyyykkkkkkoook....',
    '.......kyyyyyyyykkk.....'
  ],
  caught: [
    '........................',
    '.........kkkkk..........',
    '........kyyyyyk.........',
    '.....k.kyyykkkyk........',
    '....klkyyykkkkkkk.......',
    '....kllyyykwkwykkkk.....',
    '.....kkkkkkwwwykoook....',
    '......kyyykyyyykooook...',
    '......kyyykyyyykoook....',
    '.......kyykkkkkkkkk.....'
  ]
};
const BODY = [
  '.k......kyyyyyyk........',
  'kyk....kkyyyyyykkk......',
  'kyykkkkyyyyyyyyyyykk....',
  'kyyyyyyyyyyyyyyyyyyyk...',
  'kyyyyyyyyyyyyyyyyyyyyk..',
  'kyyyyyyyooooyyyyyyyyyk..',
  '.kyyyyyyyoooooyyyyyyyk..',
  '.kyyyyyyyyyyyyyyyyyyyk..',
  '..kyyyyyyyyyyyyyyyyyk...',
  '...kyyyyyyyyyyyyyyyyk...',
  '....kyyyyyyyyyyyyyyk....',
  '.....kkkkkkkkkkkkkk.....',
  '........................',
  '........................'
];
const LABELS = { helpful: 'looking helpful', nosy: 'reading your details', caught: 'caught out' };

// One <path> per colour, like RetroIcon.
function colourPaths(rows) {
  const paths = {};
  rows.forEach((row, y) => [...row.matchAll(/([a-z])\1*/g)].forEach(({ 0: run, 1: colour, index }) => {
    paths[colour] = (paths[colour] || '') + `M${index} ${y}h${run.length}v1h-${run.length}z`;
  }));
  return Object.entries(paths);
}
const FACES = Object.fromEntries(Object.entries(HEADS).map(([face, head]) => [face, colourPaths([...head, ...BODY])]));

export default function DuckPicture({ face }) {
  return <svg className="ask-duck" data-face={face} viewBox="0 0 24 24" role="img" aria-label={'A rubber duck, ' + LABELS[face]} shapeRendering="crispEdges">
    {FACES[face].map(([colour, d]) => <path key={colour} d={d} fill={'var(--pix-' + colour + ')'} />)}
  </svg>;
}
