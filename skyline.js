// A repeatable pixel skyline, drawn once at low resolution for crisp scaling.
(() => {
  const canvas = document.querySelector('.hero canvas');
  const ctx = canvas.getContext('2d');
  let seed = 72;
  function roll(n) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor(seed / 4294967296 * n);
  }
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  const sky = ctx.createLinearGradient(0, 0, 0, 77);
  ['#191d55', '#38327c', '#7652a1', '#ee90b1', '#ffbc99'].forEach((color, i) => sky.addColorStop(i / 4, color));
  rect(0, 0, 448, 84, sky);
  for (let i = 0; i < 150; i++) rect(roll(448), roll(47), 1, 1, ['#ffffff96', '#fac9f8', '#938ddd'][roll(3)]);
  for (const [x, y] of [[207,21],[297,10],[410,24],[361,14],[258,31],[326,37],[388,42],[224,8]]) {
    rect(x - 2, y, 5, 1, '#ffefd4');
    rect(x, y - 2, 1, 5, '#ffefd4');
    rect(x - 1, y - 1, 3, 3, '#fff9ef63');
  }
  const glow = ctx.createRadialGradient(269, 21, 3, 269, 21, 24);
  glow.addColorStop(0, '#ffbf8680');
  glow.addColorStop(1, '#ffd48100');
  rect(243, 0, 52, 47, glow);
  for (let x = -10; x <= 10; x++) {
    for (let y = -10; y <= 10; y++) {
      if (x*x + y*y <= 103 && (x-4)**2 + (y+4)**2 > 82) rect(269+x, 21+y, 1, 1, '#fff1c4');
    }
  }
  for (const [x, y, size] of [[165,25,44],[297,30,32],[392,18,25],[372,38,60],[210,40,67],[255,45,24],[133,49,98]]) {
    for (let i = 0; i < size; i += 4) {
      const height = Math.round(Math.sin(Math.PI * i / size) * (3 + roll(5)));
      rect(x+i, y-height, 6, height+1, '#a178d5');
      rect(x+i, y-height+2, 6, height, '#775bb5');
    }
    rect(x-6, y+1, size+10, 1, '#d293da');
    rect(x+8, y+4, size-9, 1, '#bf85cd');
  }
  function city(level, minWidth, width, height, shadow, light, windows) {
    for (let x = 0; x < 448;) {
      const w = minWidth + roll(width);
      const y = level - roll(height);
      rect(x, y, w, 84-y, shadow);
      rect(x, y, 2, 84-y, light);
      rect(x, y, w, 1, light);
      if (roll(2)) rect(x+2, y-3, w-5, 3, shadow);
      if (!roll(4)) {
        rect(x+4, y-10, 1, 10, shadow);
        rect(x+4, y-10, 1, 1, '#ff99ae');
      }
      for (let i = 3; i < w-1; i += 4) {
        for (let j = y+3; j < 84; j += 4) {
          if (!roll(3)) rect(x+i, j, 2, 2, windows[roll(windows.length)]);
        }
      }
      x += w;
    }
  }
  city(66, 7, 9, 21, '#74529a', '#a175bb', ['#d098cc','#ae80c3']);
  city(78, 10, 13, 24, '#393066', '#574482', ['#ef9ab6','#907bcb','#6953a3']);
  city(85, 13, 16, 19, '#161938', '#30285d', ['#ffc488','#7865bb','#595198','#75c2db']);
  // Foreground rooftop, with a small railing and warm reflections.
  rect(311, 74, 89, 10, '#12132a');
  rect(311, 74, 89, 1, '#d68abf');
  rect(314, 76, 83, 1, '#69549e');
  for (const x of [314, 374]) {
    rect(x, 64, 22, 1, '#1e1a41');
    for (let i = 0; i < 22; i += 7) rect(x+i, 65, 1, 9, '#1e1a41');
  }
})();
