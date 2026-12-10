import React, { useLayoutEffect, useRef } from 'react';
import './auth-illustration.css';

const sceneWidth = 480;
const sceneHeight = 515;

function trace(context, points, close = false) {
  context.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  });
  if (close) context.closePath();
}

function line(context, points, color, width = 1) {
  trace(context, points);
  context.strokeStyle = color;
  context.lineWidth = width;
  context.stroke();
}

function glass(context, points, stops, rim, reflections = []) {
  const [top, , bottom] = points;
  const gradient = context.createLinearGradient(top[0], top[1], bottom[0], bottom[1]);
  stops.forEach(([offset, color]) => gradient.addColorStop(offset, color));
  trace(context, points, true);
  context.fillStyle = gradient;
  context.fill();
  context.save();
  context.clip();
  reflections.forEach(([x, y, radius, color]) => {
    const light = context.createRadialGradient(x, y, 0, x, y, radius);
    light.addColorStop(0, color);
    light.addColorStop(1, color.slice(0, 7) + '00');
    context.fillStyle = light;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  });
  context.restore();
  context.strokeStyle = rim;
  context.lineWidth = 1.6;
  context.stroke();
}

function drawGrid(context) {
  const diagonals = [
    { slope: -0.57, offsets: [165, 255, 321, 433, 499, 558, 613, 682] },
    { slope: 0.57, offsets: [-125, -40, 50, 109, 196, 280, 340] },
  ];
  diagonals.forEach(({ slope, offsets }) => {
    offsets.forEach(y => line(context, [[0, y], [sceneWidth, y + sceneWidth * slope]], '#6c9bbb0f', .7));
  });
  [154, 306, 416].forEach(x => line(context, [[x, 0], [x, sceneHeight]], '#6c9bbb12', .7));
}

function drawRows(context, x, y, rowWidths, color, slope = .55) {
  rowWidths.forEach((width, index) => {
    const rowY = y + index * 5.4;
    line(context, [[x, rowY], [x + width, rowY + width * slope]], color, 2.3);
  });
}

function drawTable(context, x, y, width, rows, paleRows = 1) {
  const rise = width * .55;
  const rowHeight = 11;
  const column = width * .17;
  for (let row = 0; row < rows; row++) {
    const top = y + row * (rowHeight + 3);
    const bright = row < paleRows;
    trace(context, [[x, top], [x + width, top + rise], [x + width, top + rise + rowHeight], [x, top + rowHeight]], true);
    context.fillStyle = bright ? '#a6cafa24' : '#08172619';
    context.strokeStyle = bright ? '#b0d5f354' : '#0e213f59';
    context.lineWidth = .8;
    context.fill();
    context.stroke();
    for (let cell = 1; cell < 6; cell++) {
      line(context, [[x + column * cell, top + column * cell * .55], [x + column * cell, top + column * cell * .55 + rowHeight]], '#abc9eb23', .55);
    }
  }
}

function drawCircuit(context, points, dotIndexes, color, wireWidth = .8, dotSize = 3) {
  line(context, points, color, wireWidth);
  dotIndexes.forEach(index => {
    const [x, y] = points[index];
    context.beginPath();
    context.arc(x, y, dotSize, 0, Math.PI * 2);
    context.fillStyle = color;
    context.fill();
    context.beginPath();
    context.arc(x - .65, y - .65, dotSize * .47, 0, Math.PI * 2);
    context.fillStyle = '#c0f7ff61';
    context.fill();
  });
}

function drawBeam(context) {
  const start = [0, 120];
  const end = [sceneWidth, 384];
  const mid = [241, 252.5];
  const angle = Math.atan2(end[1] - start[1], end[0] - start[0]);
  context.save();
  context.translate(...mid);
  context.rotate(angle);
  context.globalCompositeOperation = 'screen';

  const halo = context.createLinearGradient(0, -34, 0, 34);
  halo.addColorStop(0, '#1431f500');
  halo.addColorStop(.33, '#123fdb26');
  halo.addColorStop(.45, '#1262fc7b');
  halo.addColorStop(.5, '#27a6e6d9');
  halo.addColorStop(.55, '#1262fc7b');
  halo.addColorStop(.67, '#123fdb26');
  halo.addColorStop(1, '#1431f500');
  context.fillStyle = halo;
  context.fillRect(-300, -34, 600, 68);

  const focus = context.createRadialGradient(0, 0, 0, 0, 0, 89);
  focus.addColorStop(0, '#a7fffc');
  focus.addColorStop(.58, '#69e9ffd9');
  focus.addColorStop(1, '#177fff00');
  context.scale(1.8, .12);
  context.fillStyle = focus;
  context.fillRect(-90, -90, 180, 180);
  context.restore();
}

function drawArtwork(context) {
  drawGrid(context);
  const blue = '#55d6efb7';
  const violet = '#a272f2b8';
  context.lineJoin = 'round';
  context.lineCap = 'round';

  line(context, [[251, 44], [405, 135], [403, 394], [250, 307], [251, 44]], '#53728d44');
  glass(context, [[238, 37], [395, 120], [393, 377], [237, 292]], [
    [0, '#a3b6c153'], [.37, '#64839a6e'], [.72, '#4261875c'], [1, '#37445d48'],
  ], '#a2b5c348', [[361, 200, 75, '#5877a22c']]);
  drawRows(context, 251, 91, [51, 42, 33], '#d5e0e233');
  drawRows(context, 361, 123, [22, 17], '#d5e0e229');
  drawTable(context, 250, 92, 132, 10, 0);
  drawCircuit(context, [[332, 157], [332, 134], [405, 173], [405, 259], [344, 224]], [1, 2, 3], blue, .75, 3.8);
  drawCircuit(context, [[342, 151], [342, 126], [418, 167], [418, 253], [352, 217]], [], '#8fcfff5c', .7);

  glass(context, [[62, 382], [181, 310], [332, 414], [229, 480]], [
    [0, '#455a764c'], [.55, '#819eac44'], [1, '#354b6b80'],
  ], '#93afcb51');
  line(context, [[56, 409], [180, 330], [333, 437], [228, 503], [56, 409]], '#4b6e9050', .7);
  drawRows(context, 116, 373, [52, 41, 43, 27], '#bacce742');
  drawRows(context, 261, 415, [23, 19, 14], '#c6dcf045');
  drawCircuit(context, [[178, 423], [221, 398], [303, 413], [246, 449], [178, 423]], [0, 1, 2, 3], '#8075c877', .8, 2.7);
  drawCircuit(context, [[214, 397], [246, 380], [303, 413], [272, 431], [214, 397]], [0, 1, 2], '#5bd6df6e', .75, 2.5);

  glass(context, [[181, 84], [345, 171], [344, 413], [180, 330]], [
    [0, '#59646bae'], [.28, '#536a81df'], [.64, '#7895b96f'], [1, '#3d535e70'],
  ], '#a6c1d466', [[324, 200, 90, '#94b9f04a'], [215, 234, 58, '#3f73e665'], [341, 308, 65, '#245bff5c']]);
  context.save();
  context.translate(202, 119);
  context.rotate(-.44);
  context.beginPath();
  context.ellipse(0, 0, 8.5, 12, 0, 0, Math.PI * 2);
  context.fillStyle = '#afaeb41b';
  context.fill();
  context.strokeStyle = '#d2e5ed37';
  context.lineWidth = .8;
  context.stroke();
  context.restore();
  drawRows(context, 195, 153, [46, 46, 36, 30], '#ccdae54a');
  drawRows(context, 300, 167, [29, 29, 19], '#caddf34a');
  drawTable(context, 195, 196, 135, 7);
  drawCircuit(context, [[285, 189], [330, 213], [330, 233], [285, 209], [285, 189]], [0, 1, 2, 3], violet, .85, 2.3);
  drawRows(context, 291, 198, [23, 17], '#d9dbec3a');
  drawCircuit(context, [[42, 278], [174, 201], [174, 235], [55, 302], [226, 401], [331, 354], [331, 314]], [0, 4, 5], '#a76bfa90', .8, 3.3);
  drawCircuit(context, [[63, 338], [167, 275], [331, 354], [266, 394], [63, 338]], [0, 2], '#45b9d895', .75, 2.8);

  glass(context, [[71, 293], [181, 229], [330, 326], [215, 380]], [
    [0, '#56729996'], [.38, '#42576eca'], [.76, '#849bb69b'], [1, '#41547797'],
  ], '#bdcfe68c', [[188, 243, 75, '#275bfcbb'], [223, 269, 45, '#418dffc4'], [239, 316, 79, '#a1b5d63d']]);
  drawRows(context, 108, 284, [76, 78, 77, 48], '#c6d8e76b');
  drawRows(context, 279, 312, [22, 22], '#b6d8ed60');
  drawCircuit(context, [[221, 304], [232, 297], [281, 321], [287, 326], [276, 333], [221, 304]], [0, 1, 3, 4], '#67e0f4ab', .85, 2.3);
  drawBeam(context);
}

export default function AuthIllustration({ signup = false, reset = false }) {
  const artwork = useRef(null);

  useLayoutEffect(() => {
    const context = artwork.current.getContext('2d');
    if (!context) return;
    context.setTransform(2, 0, 0, 2, 0, 0);
    context.clearRect(0, 0, sceneWidth, sceneHeight);
    drawArtwork(context);
  }, []);

  return (
    <aside className={['auth-illustration', signup && 'auth-illustration-signup', reset && 'auth-illustration-reset'].filter(Boolean).join(' ')}>
      <canvas ref={artwork} className="auth-artwork" width={sceneWidth * 2} height={sceneHeight * 2} aria-hidden="true" />
      <div>
        {reset && <p className="auth-illustration-label">Hybrid OCR reconciliation</p>}
        <h2>Every invoice &amp; margin note, verified before payout.</h2>
      </div>
      <div className="auth-illustration-details">
        <p>Cross-check purchase orders, delivery receipts, invoices, and payment records with full optical traceability.</p>
        <dl className="auth-stats">
          {reset ? (
            <>
              <div><dt>99.2%</dt><dd>PaddleOCR tables</dd></div>
              <div><dt>94.8%</dt><dd>TrOCR margin notes</dd></div>
              <div><dt>4-Way</dt><dd>Doc verification</dd></div>
            </>
          ) : (
            <>
              <div><dt>4-Way</dt><dd>Doc verification</dd></div>
              <div><dt>2FA</dt><dd>Protected access</dd></div>
              <div><dt>PHP</dt><dd>Default ledger</dd></div>
            </>
          )}
        </dl>
      </div>
    </aside>
  );
}
