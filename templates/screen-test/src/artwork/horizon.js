/* exported paintLake, terrain */
// Original engraving of a fictional lake. Coordinates are in a 1000 × 1000 square.
// The UI and its optional wide stage use the same drawing routine at different crops.
function paintLake(canvas, phase = 0, wide = false) {
  const g = canvas.getContext('2d');
  let seed = 722;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const normal = () => (rand() + rand() + rand() - 1.5);
  const width = wide ? 1550 : 1000;
  const light = [
    ['#282138','#84424c','#f96a40','#ffac54','#ffe597','#fee496','#f27b40','#49233f'],
    ['#241c3c','#963e68','#ee6254','#f8916b','#fda272','#ff8f60','#c84353','#4c274b'],
    ['#11172c','#33335b','#8c578d','#fe7465','#fda484','#c95665','#934755','#302243'],
  ][phase];
  g.scale(canvas.width / width, canvas.height / 1000);
  function gradient(y, end, colors) {
    const fill = g.createLinearGradient(0, y, 0, end);
    colors.forEach((c,i) => fill.addColorStop(i / (colors.length - 1), c));
    return fill;
  }
  g.fillStyle = gradient(0, 1000, light);
  g.fillRect(0, 0, width, 1000);
  const xSun = wide ? 552 + phase * 62 : 635 + phase * 70;
  const ySun = wide ? 471 + phase * 43 : 418 + phase * 67;
  const r = wide ? 156 : 74;
  const haze = g.createRadialGradient(xSun, ySun, 8, xSun, ySun, 532);
  haze.addColorStop(0, '#fffbbadd');
  haze.addColorStop(.42, phase ? '#ff99704f' : '#ffbe643d');
  haze.addColorStop(1, '#ffbea000');
  g.fillStyle = haze;
  g.fillRect(0,0,width,1000);
  for (let i = 0; i < 450; i++) {
    g.fillStyle = 'rgba(255,255,243,' + (rand() * .8) + ')';
    g.fillRect(rand() * width, rand() * 307, 1.6, 1.6);
  }
  g.fillStyle = gradient(ySun-r,ySun+r,phase ? ['#fff1c6','#ffb066'] : ['#fffadb','#ffd467']);
  g.beginPath(); g.arc(xSun, ySun, r, 0, Math.PI*2); g.fill();
  // Wind streaks.
  for (let i=0; i<56; i++) {
    let x = rand() * width, y = 200 + rand() * 343, span = rand() * 130;
    for (let j = 0; j < 18; j++) {
      g.fillStyle = i % 3 ? '#ffd99813' : '#7620430a';
      const offset = normal() * span;
      g.fillRect(x+offset,y+normal()*6-offset*.04,rand()*span,.8 + rand()*3);
    }
  }

  // Each silhouette is recursively displaced between hand-placed summit points.
  function ridge(points, base, top, bottom, forest=0, scale=1) {
    const heights = [];
    function subdivide(x0,y0,x1,y1) {
      if (x1-x0 <= 1) { heights[x0]=y0; return; }
      const x = (x1+x0)>>1;
      const y = (y1+y0) * .5 + normal() * Math.pow(x1-x0,.76) * scale;
      subdivide(x0,y0,x,y); subdivide(x,y,x1,y1);
    }
    for (let k=1;k<points.length;k++) subdivide(...points[k-1],...points[k]);
    g.fillStyle = gradient(Math.min(...heights), base, [top,bottom]);
    g.beginPath(); g.moveTo(0,base);
    for (let x = 0; x<width; x++) g.lineTo(x,heights[x]);
    g.lineTo(width,base); g.fill();
    if (!forest) return;
    g.fillStyle=top;
    for (let x=0;x<width;x+=1+rand()*forest*.08) {
      const h = (rand()**2+.15) * forest;
      const y = heights[Math.floor(x)] + h*.25;
      g.beginPath(); g.moveTo(x-h*.15,y); g.lineTo(x,y-h); g.lineTo(x+h*.15,y); g.fill();
    }
  }
  const end = width;
  g.globalAlpha=.46;
  ridge([[0,487],[132,380],[375,490],[453,460],[615,546],[775,466],[926,542],[end,290]],680,'#a22744','#ff9a5c',0,.9);
  g.globalAlpha=.78;
  ridge([[0,346],[134,424],[216,396],[380,500],[605,565],[728,550],[890,486],[end,302]],680,'#812442','#f5804c');
  g.globalAlpha=.86;
  ridge([[0,291],[186,445],[250,427],[371,504],[420,488],[624,590],[839,526],[end,394]],680,'#64223e','#cc4d3e',0,.79);
  g.globalAlpha=1;
  ridge([[0,456],[120,469],[322,570],[542,618],[746,570],[885,506],[end,402]],680,'#59203b','#a83937',6,.47);
  ridge([[0,363],[109,411],[300,560],[552,638],[745,629],[865,589],[end,523]],680,'#391a35','#682239',10,.45);
  ridge([[0,498],[264,581],[494,650],[695,666],[end,516]],680,'#301830','#461b31',11,.38);
  // Reflections.
  g.fillStyle = gradient(680,990,[phase===2?'#d96365':'#ff9960','#b13945','#451b37','#160f24']);
  g.fillRect(0,680,width,325);
  for(let i=0; i<4400; i++) {
    const y = rand()**2*298;
    const x = rand()*width;
    g.fillStyle = i%3 ? '#ffe5b322' : '#35193244';
    g.fillRect(x,681+y,rand()*(11+y*.13),.6+rand()*y*.018);
  }
  for(let i=0; i<440; i++) {
    const y = rand()**2*218;
    const x = xSun + normal()*(r*.58+y*.6);
    g.fillStyle = phase===2 ? '#ffbe994f' : '#fff5bda8';
    g.fillRect(x,681+y,rand()*(14+y*.06),.3+rand()*2.3);
  }
  ridge([[0,512],[180,580],[346,655],[540,719],[end,963]],990,'#241427','#271427',19,.34);
  ridge([[0,1100],[340,876],[674,736],[870,694],[end,600]],1200,'#201126','#100e18',23,.29);
  ridge([[0,699],[100,766],[393,827],[721,950],[end,1023]],1200,'#160f1f','#100f17',52,.35);
  // Pinpricks of paper grain.
  const data = g.getImageData(0,0,canvas.width,canvas.height);
  for(let i=0;i<data.data.length;i+=4) {
    const n = normal() * (wide ? 5 : 10);
    for(let c=0;c<3;c++) data.data[i+c]+=n;
  }
  g.putImageData(data,0,0);
}

// Topographic lines for the saved field map. Fictional elevation field.
function terrain(canvas) {
  const g = canvas.getContext('2d');
  g.scale(canvas.width/390,canvas.height/390);
  g.fillStyle='#2c2529'; g.fillRect(0,0,390,390);
  for(let k=0;k<110;k++) {
    const delta=k*4;
    g.strokeStyle=k%5===0?'#856151':'#5c4641';
    g.lineWidth=k%5===0?1:.55;
    g.beginPath();
    for(let y=-2;y<394;y++) {
      const x = delta-9 + 20*Math.sin(y*.034 + delta*.02)+15*Math.cos(y*.046)+48*Math.cos(y*.013+delta*.019)+3*Math.sin(y*.196+delta*.063);
      g.lineTo(x,y);
    }
    g.stroke();
  }
  g.fillStyle='#1b2431'; g.strokeStyle='#43607a';
  g.beginPath(); g.moveTo(298,0); g.bezierCurveTo(170,115,311,93,136,154); g.bezierCurveTo(65,177,114,214,171,196); g.bezierCurveTo(294,157,264,247,443,97); g.lineTo(430,0); g.closePath(); g.fill(); g.stroke();
}
