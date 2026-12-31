/* 格物 · 30 考点专属实验数据（由 content/labs/m1..m6.js 合并生成，请改作者源后重跑 tools/build-labs.mjs） */
/* 格物·高中物理 · M1 力学基础 专属实验作者源（T01–T04）
 * 每个实验包含完整讲义字段与 mount(root, api) 交互实验台。
 * 仅依赖引擎注入的 api（fmt/clamp/raf 等）与共享 CSS 类；所有查询从 root 开始。
 */
(function () {
  'use strict';

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T01-lab',
    topicId: 'T01',
    title: '探究小车速度随时间变化的规律',
    type: '教材实验',
    tagline: '用打点计时器记录小车运动，作出 v–t 图像并求加速度。',
    aim: '用打点计时器记录小车在钩码拉动下沿长木板运动的纸带，测量各计数点的瞬时速度，作出 v–t 图像，探究小车速度随时间变化的规律，并由图线的斜率求出加速度。',
    equipment: [
      '电磁打点计时器（或电火花计时器）及 50 Hz 低压交流电源',
      '一端带定滑轮的长木板、小车、细绳、钩码（或槽码）',
      '纸带、复写纸（电火花计时器用墨粉纸盘）、刻度尺',
      '导线、开关、坐标纸（或数据处理终端）'
    ],
    principle: '小车在恒定拉力作用下沿长木板做匀变速直线运动，打点计时器每隔 T₀ = 0.02 s 打一个点，纸带上相邻点的时间间隔固定。若小车做匀加速直线运动，则速度与时间满足 v = v₀ + at，位移与时间满足 x = v₀t + ½at²。\n\n用刻度尺测出纸带上计数点间的距离，可以求出各计数点的瞬时速度：匀变速直线运动中，某段时间内的平均速度等于这段时间中间时刻的瞬时速度，因此可用某计数点相邻两点间的平均速度 vₙ = (xₙ₊₁ − xₙ₋₁)/(2T) 近似表示该点的瞬时速度。以 t 为横轴、v 为纵轴描点并拟合直线，图线的斜率 Δv/Δt 表示加速度 a；图线与时间轴所围的面积表示位移 x。\n\n本仿真采用初速度 v₀ = 0、加速度 a 恒定的理想模型，打点周期为 0.02 s，每 5 个点取一个计数点（T = 0.1 s）。仿真中可直接设定加速度 a 与观察时间 t，用来检验 v = at、x = ½at²、平均速度 v̄ = x/t = ½at 与 v–t 图像是否一致。真实实验还需考虑阻力、纸带摩擦、打点周期稳定性等因素，结论应在误差允许范围内得出。',
    steps: [
      '将长木板平放并固定好打点计时器，使纸带穿过限位孔，小车通过细绳跨过定滑轮连接钩码，细绳与木板平行。',
      '先接通 50 Hz 低压交流电源，待打点稳定后再释放小车，让小车带着纸带运动，打完纸带后立即断开电源。',
      '重复实验 2～3 次，从纸带上选取点迹清晰、便于测量的一条，舍去开头点迹过于密集的部分。',
      '每 5 个点取一个计数点（相邻计数点的时间间隔 T = 0.1 s），用刻度尺测量各计数点到起始计数点的距离并记录。',
      '利用 vₙ = (xₙ₊₁ − xₙ₋₁)/(2T) 计算各计数点的瞬时速度，将计数点序号、时刻与速度填入表格。',
      '以 t 为横轴、v 为纵轴在坐标纸上描点，用一条直线拟合各点，求图线斜率得到加速度 a，并比较图线与时间轴所围面积和位移。'
    ],
    dataProcessing: '记录计数点序号、相邻计数点间距及对应时刻，用 vₙ = (xₙ₊₁ − xₙ₋₁)/(2T) 求各计数点的瞬时速度；以 t 为横轴、v 为纵轴描点，让直线尽可能通过多数点或使点均匀分布在直线两侧，图线斜率 Δv/Δt 即加速度 a。也可用逐差法 a = [(x₄ + x₅ + x₆) − (x₁ + x₂ + x₃)]/(9T²) 求平均加速度。在 v–t 图中取图线与时间轴围成的梯形（或三角形）面积，应等于对应时间内的位移 x。仿真中可直接读出 v = at、x = ½at² 和 v̄ = x/t，并与图像上的点、阴影面积以及纸带上的点距变化相互对照。',
    conclusion: '在拉力恒定、阻力已平衡且钩码质量远小于小车质量的条件下，小车做匀加速直线运动，v–t 图线是一条过原点的倾斜直线，说明小车的速度随时间均匀增大，满足 v = v₀ + at（本仿真 v₀ = 0 时 v = at）；图线的斜率等于加速度 a，图线与时间轴所围的面积等于位移，平均速度 v̄ = ½at。',
    errors: [
      '纸带与限位孔、计时器间的摩擦以及小车与木板间的阻力使实测加速度偏小，需要适当抬起木板不带滑轮的一端以平衡阻力。',
      '电源频率不稳定或电压过低会使打点周期偏离 0.02 s，打点过浅也会使点距和时间间隔的测量产生误差。',
      '用相邻两计数点间的平均速度代替某点的瞬时速度存在方法误差；测量时未对准零刻度线、读数估读不准也会带来误差。',
      '作 v–t 图时连线随意弯折，或只取相距很近的两个点求斜率，会放大偶然误差；应先描点再拟合直线，并在直线上取相距较远的两点求斜率。'
    ],
    notes: [
      '实验开始前要先接通电源、后释放小车；实验结束后先断开电源，再取下纸带。',
      '电磁打点计时器应使用 50 Hz 低压交流电源（约 4～6 V），不能接直流电源；电火花计时器使用 220 V 交流电源。',
      '选择点迹清晰的纸带，舍去开头密集的点；测量时尽量用刻度尺一次测出较长距离再作差，以减小读数误差。'
    ],
    thinking: [
      {
        q: '若 v–t 图线是一条倾斜直线但不过原点，是否说明小车一定做匀加速直线运动？',
        a: '图线斜率恒定说明加速度恒定，小车做匀变速直线运动；图线不过原点只表示计时起点（t = 0）时小车已有初速度 v₀，此时 v = v₀ + at，仍为匀变速直线运动，只是初速度不为零。'
      },
      {
        q: '为什么可以用计数点间的平均速度表示该段时间中间时刻的瞬时速度？',
        a: '在匀变速直线运动中，某段时间内的平均速度等于该段时间中间时刻的瞬时速度，即 v̄ = (v₁ + v₂)/2 = v(t中)，所以可用相邻两点间的平均速度近似代替中间时刻的瞬时速度。'
      },
      {
        q: 'v–t 图线与时间轴围成的面积表示什么？如何由图像求位移？',
        a: '面积表示位移。图线在时间轴上方时面积为正，表示位移方向与规定的正方向相同；图线在时间轴下方时面积为负。可由梯形或三角形面积公式计算，也可通过数格子估算。'
      }
    ],
    mount: function (root, api) {
      root.innerHTML = `
        <div class="lab-sim-grid">
          <div class="lab-stage">
            <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="小车运动的 v–t 图像、模拟纸带和每 0.1 秒位移柱状图" font-family="system-ui, -apple-system, 'Segoe UI', 'Microsoft YaHei', 'PingFang SC', sans-serif">
              <g data-lab-svg-scene></g>
            </svg>
          </div>
          <div class="lab-panel">
            <div class="lab-controls">
              <div class="lab-control">
                <div class="lab-control-head"><label for="t01-a">加速度 a</label><span class="lab-control-value" data-lab-display="a">1.50 m/s²</span></div>
                <input type="range" class="lab-slider" id="t01-a" data-lab-control="a" min="0.5" max="3" step="0.1" value="1.5">
              </div>
              <div class="lab-control">
                <div class="lab-control-head"><label for="t01-t">观察时间 t</label><span class="lab-control-value" data-lab-display="t">0.40 s</span></div>
                <input type="range" class="lab-slider" id="t01-t" data-lab-control="t" min="0.2" max="0.6" step="0.02" value="0.4">
              </div>
            </div>
            <div class="lab-readouts">
              <div class="lab-readout"><small>速度 v = at</small><b data-lab-output="v">0.60</b><span>m/s</span></div>
              <div class="lab-readout"><small>位移 x = ½at²</small><b data-lab-output="x">0.120</b><span>m</span></div>
              <div class="lab-readout"><small>平均速度 v̄ = x/t</small><b data-lab-output="vAvg">0.30</b><span>m/s</span></div>
              <div class="lab-readout"><small>计数点位移差 Δx（T = 0.1 s）</small><b data-lab-output="dx">1.50</b><span>cm</span></div>
            </div>
          </div>
        </div>
        <div class="lab-note">仿真设定：初速度 v₀ = 0、加速度 a 恒定，打点周期 0.02 s，每 5 个点取一个计数点（T = 0.1 s）；忽略纸带与计时器之间的摩擦等实际因素。图中纸带、v–t 图线与柱状图均由当前 a、t 实时计算绘制，属教学模型，不等同于真实测量数据。</div>
        <div class="lab-record-bar">
          <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
          <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
          <span class="lab-record-hint" data-lab-record-hint aria-live="polite">已记录 0 组</span>
        </div>
        <div class="lab-table-wrap">
          <table class="lab-data-table">
            <thead><tr><th>序号</th><th>a (m/s²)</th><th>t (s)</th><th>v (m/s)</th><th>x (m)</th><th>v̄ (m/s)</th></tr></thead>
            <tbody data-lab-records></tbody>
          </table>
        </div>
      `;
      var scene = root.querySelector('[data-lab-svg-scene]');
      var elA = root.querySelector('[data-lab-control="a"]');
      var elT = root.querySelector('[data-lab-control="t"]');
      var dispA = root.querySelector('[data-lab-display="a"]');
      var dispT = root.querySelector('[data-lab-display="t"]');
      var outV = root.querySelector('[data-lab-output="v"]');
      var outX = root.querySelector('[data-lab-output="x"]');
      var outVAvg = root.querySelector('[data-lab-output="vAvg"]');
      var outDx = root.querySelector('[data-lab-output="dx"]');
      var tbody = root.querySelector('[data-lab-records]');
      var hint = root.querySelector('[data-lab-record-hint]');
      var state = { a: 1.5, t: 0.4, v: 0, x: 0, vAvg: 0, dx: 0 };

      function compute() {
        state.a = Number(elA.value);
        state.t = Number(elT.value);
        state.v = state.a * state.t;
        state.x = 0.5 * state.a * state.t * state.t;
        state.vAvg = state.x / state.t;
        state.dx = state.a * 0.01 * 100; /* Δx = aT²，T = 0.1 s，换算为 cm */
      }

      function buildScene() {
        var a = state.a, t = state.t, v = state.v, x = state.x, dx = state.dx;
        var gx0 = 62, gy0 = 226, gx1 = 312, gy1 = 62;
        var ex = gx0 + (t / 0.6) * (gx1 - gx0);
        var ey = gy0 - (v / 2.0) * (gy0 - gy1);
        var s = '';

        /* ---------- 左：v–t 图像 ---------- */
        s += `<text x="55" y="21" font-size="12.5" font-weight="700" fill="#0e5a86">v–t 图像（图线斜率 = 加速度 a）</text>`;
        s += `<text x="62" y="48" font-size="10" fill="#456b82">v/(m·s⁻¹)</text>`;
        for (var i = 0; i <= 6; i++) {
          var tx = gx0 + (i / 6) * (gx1 - gx0);
          s += `<line x1="${tx.toFixed(1)}" y1="${gy1}" x2="${tx.toFixed(1)}" y2="${gy0}" stroke="#d7e8f3" stroke-width="1"/>`;
          s += `<text x="${tx.toFixed(1)}" y="${gy0 + 15}" text-anchor="middle" font-size="9.5" fill="#456b82">${i === 0 ? '0' : (i / 10).toFixed(1)}</text>`;
        }
        for (var j = 0; j <= 4; j++) {
          var vy = gy0 - (j / 4) * (gy0 - gy1);
          s += `<line x1="${gx0}" y1="${vy.toFixed(1)}" x2="${gx1}" y2="${vy.toFixed(1)}" stroke="#d7e8f3" stroke-width="1"/>`;
          s += `<text x="${gx0 - 8}" y="${(vy + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="#456b82">${(j * 0.5).toFixed(1)}</text>`;
        }
        s += `<line x1="${gx0}" y1="${gy0}" x2="${gx1 + 8}" y2="${gy0}" stroke="#7fa9c4" stroke-width="1.4"/>`;
        s += `<line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy1 - 8}" stroke="#7fa9c4" stroke-width="1.4"/>`;
        s += `<text x="322" y="257" text-anchor="end" font-size="10" fill="#456b82">t/s</text>`;
        s += `<polygon points="${gx0},${gy0} ${ex.toFixed(1)},${gy0} ${ex.toFixed(1)},${ey.toFixed(1)}" fill="#9fd7ef" opacity="0.55"/>`;
        s += `<line x1="${gx0}" y1="${gy0}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#1f8bc4" stroke-width="3" stroke-linecap="round"/>`;
        s += `<line x1="${ex.toFixed(1)}" y1="${ey.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${gy0}" stroke="#d68a1f" stroke-width="1.4" stroke-dasharray="4 4"/>`;
        s += `<line x1="${gx0}" y1="${ey.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#d68a1f" stroke-width="1.4" stroke-dasharray="4 4"/>`;
        s += `<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="5" fill="#d68a1f" stroke="#ffffff" stroke-width="1.8"/>`;
        var lx = ex > 262 ? ex - 8 : ex + 9;
        var lanchor = ex > 262 ? 'end' : 'start';
        s += `<text x="${lx.toFixed(1)}" y="${(ey - 9).toFixed(1)}" text-anchor="${lanchor}" font-size="10.5" font-weight="700" fill="#0e5a86">v = ${api.fmt(v, 2)} m/s</text>`;
        s += `<text x="55" y="281" font-size="10.5" fill="#10344a">阴影面积表示位移：x = ${api.fmt(x, 3)} m</text>`;

        /* ---------- 右上：模拟纸带 ---------- */
        s += `<text x="360" y="21" font-size="12.5" font-weight="700" fill="#0e5a86">模拟纸带（每 0.02 s 打一个点）</text>`;
        s += `<rect x="360" y="42" width="260" height="36" rx="5" fill="#fffaf0" stroke="#e0c68f" stroke-width="1.2"/>`;
        var N = Math.round(t / 0.02);
        var tapeX0 = 372, tapeLen = 238, xMaxPaper = 0.55;
        for (var k = 0; k <= N; k++) {
          var tk = k * 0.02;
          var pkx = tapeX0 + (0.5 * a * tk * tk) / xMaxPaper * tapeLen;
          if (k % 5 !== 0) s += `<circle cx="${pkx.toFixed(1)}" cy="60" r="1.7" fill="#1f8bc4"/>`;
        }
        for (var k2 = 0; k2 <= N; k2 += 5) {
          var tk2 = k2 * 0.02;
          var pkx2 = tapeX0 + (0.5 * a * tk2 * tk2) / xMaxPaper * tapeLen;
          s += `<circle cx="${pkx2.toFixed(1)}" cy="60" r="3.2" fill="#d68a1f" stroke="#ffffff" stroke-width="0.9"/>`;
        }
        var endX = tapeX0 + (x / xMaxPaper) * tapeLen;
        var endAnchor = endX > 548 ? 'end' : 'start';
        s += `<text x="${(endX + (endAnchor === 'end' ? -2 : 4)).toFixed(1)}" y="96" text-anchor="${endAnchor}" font-size="10.5" fill="#0e5a86">末端对应 t = ${api.fmt(t, 2)} s</text>`;
        s += `<circle cx="367" cy="113" r="3.2" fill="#d68a1f"/>`;
        s += `<text x="375" y="117" font-size="10.5" fill="#10344a">计数点每 0.1 s 一个：Δx = aT² = ${api.fmt(dx, 2)} cm</text>`;

        /* ---------- 右下：每 0.1 s 内的位移 ---------- */
        s += `<text x="360" y="143" font-size="11.5" font-weight="700" fill="#0e5a86">每 0.1 s 内的位移 / cm</text>`;
        var baseY = 262, chartH = 102, maxCm = 18, barX0 = 390, barW = 24, gap = 11;
        for (var g = 5; g <= 15; g += 5) {
          var gyy = baseY - (g / maxCm) * chartH;
          s += `<line x1="386" y1="${gyy.toFixed(1)}" x2="610" y2="${gyy.toFixed(1)}" stroke="#e3f0f8" stroke-width="1"/>`;
          s += `<text x="382" y="${(gyy + 3.2).toFixed(1)}" text-anchor="end" font-size="8.5" fill="#6b8ca0">${g}</text>`;
        }
        s += `<line x1="385" y1="${baseY}" x2="610" y2="${baseY}" stroke="#9fc4da" stroke-width="1.2"/>`;
        s += `<text x="382" y="${baseY + 3.2}" text-anchor="end" font-size="8.5" fill="#6b8ca0">0</text>`;
        var nBars = Math.max(1, Math.floor(t / 0.1 + 1e-9));
        for (var b = 1; b <= nBars; b++) {
          var dcm = a * (b - 0.5);
          var bh = Math.min(chartH, dcm / maxCm * chartH);
          var bx = barX0 + (b - 1) * (barW + gap);
          var by = baseY - bh;
          s += `<rect x="${bx}" y="${by.toFixed(1)}" width="${barW}" height="${bh.toFixed(1)}" rx="2.5" fill="#168f7a" opacity="0.9"/>`;
          s += `<text x="${(bx + barW / 2).toFixed(1)}" y="${(by - 4).toFixed(1)}" text-anchor="middle" font-size="9" fill="#10344a">${api.fmt(dcm, 1)}</text>`;
          s += `<text x="${(bx + barW / 2).toFixed(1)}" y="${baseY + 15}" text-anchor="middle" font-size="9" fill="#456b82">${b}</text>`;
        }
        s += `<text x="360" y="292" font-size="10" fill="#6a4a12">相邻两段位移之差：Δx = aT² = ${api.fmt(dx, 2)} cm</text>`;
        return s;
      }

      function render() {
        compute();
        dispA.textContent = api.fmt(state.a, 2) + ' m/s²';
        dispT.textContent = api.fmt(state.t, 2) + ' s';
        outV.textContent = api.fmt(state.v, 2);
        outX.textContent = api.fmt(state.x, 3);
        outVAvg.textContent = api.fmt(state.vAvg, 2);
        outDx.textContent = api.fmt(state.dx, 2);
        scene.innerHTML = buildScene();
      }

      function addRecord() {
        render();
        var tr = tbody.insertRow(-1);
        var cells = [
          String(tbody.rows.length),
          api.fmt(state.a, 1),
          api.fmt(state.t, 2),
          api.fmt(state.v, 2),
          api.fmt(state.x, 3),
          api.fmt(state.vAvg, 2)
        ];
        for (var i = 0; i < cells.length; i++) tr.insertCell(-1).textContent = cells[i];
        hint.textContent = '已记录 ' + tbody.rows.length + ' 组';
      }

      function clearRecords() {
        tbody.innerHTML = '';
        hint.textContent = '已记录 0 组';
      }

      elA.addEventListener('input', render);
      elT.addEventListener('input', render);
      root.querySelector('[data-lab-action="record"]').addEventListener('click', addRecord);
      root.querySelector('[data-lab-action="clear"]').addEventListener('click', clearRecords);
      render();
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T02-lab',
    topicId: 'T02',
    title: '探究两个互成角度的力的合成规律',
    type: '教材实验',
    tagline: '用两个弹簧测力计拉橡皮条，探究互成角度的两力与其合力的关系。',
    aim: '用两个弹簧测力计沿不同方向拉橡皮条使结点到达同一位置，用平行四边形定则作出两力的合力，并与用一个弹簧测力计拉时的等效力比较，探究互成角度的两个共点力的合成规律。',
    equipment: [
      '方木板、白纸、图钉（固定白纸与橡皮条）',
      '橡皮条、两个细绳套、两个弹簧测力计',
      '刻度尺、三角板、铅笔、量角器',
      '一个弹簧测力计（或改用单个测力计）与若干图钉'
    ],
    principle: '力的合成遵循平行四边形定则：如果用表示两个共点力 F₁ 和 F₂ 的有向线段为邻边作平行四边形，那么合力 F 的大小和方向就可以用这两个邻边之间的对角线表示。由余弦定理，合力大小 F = √(F₁² + F₂² + 2F₁F₂cosθ)，其中 θ 为两力的夹角；设合力与 F₁ 的夹角为 α，则 tanα = F₂sinθ/(F₁ + F₂cosθ)。计算时也可以先分解：Fₓ = F₁ + F₂cosθ，F_y = F₂sinθ，则 F = √(Fₓ² + F_y²)，α = atan(F_y/Fₓ)，并依据 Fₓ 的正负确定 α 所在象限。\n\n实验中先用两个测力计沿不同方向拉橡皮条，使结点到达某一位置 O，记录两力的大小和方向；再用一个测力计把结点拉到同一位置 O，记录力 F′ 的大小和方向。F′ 的作用效果与 F₁、F₂ 共同作用的效果相同，是它们的等效力。按同一标度作出 F₁、F₂ 的图示，以它们为邻边作平行四边形，对角线即为理论合力 F；在误差允许范围内，若 F 与 F′ 大小相等、方向相同，就说明力的合成遵循平行四边形定则。\n\n本仿真在忽略测力计读数误差、橡皮条自重与摩擦的理想条件下，直接按平行四边形定则计算合力，取两力共点且位于同一平面内。当 θ = 0° 时两力同向，F = F₁ + F₂；当 θ = 180° 时两力反向，F = |F₁ − F₂|；若此时 F₁ = F₂，则合力为零，方向无意义。',
    steps: [
      '将白纸用图钉固定在方木板上，把橡皮条一端固定在木板上，另一端系两个细绳套。',
      '用两个弹簧测力计分别钩住细绳套，互成角度地拉橡皮条，使结点到达某一位置 O，记录 O 点位置、两测力计的读数 F₁、F₂ 及两细绳的方向。',
      '用一个弹簧测力计钩住细绳套，把结点拉到同一位置 O，记录此时测力计的读数 F′ 和细绳方向，F′ 即为等效力。',
      '选定合适标度，用刻度尺和铅笔在白纸上作出 F₁、F₂ 的力的图示，并以它们为邻边用三角板作平行四边形，画出对角线 F。',
      '用刻度尺量出对角线长度，按标度换算成合力大小，并与 F′ 比较；用量角器量出合力与 F₁ 的夹角，与理论值比较。',
      '改变两个力的大小和夹角 θ，重复实验 3～5 次，记录数据并分析合力与分力的大小、方向关系。'
    ],
    dataProcessing: '记录每次实验的 F₁、F₂、夹角 θ、合力图示值 F 及方向角 α，并与单个测力计测得的等效力 F′ 比较大小和方向。作力的图示时，各力必须选用同一标度；量出对角线长度后按标度换算成力的大小，方向用它与 F₁ 的夹角 α（0°～180°）表示。理论计算可用 F = √(F₁² + F₂² + 2F₁F₂cosθ)、tanα = F₂sinθ/(F₁ + F₂cosθ)，或先求 Fₓ = F₁ + F₂cosθ、F_y = F₂sinθ 再合成。若 F 与 F′ 的大小之差在允许范围内、方向基本重合，即可在误差允许范围内验证平行四边形定则。改变 θ 重复多次并比较不同夹角下的结果，避免只凭一次实验下结论。',
    conclusion: '在误差允许范围内，两个互成角度的共点力 F₁、F₂ 共同作用的效果，可以用一个力 F 等效替代；以表示 F₁、F₂ 的有向线段为邻边作平行四边形，其对角线就表示合力的大小和方向，即力的合成遵循平行四边形定则。合力大小 F = √(F₁² + F₂² + 2F₁F₂cosθ)，在 0° ≤ θ ≤ 180° 内随夹角 θ 的增大而减小，方向介于两分力方向之间，且合力大小满足 |F₁ − F₂| ≤ F ≤ F₁ + F₂。',
    errors: [
      '弹簧测力计未调零或读数时视线未与刻度盘垂直，会造成读数误差；使用前应调零，读数时估读到最小分度的下一位。',
      '两细绳套太短或结点 O 的位置记录不准，会导致力的方向偏差；应使细绳适当长一些，并选用较细的绳套。',
      '作力的图示时标度过小、平行四边形画得不准确，或把两个测力计的读数直接相加，都会带来较大误差。',
      '用单个测力计拉橡皮条时结点未拉到同一位置 O，或橡皮条、细绳与木板之间有摩擦，使等效力 F′ 与 F₁、F₂ 的共同作用效果不同。'
    ],
    notes: [
      '使用前检查弹簧测力计是否在零刻度线，拉动时弹簧、指针不能与外壳摩擦，读数时弹簧的伸长方向应与细绳方向一致。',
      '拉橡皮条时两细绳套的夹角以 60°～120° 左右为宜，两力不要超过测力计量程，且各力应与木板平面平行。',
      '同一次实验必须使用同一标度作图；结点 O 要记准，描点、连线时铅笔要细，并保留作图痕迹。'
    ],
    thinking: [
      {
        q: '两个大小均为 5 N 的力，夹角为 120°，它们的合力多大？合力与每个分力的夹角是多少？',
        a: 'F = √(25 + 25 + 2×5×5×cos120°) = √25 = 5 N；此时平行四边形为菱形，合力在两力夹角的角平分线上，与每个分力的夹角均为 60°。'
      },
      {
        q: '若保持 F₁、F₂ 大小不变，仅增大它们的夹角 θ，合力如何变化？合力一定大于每个分力吗？',
        a: '由 F = √(F₁² + F₂² + 2F₁F₂cosθ) 可知，θ 从 0° 增大到 180° 时 cosθ 减小，合力减小；合力不一定大于分力，例如两个等大反向的力合力为零，合力可以小于甚至等于零，但满足 |F₁ − F₂| ≤ F ≤ F₁ + F₂。'
      },
      {
        q: '实验中为什么要用同一个弹簧测力计把结点拉到同一位置 O？',
        a: '同一位置 O 保证橡皮条的形变（伸长量和方向）相同，从而使单个测力计的拉力 F′ 与 F₁、F₂ 共同作用的效果相同，F′ 才是 F₁、F₂ 的等效力，才能与平行四边形定则作出的理论合力进行比较。'
      }
    ],
    mount: function (root, api) {
      root.innerHTML = `
        <div class="lab-sim-grid">
          <div class="lab-stage">
            <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="两个分力与合力的平行四边形矢量图示" font-family="system-ui, -apple-system, 'Segoe UI', 'Microsoft YaHei', 'PingFang SC', sans-serif">
              <g data-lab-svg-scene></g>
            </svg>
          </div>
          <div class="lab-panel">
            <div class="lab-controls">
              <div class="lab-control">
                <div class="lab-control-head"><label for="t02-f1">分力 F₁</label><span class="lab-control-value" data-lab-display="f1">3.0 N</span></div>
                <input type="range" class="lab-slider" id="t02-f1" data-lab-control="f1" min="1" max="6" step="0.1" value="3">
              </div>
              <div class="lab-control">
                <div class="lab-control-head"><label for="t02-f2">分力 F₂</label><span class="lab-control-value" data-lab-display="f2">4.0 N</span></div>
                <input type="range" class="lab-slider" id="t02-f2" data-lab-control="f2" min="1" max="6" step="0.1" value="4">
              </div>
              <div class="lab-control">
                <div class="lab-control-head"><label for="t02-theta">两力夹角 θ</label><span class="lab-control-value" data-lab-display="theta">60°</span></div>
                <input type="range" class="lab-slider" id="t02-theta" data-lab-control="theta" min="0" max="180" step="1" value="60">
              </div>
            </div>
            <div class="lab-readouts">
              <div class="lab-readout"><small>合力大小 F合</small><b data-lab-output="f">6.08</b><span>N</span></div>
              <div class="lab-readout"><small>合力与 F₁ 的夹角 α</small><b data-lab-output="alpha">34.7</b><span data-lab-unit="alpha">°</span></div>
              <div class="lab-readout"><small>沿 F₁ 方向的分力 Fₓ</small><b data-lab-output="fx">5.00</b><span>N</span></div>
              <div class="lab-readout"><small>垂直 F₁ 方向的分力 F_y</small><b data-lab-output="fy">3.46</b><span>N</span></div>
            </div>
          </div>
        </div>
        <div class="lab-note">仿真设定：两力共点且在同一平面内，忽略弹簧测力计读数误差、橡皮条自重与摩擦，合力由平行四边形定则直接计算。θ = 0° 时 F = F₁ + F₂；θ = 180° 时 F = |F₁ − F₂|（若 F₁ = F₂，则合力为零，方向无意义）。图中虚线为平行四边形的对边，红色对角线 OC 表示合力 F合。</div>
        <div class="lab-record-bar">
          <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
          <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
          <span class="lab-record-hint" data-lab-record-hint aria-live="polite">已记录 0 组</span>
        </div>
        <div class="lab-table-wrap">
          <table class="lab-data-table">
            <thead><tr><th>序号</th><th>F₁ (N)</th><th>F₂ (N)</th><th>θ (°)</th><th>F合 (N)</th><th>α (°)</th></tr></thead>
            <tbody data-lab-records></tbody>
          </table>
        </div>
      `;
      var scene = root.querySelector('[data-lab-svg-scene]');
      var elF1 = root.querySelector('[data-lab-control="f1"]');
      var elF2 = root.querySelector('[data-lab-control="f2"]');
      var elTheta = root.querySelector('[data-lab-control="theta"]');
      var dispF1 = root.querySelector('[data-lab-display="f1"]');
      var dispF2 = root.querySelector('[data-lab-display="f2"]');
      var dispTheta = root.querySelector('[data-lab-display="theta"]');
      var outF = root.querySelector('[data-lab-output="f"]');
      var outAlpha = root.querySelector('[data-lab-output="alpha"]');
      var alphaUnit = root.querySelector('[data-lab-unit="alpha"]');
      var outFx = root.querySelector('[data-lab-output="fx"]');
      var outFy = root.querySelector('[data-lab-output="fy"]');
      var tbody = root.querySelector('[data-lab-records]');
      var hint = root.querySelector('[data-lab-record-hint]');
      var RAD = Math.PI / 180;
      var state = { f1: 3, f2: 4, theta: 60, f: 0, alpha: null, fx: 0, fy: 0 };

      function compute() {
        state.f1 = Number(elF1.value);
        state.f2 = Number(elF2.value);
        state.theta = Number(elTheta.value);
        var rad = state.theta * RAD;
        state.fx = state.f1 + state.f2 * Math.cos(rad);
        state.fy = state.f2 * Math.sin(rad);
        var mag = Math.sqrt(state.fx * state.fx + state.fy * state.fy);
        state.f = mag < 1e-9 ? 0 : mag;
        state.alpha = state.f > 1e-9 ? Math.atan2(state.fy, state.fx) / RAD : null;
      }

      function arcPath(ox, oy, r, deg) {
        if (deg < 0.5) return '';
        var rad = deg * RAD;
        var ex = ox + r * Math.cos(rad);
        var ey = oy - r * Math.sin(rad);
        return 'M' + (ox + r).toFixed(1) + ' ' + oy.toFixed(1) + ' A' + r + ' ' + r + ' 0 0 0 ' + ex.toFixed(1) + ' ' + ey.toFixed(1);
      }

      function buildScene() {
        var f1 = state.f1, f2 = state.f2, deg = state.theta;
        var rad = deg * RAD;
        var sin = Math.sin(rad), cos = Math.cos(rad);
        var S = 26, ox = 265, oy = 248;
        var ax = ox + f1 * S, ay = oy;
        var bx = ox + f2 * S * cos, by = oy - f2 * S * sin;
        var cx = ox + state.fx * S, cy = oy - state.fy * S;
        var s = '';
        var alphaText = state.alpha === null ? '—' : api.fmt(state.alpha, 1) + '°';

        s += '<defs>'
          + '<marker id="t02-arrow-f1" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="10" markerHeight="10" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 Z" fill="#1f8bc4"/></marker>'
          + '<marker id="t02-arrow-f2" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="10" markerHeight="10" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 Z" fill="#168f7a"/></marker>'
          + '<marker id="t02-arrow-r" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="11" markerHeight="11" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 Z" fill="#c5443d"/></marker>'
          + '</defs>';

        /* 顶部说明 */
        s += `<line x1="24" y1="20" x2="42" y2="20" stroke="#168f7a" stroke-width="2.6" stroke-linecap="round"/>`;
        s += `<text x="50" y="24" font-size="11" fill="#10344a">F₁ 与 F₂ 的夹角 θ = ${Math.round(deg)}°</text>`;
        s += `<line x1="24" y1="38" x2="42" y2="38" stroke="#d68a1f" stroke-width="2.6" stroke-linecap="round"/>`;
        s += `<text x="50" y="42" font-size="11" fill="#10344a">合力与 F₁ 的夹角 α = ${alphaText}</text>`;
        s += `<text x="24" y="61" font-size="10.5" fill="#456b82">虚线为平行四边形的对边，对角线 OC 表示合力 F合（两力按同一标度作图）</text>`;

        /* 角度弧 */
        var thetaArc = arcPath(ox, oy, 44, deg);
        if (thetaArc) s += `<path d="${thetaArc}" fill="none" stroke="#168f7a" stroke-width="2" stroke-linecap="round"/>`;
        if (state.alpha !== null) {
          var alphaArc = arcPath(ox, oy, 28, state.alpha);
          if (alphaArc) s += `<path d="${alphaArc}" fill="none" stroke="#d68a1f" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>`;
        }

        /* 平行四边形对边 */
        s += `<line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#7fa9c4" stroke-width="1.7" stroke-dasharray="6 5" stroke-linecap="round"/>`;
        s += `<line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#7fa9c4" stroke-width="1.7" stroke-dasharray="6 5" stroke-linecap="round"/>`;

        /* 分力与合力矢量 */
        s += `<line x1="${ox}" y1="${oy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#1f8bc4" stroke-width="3.2" marker-end="url(#t02-arrow-f1)"/>`;
        s += `<line x1="${ox}" y1="${oy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#168f7a" stroke-width="3.2" marker-end="url(#t02-arrow-f2)"/>`;
        if (state.f > 0.02) {
          s += `<line x1="${ox}" y1="${oy}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#c5443d" stroke-width="4" stroke-linecap="butt" marker-end="url(#t02-arrow-r)"/>`;
        } else {
          s += `<circle cx="${ox}" cy="${oy}" r="7" fill="none" stroke="#c5443d" stroke-width="2.2"/>`;
          s += `<text x="${ox}" y="${oy + 38}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c5443d">F合 = 0（两力等大反向）</text>`;
        }

        /* 标注 */
        s += `<circle cx="${ox}" cy="${oy}" r="4.2" fill="#10344a" stroke="#ffffff" stroke-width="1.5"/>`;
        s += `<text x="${ox - 9}" y="${oy + 18}" text-anchor="end" font-size="11" font-weight="700" fill="#10344a">O</text>`;
        s += `<text x="${ax.toFixed(1)}" y="${oy + 23}" text-anchor="middle" font-size="11" font-weight="700" fill="#1f8bc4">F₁ = ${api.fmt(f1, 1)} N</text>`;
        var f2lx = bx - 12 * sin - 2;
        var f2ly = by - 12 * cos + 4;
        s += `<text x="${f2lx.toFixed(1)}" y="${f2ly.toFixed(1)}" text-anchor="end" font-size="11" font-weight="700" fill="#168f7a">F₂ = ${api.fmt(f2, 1)} N</text>`;
        if (state.f > 0.02) {
          var rlx, rly, ranchor;
          if (cx > 500) {
            rlx = Math.min(624, cx + 2);
            rly = cy + 22;
            ranchor = 'end';
          } else if (state.alpha !== null && state.alpha > 100) {
            rlx = Math.max(10, cx - 12);
            rly = cy - 10;
            ranchor = 'end';
          } else {
            rlx = Math.min(620, cx + 12);
            rly = cy - 10;
            ranchor = 'start';
          }
          rly = Math.max(16, Math.min(288, rly));
          s += `<text x="${rlx.toFixed(1)}" y="${rly.toFixed(1)}" text-anchor="${ranchor}" font-size="11.5" font-weight="700" fill="#c5443d">F合 = ${api.fmt(state.f, 2)} N</text>`;
        }
        return s;
      }

      function render() {
        compute();
        dispF1.textContent = api.fmt(state.f1, 1) + ' N';
        dispF2.textContent = api.fmt(state.f2, 1) + ' N';
        dispTheta.textContent = Math.round(state.theta) + '°';
        outF.textContent = api.fmt(state.f, 2);
        outAlpha.textContent = state.alpha === null ? '—' : api.fmt(state.alpha, 1);
        alphaUnit.style.display = state.alpha === null ? 'none' : '';
        outFx.textContent = api.fmt(state.fx, 2);
        outFy.textContent = api.fmt(state.fy, 2);
        scene.innerHTML = buildScene();
      }

      function addRecord() {
        render();
        var tr = tbody.insertRow(-1);
        var cells = [
          String(tbody.rows.length),
          api.fmt(state.f1, 1),
          api.fmt(state.f2, 1),
          String(Math.round(state.theta)),
          api.fmt(state.f, 2),
          state.alpha === null ? '—' : api.fmt(state.alpha, 1)
        ];
        for (var i = 0; i < cells.length; i++) tr.insertCell(-1).textContent = cells[i];
        hint.textContent = '已记录 ' + tbody.rows.length + ' 组';
      }

      function clearRecords() {
        tbody.innerHTML = '';
        hint.textContent = '已记录 0 组';
      }

      elF1.addEventListener('input', render);
      elF2.addEventListener('input', render);
      elTheta.addEventListener('input', render);
      root.querySelector('[data-lab-action="record"]').addEventListener('click', addRecord);
      root.querySelector('[data-lab-action="clear"]').addEventListener('click', clearRecords);
      render();
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T03-lab',
    topicId: 'T03',
    title: '探究加速度与物体受力、物体质量的关系',
    type: '教材实验',
    tagline: '控制变量法：保持小车质量不变改变拉力，或保持拉力不变改变小车质量，测加速度并作图像寻找规律。',
    aim: '用控制变量法探究小车加速度 a 与所受合外力 F 及小车质量 M 的关系：保持小车质量不变，改变拉力，测量并分析 a 与 F 的关系；保持拉力不变，改变小车质量，分析 a 与 M（或 1/M）的关系。',
    equipment: [
      '长木板（一端带定滑轮）、小车、细绳、槽码（或钩码）',
      '打点计时器、50 Hz 低压交流电源、纸带、复写纸',
      '刻度尺、天平（或电子秤）、坐标纸',
      '导线、开关、薄木块（垫高木板以平衡摩擦力）'
    ],
    principle: '当小车质量 M 一定时，若合外力 F 恒定，由牛顿第二定律 a = F/M 可知加速度与合外力成正比；当合外力 F 一定时，加速度与小车质量成反比，即 a ∝ 1/M。实验中用打点计时器打出纸带，通过逐差法或 v–t 图像求出加速度 a。\n\n实际操作中，小车受到重力、支持力、绳的拉力、摩擦力和空气阻力。先不挂钩码，将木板不带滑轮的一端适当垫高，使小车拖着纸带匀速下滑（纸带上点距均匀），以平衡摩擦力；再挂上质量远小于小车质量的槽码，使绳的拉力近似等于槽码所受的重力，从而把绳的拉力近似作为小车所受的合外力 F。\n\n本仿真取理想化条件：把输入 F 视为已平衡摩擦力后作用在小车上的合外力，不计空气阻力与纸带摩擦，也不模拟槽码质量远小于小车质量的条件。滑块 f 用于模拟未平衡摩擦力时的阻力，此时 a = (F − f)/M；当 F ≤ f 时小车保持静止，a = 0。',
    steps: [
      '用天平测出小车（含车上砝码）的质量 M，按装置图安装长木板、打点计时器、小车、细绳和槽码，使细绳与木板平行。',
      '不挂槽码，垫高木板不带滑轮的一端，轻推小车，使纸带上打出的点距均匀，说明摩擦力已被平衡。',
      '保持小车质量 M 不变，挂上适量槽码，接通电源后释放小车，打出纸带，重复几次并选取点迹清晰的一条。',
      '用逐差法或 v–t 图像求出加速度 a，改变槽码个数（即改变拉力 F），再测 3～5 组数据，记录 F 与 a。',
      '保持拉力 F 不变（槽码个数不变），在小车上增减砝码改变小车质量 M，同样测出对应的加速度 a，记录 M 与 a。',
      '分别作 a–F 图像和 a–1/M 图像：若 a–F 图线是过原点的直线、a–1/M 图线也是过原点的直线，则说明 a ∝ F、a ∝ 1/M。'
    ],
    dataProcessing: '记录每组实验的小车质量 M、拉力 F（槽码重力近似值）及由纸带求出的加速度 a，并计算 1/M。保持 M 不变时，以 F 为横轴、a 为纵轴描点作 a–F 图像；保持 F 不变时，以 1/M 为横轴、a 为纵轴作 a–1/M 图像。若图线是过原点的倾斜直线，则说明 a 与 F 成正比、a 与 M 成反比；图线斜率在 a–F 图中等于 1/M，在 a–1/M 图中等于 F。若 a–F 图线不过原点而与 F 轴有正截距，说明未平衡摩擦力或平衡不足；若与 a 轴有正截距，则可能是过度补偿摩擦力（木板垫得过高）。',
    conclusion: '在平衡摩擦力且把绳的拉力视为小车所受合外力的条件下，当小车质量一定时，加速度与合外力成正比，a–F 图线为过原点的倾斜直线；当合外力一定时，加速度与小车质量成反比，a–1/M 图线为过原点的倾斜直线；综合得到 a ∝ F/M，即 a = F/M（在实验误差允许范围内）。',
    errors: [
      '未平衡摩擦力或平衡不充分，使 a–F 图线在 F 轴上有正截距，测得的加速度偏小；木板垫得过高（过度补偿）则图线在 a 轴上有正截距。',
      '槽码质量没有远小于小车质量时，绳的拉力明显小于槽码重力，用槽码重力代替拉力会使 a–F 图线在 F 较大时向下弯曲。',
      '纸带测量时计数点选取不当、读数估读不准，或求加速度时只用两个相距较近的点，都会放大误差。',
      '小车质量测量不准确、细绳与木板不平行或打点计时器与纸带摩擦较大，都会影响加速度的测量结果。'
    ],
    notes: [
      '实验前必须先平衡摩擦力：不挂槽码，轻推小车，使纸带上点距均匀；平衡后不要再改变木板的倾角。',
      '释放小车前应先接通电源，小车应靠近打点计时器；实验结束后先断开电源，再取下纸带。',
      '改变小车质量时，应在不挂槽码或取下细绳的状态下增减砝码，并保证细绳始终与木板平行。',
      '槽码质量应远小于小车质量；若需较大拉力，可在小车上加砝码以增大 M，或改用拉力传感器直接测量绳的拉力。'
    ],
    thinking: [
      {
        q: '为什么作 a–1/M 图像而不是 a–M 图像？',
        a: '因为 a 与 M 成反比，a–M 图像是曲线，难以直观判断反比关系；以 1/M 为横轴，若 a 与 1/M 成正比，图线就是过原点的直线，便于用直线直观、准确地判断 a ∝ 1/M。'
      },
      {
        q: '若 a–F 图线与 F 轴有正截距，可能是什么原因？应如何改进？',
        a: '说明 F 需大于某一值小车才开始加速，通常是未平衡摩擦力或平衡不充分；应重新调节木板倾角，在不挂槽码时轻推小车，使纸带上点距均匀后再进行实验。'
      },
      {
        q: '本实验中为什么要求槽码质量远小于小车质量？',
        a: '设槽码质量为 m、小车质量为 M，对整体有 mg = (M + m)a，绳的拉力 T = Ma = Mmg/(M + m) = mg/(1 + m/M)。只有 m ≪ M 时才有 T ≈ mg，才能用槽码重力代替绳的拉力；否则 T 明显小于 mg，a–F 图线在 F 较大时会向下弯曲。'
      }
    ],
    mount: function (root, api) {
      root.innerHTML = `
        <div class="lab-sim-grid">
          <div class="lab-stage">
            <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="加速度与拉力、加速度与质量倒数的双面板关系图像" font-family="system-ui, -apple-system, 'Segoe UI', 'Microsoft YaHei', 'PingFang SC', sans-serif">
              <g data-lab-svg-scene></g>
            </svg>
          </div>
          <div class="lab-panel">
            <div class="lab-controls">
              <div class="lab-control">
                <div class="lab-control-head"><label for="t03-f">拉力 F</label><span class="lab-control-value" data-lab-display="f">2.00 N</span></div>
                <input type="range" class="lab-slider" id="t03-f" data-lab-control="f" min="0.5" max="5" step="0.1" value="2">
              </div>
              <div class="lab-control">
                <div class="lab-control-head"><label for="t03-m">小车质量 M</label><span class="lab-control-value" data-lab-display="m">1.00 kg</span></div>
                <input type="range" class="lab-slider" id="t03-m" data-lab-control="m" min="0.5" max="2.5" step="0.1" value="1">
              </div>
              <div class="lab-control">
                <div class="lab-control-head"><label for="t03-friction">阻力 f（0 表示已平衡）</label><span class="lab-control-value" data-lab-display="friction">0.00 N</span></div>
                <input type="range" class="lab-slider" id="t03-friction" data-lab-control="friction" min="0" max="1.5" step="0.1" value="0">
              </div>
            </div>
            <div class="lab-readouts">
              <div class="lab-readout"><small>加速度 a = F合 / M</small><b data-lab-output="a">2.00</b><span>m/s²</span></div>
              <div class="lab-readout"><small>质量倒数 1/M</small><b data-lab-output="invM">1.000</b><span>kg⁻¹</span></div>
              <div class="lab-readout"><small>合外力 F合（取 F − f ≥ 0）</small><b data-lab-output="netF">2.00</b><span>N</span></div>
            </div>
          </div>
        </div>
        <div class="lab-note">仿真设定：F 为已平衡摩擦力后小车所受的合外力；f 表示未平衡的阻力，此时 a = (F − f)/M，当 F ≤ f 时 a = 0。左图蓝色实线为当前阻力下的 a–F 图线，虚线为 f = 0 时的参考线（仅 f &gt; 0 时显示）；右图为 a–1/M 图线，其斜率为合外力 F − f。本仿真为教学模型，不等同于真实测量数据，也不模拟槽码质量远小于小车质量的条件。</div>
        <div class="lab-record-bar">
          <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
          <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
          <span class="lab-record-hint" data-lab-record-hint aria-live="polite">已记录 0 组</span>
        </div>
        <div class="lab-table-wrap">
          <table class="lab-data-table">
            <thead><tr><th>序号</th><th>F (N)</th><th>M (kg)</th><th>f (N)</th><th>1/M (kg⁻¹)</th><th>a (m/s²)</th></tr></thead>
            <tbody data-lab-records></tbody>
          </table>
        </div>
      `;
      var scene = root.querySelector('[data-lab-svg-scene]');
      var elF = root.querySelector('[data-lab-control="f"]');
      var elM = root.querySelector('[data-lab-control="m"]');
      var elFric = root.querySelector('[data-lab-control="friction"]');
      var dispF = root.querySelector('[data-lab-display="f"]');
      var dispM = root.querySelector('[data-lab-display="m"]');
      var dispFric = root.querySelector('[data-lab-display="friction"]');
      var outA = root.querySelector('[data-lab-output="a"]');
      var outInvM = root.querySelector('[data-lab-output="invM"]');
      var outNet = root.querySelector('[data-lab-output="netF"]');
      var tbody = root.querySelector('[data-lab-records]');
      var hint = root.querySelector('[data-lab-record-hint]');
      var state = { F: 2, M: 1, f: 0, invM: 1, netF: 2, a: 2 };

      function compute() {
        state.F = Number(elF.value);
        state.M = Number(elM.value);
        state.f = Number(elFric.value);
        state.invM = 1 / state.M;
        state.netF = Math.max(0, state.F - state.f);
        state.a = state.netF / state.M;
      }

      function buildScene() {
        var F = state.F, M = state.M, f = state.f, invM = state.invM, net = state.netF, acc = state.a;
        var s = '';
        var yMax = 10;

        /* ===== 左图：a–F ===== */
        var lx0 = 58, lx1 = 304, lyT = 64, lyB = 242, Fmax = 6;
        function lpx(v) { return lx0 + (v / Fmax) * (lx1 - lx0); }
        function lpy(v) { return lyB - (Math.min(v, yMax) / yMax) * (lyB - lyT); }
        s += `<text x="42" y="22" font-size="12.5" font-weight="700" fill="#0e5a86">a–F 图像（小车质量 M 不变）</text>`;
        s += `<text x="${lx0}" y="50" font-size="10" fill="#456b82">a/(m·s⁻²)</text>`;
        s += `<text x="${lx1 + 2}" y="50" text-anchor="end" font-size="10" fill="${f > 0.001 ? '#c5443d' : '#168f7a'}">阻力 f = ${api.fmt(f, 2)} N</text>`;
        for (var i = 0; i <= 6; i++) {
          var gx = lpx(i);
          s += `<line x1="${gx.toFixed(1)}" y1="${lyT}" x2="${gx.toFixed(1)}" y2="${lyB}" stroke="#d7e8f3" stroke-width="1"/>`;
          s += `<text x="${gx.toFixed(1)}" y="${lyB + 15}" text-anchor="middle" font-size="9.5" fill="#456b82">${i}</text>`;
        }
        for (var j = 0; j <= 5; j++) {
          var gy = lyB - (j / 5) * (lyB - lyT);
          s += `<line x1="${lx0}" y1="${gy.toFixed(1)}" x2="${lx1}" y2="${gy.toFixed(1)}" stroke="#d7e8f3" stroke-width="1"/>`;
          s += `<text x="${lx0 - 8}" y="${(gy + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="#456b82">${j * 2}</text>`;
        }
        s += `<line x1="${lx0}" y1="${lyB}" x2="${lx1}" y2="${lyB}" stroke="#7fa9c4" stroke-width="1.4"/>`;
        s += `<line x1="${lx0}" y1="${lyB}" x2="${lx0}" y2="${lyT - 6}" stroke="#7fa9c4" stroke-width="1.4"/>`;
        s += `<text x="${lx1 + 2}" y="${lyB + 31}" text-anchor="end" font-size="10" fill="#456b82">F / N</text>`;
        /* f = 0 的理想参考线 */
        if (f > 0.001) {
          var ixEnd = Math.min(Fmax, yMax * M);
          var iyEnd = Math.min(yMax, ixEnd / M);
          s += `<line x1="${lpx(0).toFixed(1)}" y1="${lpy(0).toFixed(1)}" x2="${lpx(ixEnd).toFixed(1)}" y2="${lpy(iyEnd).toFixed(1)}" stroke="#8fd0c2" stroke-width="1.7" stroke-dasharray="5 4"/>`;
        }
        /* 当前阻力下的实际图线 */
        var fEnd = Math.min(Fmax, f + yMax * M);
        var aEnd = Math.min(yMax, (fEnd - f) / M);
        var pts = (f > 0.001 ? [[0, 0], [f, 0], [fEnd, aEnd]] : [[0, 0], [fEnd, aEnd]])
          .map(function (p) { return lpx(p[0]).toFixed(1) + ',' + lpy(p[1]).toFixed(1); }).join(' ');
        s += `<polyline points="${pts}" fill="none" stroke="#1f8bc4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
        /* 当前工作点 */
        var pxl = lpx(F), pyl = lpy(acc);
        s += `<line x1="${pxl.toFixed(1)}" y1="${pyl.toFixed(1)}" x2="${pxl.toFixed(1)}" y2="${lyB}" stroke="#d68a1f" stroke-width="1.3" stroke-dasharray="4 4"/>`;
        s += `<line x1="${lx0}" y1="${pyl.toFixed(1)}" x2="${pxl.toFixed(1)}" y2="${pyl.toFixed(1)}" stroke="#d68a1f" stroke-width="1.3" stroke-dasharray="4 4"/>`;
        s += `<circle cx="${pxl.toFixed(1)}" cy="${pyl.toFixed(1)}" r="5" fill="#d68a1f" stroke="#ffffff" stroke-width="1.8"/>`;

        /* ===== 右图：a–1/M ===== */
        var rx0 = 376, rx1 = 620, ryT = 64, ryB = 242, invMax = 2;
        function rpx(v) { return rx0 + (v / invMax) * (rx1 - rx0); }
        function rpy(v) { return ryB - (Math.min(v, yMax) / yMax) * (ryB - ryT); }
        s += `<text x="360" y="22" font-size="12.5" font-weight="700" fill="#0e5a86">a–1/M 图像（合外力 F 不变）</text>`;
        s += `<text x="${rx0}" y="50" font-size="10" fill="#456b82">a/(m·s⁻²)</text>`;
        s += `<text x="${rx1}" y="50" text-anchor="end" font-size="10" fill="${net > 0.001 ? '#0e5a86' : '#c5443d'}">合外力 F合 = ${api.fmt(net, 2)} N</text>`;
        for (var r = 0; r <= 4; r++) {
          var rgx = rpx(r * 0.5);
          s += `<line x1="${rgx.toFixed(1)}" y1="${ryT}" x2="${rgx.toFixed(1)}" y2="${ryB}" stroke="#d7e8f3" stroke-width="1"/>`;
          s += `<text x="${rgx.toFixed(1)}" y="${ryB + 15}" text-anchor="middle" font-size="9.5" fill="#456b82">${r === 0 ? '0' : (r * 0.5).toFixed(1)}</text>`;
        }
        for (var q = 0; q <= 5; q++) {
          var rgy = ryB - (q / 5) * (ryB - ryT);
          s += `<line x1="${rx0}" y1="${rgy.toFixed(1)}" x2="${rx1}" y2="${rgy.toFixed(1)}" stroke="#d7e8f3" stroke-width="1"/>`;
          s += `<text x="${rx0 - 8}" y="${(rgy + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="#456b82">${q * 2}</text>`;
        }
        s += `<line x1="${rx0}" y1="${ryB}" x2="${rx1}" y2="${ryB}" stroke="#7fa9c4" stroke-width="1.4"/>`;
        s += `<line x1="${rx0}" y1="${ryB}" x2="${rx0}" y2="${ryT - 6}" stroke="#7fa9c4" stroke-width="1.4"/>`;
        s += `<text x="${rx1}" y="${ryB + 31}" text-anchor="end" font-size="10" fill="#456b82">M⁻¹ / (kg⁻¹)</text>`;
        /* a–1/M 图线 */
        var rEndX = net > 0.001 ? Math.min(invMax, yMax / net) : invMax;
        var rEndY = net > 0.001 ? Math.min(yMax, net * rEndX) : 0;
        s += `<line x1="${rpx(0).toFixed(1)}" y1="${rpy(0).toFixed(1)}" x2="${rpx(rEndX).toFixed(1)}" y2="${rpy(rEndY).toFixed(1)}" stroke="#168f7a" stroke-width="2.6" stroke-linecap="round"/>`;
        var pxr = rpx(invM), pyr = rpy(acc);
        s += `<line x1="${pxr.toFixed(1)}" y1="${pyr.toFixed(1)}" x2="${pxr.toFixed(1)}" y2="${ryB}" stroke="#d68a1f" stroke-width="1.3" stroke-dasharray="4 4"/>`;
        s += `<line x1="${rx0}" y1="${pyr.toFixed(1)}" x2="${pxr.toFixed(1)}" y2="${pyr.toFixed(1)}" stroke="#d68a1f" stroke-width="1.3" stroke-dasharray="4 4"/>`;
        s += `<circle cx="${pxr.toFixed(1)}" cy="${pyr.toFixed(1)}" r="5" fill="#d68a1f" stroke="#ffffff" stroke-width="1.8"/>`;

        /* 底部说明 */
        s += `<text x="42" y="291" font-size="10" fill="#456b82">橙点：当前工况；两图中 M 与 F 的“控制不变”分别取当前滑块值。</text>`;
        return s;
      }

      function render() {
        compute();
        dispF.textContent = api.fmt(state.F, 2) + ' N';
        dispM.textContent = api.fmt(state.M, 2) + ' kg';
        dispFric.textContent = api.fmt(state.f, 2) + ' N';
        outA.textContent = api.fmt(state.a, 2);
        outInvM.textContent = api.fmt(state.invM, 3);
        outNet.textContent = api.fmt(state.netF, 2);
        scene.innerHTML = buildScene();
      }

      function addRecord() {
        render();
        var tr = tbody.insertRow(-1);
        var cells = [
          String(tbody.rows.length),
          api.fmt(state.F, 1),
          api.fmt(state.M, 1),
          api.fmt(state.f, 1),
          api.fmt(state.invM, 3),
          api.fmt(state.a, 2)
        ];
        for (var i = 0; i < cells.length; i++) tr.insertCell(-1).textContent = cells[i];
        hint.textContent = '已记录 ' + tbody.rows.length + ' 组';
      }

      function clearRecords() {
        tbody.innerHTML = '';
        hint.textContent = '已记录 0 组';
      }

      elF.addEventListener('input', render);
      elM.addEventListener('input', render);
      elFric.addEventListener('input', render);
      root.querySelector('[data-lab-action="record"]').addEventListener('click', addRecord);
      root.querySelector('[data-lab-action="clear"]').addEventListener('click', clearRecords);
      render();
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T04-lab',
    topicId: 'T04',
    title: '探究平抛运动的特点',
    type: '教材实验',
    tagline: '用描迹或频闪实验研究平抛运动：水平方向匀速，竖直方向自由落体。',
    aim: '通过描迹或频闪实验研究平抛小球的位置随时间的变化，测量飞行时间、水平射程与落地速度，探究平抛运动在水平方向和竖直方向上的运动特点，并与自由落体运动进行对比。',
    equipment: [
      '斜槽、小球（钢球）、铁架台及夹子',
      '描绘轨迹的白纸、复写纸、图钉、重垂线',
      '刻度尺、三角板、坐标纸',
      '频闪光源与相机（或平抛运动演示器、光电门计时装置）'
    ],
    principle: '平抛运动可以分解为水平方向的匀速直线运动和竖直方向的自由落体运动。以抛出点为原点，水平初速度方向为 x 轴正方向，竖直向下为 y 轴正方向，取抛出时刻 t = 0，则水平方向 x = v₀t、vₓ = v₀；竖直方向 y = ½gt²、v_y = gt。合速度大小 v = √(v₀² + v_y²)，速度与水平方向的夹角 θ 满足 tanθ = v_y/v₀ = gt/v₀；消去 t 得轨迹方程 y = gx²/(2v₀²)，轨迹是一条抛物线。\n\n由 y = ½gt² 得飞行时间 t = √(2h/g)，只由下落高度 h 决定，与初速度 v₀ 无关；水平射程 x = v₀t = v₀√(2h/g)。在相等时间间隔内，水平方向的位移相等，竖直方向的位移之比为 1∶3∶5∶…，相邻相等时间内的竖直位移差为 gT²。\n\n实验中让小球从斜槽同一位置由静止滚下，从末端水平飞出，用描迹法或频闪照片记录轨迹；在轨迹上取点测量 x、y，由 y = ½gt²、x = v₀t 求初速度，并检验轨迹是否满足 y ∝ x²。本仿真取 g = 10 m/s²，忽略空气阻力，小球从离地高度 h 处以水平初速度 v₀ 抛出，落地点与抛出点在同一水平地面上；图中每 0.1 s 标出一次小球位置，并用橙色虚线与圆点表示同时从同一高度自由下落的小球。',
    steps: [
      '安装斜槽，使斜槽末端切线水平；用重垂线检查，把小球轻放在末端，确认小球能静止或匀速滚过。',
      '在竖直木板上固定白纸和复写纸，使小球从斜槽上同一位置由静止释放，从末端水平飞出后落在复写纸上，留下痕迹。',
      '保持同一释放位置，改变木板到斜槽末端的水平距离，重复多次，在白纸上得到小球飞出后的多个位置点。',
      '取下白纸，以斜槽末端端口在纸上的投影为原点 O，用重垂线确定竖直方向，建立 x 轴水平、y 轴竖直向下的坐标系。',
      '用平滑曲线连接各点，观察轨迹形状；在轨迹上取若干点，测出 x、y，计算 y/x² 是否近似为常量，判断轨迹是否满足 y ∝ x²。',
      '利用 y = ½gt² 求各点对应的时间，利用 x = v₀t 求水平初速度 v₀，并与用频闪照片或自由落体对比得到的结果相互验证。'
    ],
    dataProcessing: '在轨迹上选取相距较远的几个点，测出水平位移 x 和竖直下落高度 y，列表记录。由 y = ½gt² 得 t = √(2y/g)，再由 v₀ = x/t = x√(g/(2y)) 求各点的初速度并取平均值；以 x 为横轴、y 为纵轴作图，若图线是过原点的抛物线（或 y/x² 近似为常量），说明轨迹符合平抛规律。若用频闪照片，比较相邻闪光时刻小球在水平方向的间距（应相等）和竖直方向的间距（应依次增大，且相邻相等时间内的位移差近似为 gT²）。本仿真取 g = 10 m/s²，由控制器直接给出 v₀ 和 h，可读出 t = √(2h/g)、x = v₀t、v_y = gt 与合速度 v，并与图像上的落点、等时间标记的位置对照验证。',
    conclusion: '在忽略空气阻力的条件下，平抛运动可以分解为水平方向的匀速直线运动和竖直方向的自由落体运动：水平位移 x = v₀t，竖直位移 y = ½gt²。飞行时间 t = √(2h/g) 只由下落高度 h 决定，与初速度 v₀ 无关；水平射程 x = v₀√(2h/g) 随初速度 v₀ 和高度 h 的增大而增大；落地竖直分速度 v_y = gt = √(2gh)，落地合速度 v = √(v₀² + 2gh)，轨迹为抛物线。',
    errors: [
      '斜槽末端切线不水平，使小球初速度不沿水平方向，轨迹和射程发生偏差；应使小球在末端能静止或匀速滚过。',
      '每次释放小球的位置不同或释放时给了初速度，使初速度 v₀ 不恒定；应从同一位置无初速度释放。',
      '建立坐标系时原点与重垂线方向不准，或白纸与木板松动，导致 x、y 测量偏差；应以末端投影为原点，用重垂线确定竖直方向。',
      '空气阻力使实际轨迹略偏离理想抛物线，小球体积较大或释放高度较小时影响更明显；应选密度大、直径小的小球。',
      '描迹点过少或连线不光滑，难以准确判断轨迹形状与求初速度；应在轨迹不同位置多取点，并用平滑曲线拟合。'
    ],
    notes: [
      '斜槽末端必须水平，小球每次从同一位置由静止释放；斜槽不能过于光滑或粗糙，以免小球滚动不稳定。',
      '安装白纸、复写纸时要用图钉固定牢靠，木板应竖直且与桌面垂直，避免小球撞击木板时木板振动。',
      '实验时注意小球不要滚出桌面，接球容器要放稳；使用频闪光源时注意用电安全，按器材说明操作。',
      '本仿真取 g = 10 m/s² 并忽略空气阻力，抛出点离地高度为 h；真实实验中的重力加速度可取 9.8 m/s²（或当地测量值），计算结果会略有差异。'
    ],
    thinking: [
      {
        q: '以相同初速度 v₀ 从不同高度 h₁、h₂ 水平抛出两个小球，落地时间之比与水平射程之比分别是多少？',
        a: '由 t = √(2h/g) 得 t₁∶t₂ = √h₁∶√h₂；由 x = v₀t 得 x₁∶x₂ = √h₁∶√h₂，落地时间之比与水平射程之比相同。'
      },
      {
        q: '在平抛轨迹上取 A、B、C 三点，相邻两点间水平距离相等且均为 Δx，竖直距离分别为 y₁、y₂。若相邻两点对应的时间间隔为 T，如何求 v₀ 和 g？',
        a: '水平方向匀速运动：v₀ = Δx/T；竖直方向匀加速运动：y₂ − y₁ = gT²，故 g = (y₂ − y₁)/T²。'
      },
      {
        q: '平抛运动中，落地速度的方向与水平方向的夹角 θ 满足什么关系？落地速度大小由哪些因素决定？',
        a: 'tanθ = v_y/v₀ = gt/v₀ = √(2gh)/v₀，θ 随 h、v₀ 等因素变化；落地速度 v = √(v₀² + v_y²) = √(v₀² + 2gh)，由初速度 v₀ 和下落高度 h 共同决定。'
      }
    ],
    mount: function (root, api) {
      root.innerHTML = `
        <div class="lab-sim-grid">
          <div class="lab-stage">
            <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="平抛运动轨迹、等时间位置与自由落体对比图" font-family="system-ui, -apple-system, 'Segoe UI', 'Microsoft YaHei', 'PingFang SC', sans-serif">
              <g data-lab-svg-scene></g>
            </svg>
          </div>
          <div class="lab-panel">
            <div class="lab-controls">
              <div class="lab-control">
                <div class="lab-control-head"><label for="t04-v0">初速度 v₀</label><span class="lab-control-value" data-lab-display="v0">4.00 m/s</span></div>
                <input type="range" class="lab-slider" id="t04-v0" data-lab-control="v0" min="1" max="6" step="0.1" value="4">
              </div>
              <div class="lab-control">
                <div class="lab-control-head"><label for="t04-h">抛出高度 h</label><span class="lab-control-value" data-lab-display="h">3.20 m</span></div>
                <input type="range" class="lab-slider" id="t04-h" data-lab-control="h" min="1" max="5" step="0.1" value="3.2">
              </div>
            </div>
            <div class="lab-readouts">
              <div class="lab-readout"><small>飞行时间 t = √(2h/g)</small><b data-lab-output="t">0.80</b><span>s</span></div>
              <div class="lab-readout"><small>水平射程 x = v₀t</small><b data-lab-output="x">3.200</b><span>m</span></div>
              <div class="lab-readout"><small>落地竖直分速度 v_y = gt</small><b data-lab-output="vy">8.00</b><span>m/s</span></div>
              <div class="lab-readout"><small>落地合速度 v</small><b data-lab-output="v">8.94</b><span>m/s</span></div>
              <div class="lab-readout"><small>速度偏角 θ（与水平方向）</small><b data-lab-output="theta">63.4</b><span>°</span></div>
            </div>
          </div>
        </div>
        <div class="lab-note">仿真设定：取 g = 10 m/s²，忽略空气阻力，小球从离地高度 h 处以水平初速度 v₀ 抛出；图中蓝色曲线为平抛轨迹，每 0.1 s 的深蓝圆点与橙色圆点分别表示平抛小球和同时从同一高度自由下落的小球，浅色水平虚线连接同一时刻的两个位置（等高）。橙色圆点所在竖直虚线为自由落体的对比路径（为便于观察，水平方向略微错开）。</div>
        <div class="lab-record-bar">
          <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
          <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
          <span class="lab-record-hint" data-lab-record-hint aria-live="polite">已记录 0 组</span>
        </div>
        <div class="lab-table-wrap">
          <table class="lab-data-table">
            <thead><tr><th>序号</th><th>v₀ (m/s)</th><th>h (m)</th><th>t (s)</th><th>x (m)</th><th>v_y (m/s)</th><th>v (m/s)</th></tr></thead>
            <tbody data-lab-records></tbody>
          </table>
        </div>
      `;
      var scene = root.querySelector('[data-lab-svg-scene]');
      var elV0 = root.querySelector('[data-lab-control="v0"]');
      var elH = root.querySelector('[data-lab-control="h"]');
      var dispV0 = root.querySelector('[data-lab-display="v0"]');
      var dispH = root.querySelector('[data-lab-display="h"]');
      var outT = root.querySelector('[data-lab-output="t"]');
      var outX = root.querySelector('[data-lab-output="x"]');
      var outVy = root.querySelector('[data-lab-output="vy"]');
      var outV = root.querySelector('[data-lab-output="v"]');
      var outTheta = root.querySelector('[data-lab-output="theta"]');
      var tbody = root.querySelector('[data-lab-records]');
      var hint = root.querySelector('[data-lab-record-hint]');
      var G = 10, RAD = Math.PI / 180;
      var state = { v0: 4, h: 3.2, T: 0.8, range: 3.2, vy: 8, v: 8.944, theta: 63.435 };

      function compute() {
        state.v0 = Number(elV0.value);
        state.h = Number(elH.value);
        state.T = Math.sqrt(2 * state.h / G);
        state.range = state.v0 * state.T;
        state.vy = G * state.T;
        state.v = Math.sqrt(state.v0 * state.v0 + state.vy * state.vy);
        state.theta = Math.atan2(state.vy, state.v0) / RAD;
      }

      function buildScene() {
        var X0 = 80, X1 = 580, Y0 = 48, Y1 = 248, AXISY = 264, xMax = 6, yMax = 5, FFX = 92;
        function px(m) { return X0 + (m / xMax) * (X1 - X0); }
        function py(m) { return Y0 + (m / yMax) * (Y1 - Y0); }
        var h = state.h, v0 = state.v0, T = state.T, range = state.range;
        var groundY = py(h);
        var ex = px(range);
        var s = '';

        /* 网格 */
        for (var i = 1; i <= 6; i++) {
          var gx = px(i);
          s += `<line x1="${gx.toFixed(1)}" y1="${Y0}" x2="${gx.toFixed(1)}" y2="${Y1}" stroke="#d7e8f3" stroke-width="1"/>`;
        }
        for (var j = 1; j <= 5; j++) {
          var gy = py(j);
          s += `<line x1="${X0}" y1="${gy.toFixed(1)}" x2="${X1}" y2="${gy.toFixed(1)}" stroke="#d7e8f3" stroke-width="1"/>`;
        }
        /* 坐标轴 */
        s += `<line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${AXISY}" stroke="#7fa9c4" stroke-width="1.4"/>`;
        s += `<line x1="${X0}" y1="${AXISY}" x2="586" y2="${AXISY}" stroke="#7fa9c4" stroke-width="1.4"/>`;
        for (var m = 0; m <= 6; m++) {
          var tx = px(m);
          s += `<line x1="${tx.toFixed(1)}" y1="${AXISY}" x2="${tx.toFixed(1)}" y2="${AXISY + 4}" stroke="#7fa9c4" stroke-width="1.2"/>`;
          s += `<text x="${tx.toFixed(1)}" y="${AXISY + 17}" text-anchor="middle" font-size="9.5" fill="#456b82">${m}</text>`;
        }
        for (var n = 0; n <= 5; n++) {
          var ty = py(n);
          s += `<line x1="${X0 - 4}" y1="${ty.toFixed(1)}" x2="${X0}" y2="${ty.toFixed(1)}" stroke="#7fa9c4" stroke-width="1.2"/>`;
          s += `<text x="${X0 - 7}" y="${(ty + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="#456b82">${n}</text>`;
        }
        s += `<text x="${X0}" y="25" font-size="10.5" fill="#456b82">y / m（竖直向下）</text>`;
        s += `<text x="586" y="296" text-anchor="end" font-size="10.5" fill="#456b82">x / m</text>`;
        s += `<text x="88" y="43" font-size="10" fill="#10344a">抛出点 O</text>`;
        s += `<circle cx="${X0}" cy="${Y0}" r="4.2" fill="#10344a" stroke="#ffffff" stroke-width="1.5"/>`;

        /* 图例 */
        s += `<line x1="408" y1="23" x2="430" y2="23" stroke="#1f8bc4" stroke-width="3" stroke-linecap="round"/>`;
        s += `<text x="436" y="27" font-size="10.5" fill="#10344a">平抛轨迹</text>`;
        s += `<line x1="504" y1="23" x2="526" y2="23" stroke="#d68a1f" stroke-width="2" stroke-dasharray="4 3"/>`;
        s += `<circle cx="515" cy="23" r="3" fill="#d68a1f"/>`;
        s += `<text x="532" y="27" font-size="10.5" fill="#10344a">自由落体对比</text>`;

        /* 自由落体对比路径 */
        s += `<line x1="${FFX}" y1="${Y0}" x2="${FFX}" y2="${groundY.toFixed(1)}" stroke="#d68a1f" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>`;

        /* 等时间位置与等高连线 */
        var nMark = Math.floor(T / 0.1 + 1e-9);
        var marks = [];
        for (var k = 1; k <= nMark; k++) {
          var tk = k * 0.1;
          var mx = px(v0 * tk);
          var my = py(0.5 * G * tk * tk);
          marks.push({ x: mx, y: my });
          s += `<line x1="${FFX}" y1="${my.toFixed(1)}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#b9d3e4" stroke-width="1.1" stroke-dasharray="2 4"/>`;
        }

        /* 轨迹 */
        var pts = [];
        for (var q = 0; q <= 60; q++) {
          var tq = T * q / 60;
          pts.push(px(v0 * tq).toFixed(1) + ',' + py(0.5 * G * tq * tq).toFixed(1));
        }
        s += `<polyline points="${pts.join(' ')}" fill="none" stroke="#1f8bc4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;

        /* 地面 */
        s += `<line x1="78" y1="${groundY.toFixed(1)}" x2="588" y2="${groundY.toFixed(1)}" stroke="#b08968" stroke-width="2.4" stroke-linecap="round"/>`;
        for (var hx = 86; hx <= 578; hx += 16) {
          s += `<line x1="${hx}" y1="${groundY.toFixed(1)}" x2="${(hx - 6).toFixed(1)}" y2="${Math.min(groundY + 6, 258).toFixed(1)}" stroke="#cbb094" stroke-width="1"/>`;
        }

        /* 等时间标记点 */
        for (var a1 = 0; a1 < marks.length; a1++) {
          var mk = marks[a1];
          s += `<circle cx="${FFX}" cy="${mk.y.toFixed(1)}" r="3.2" fill="#d68a1f" stroke="#ffffff" stroke-width="1.1"/>`;
        }
        for (var a2 = 0; a2 < marks.length; a2++) {
          var mk2 = marks[a2];
          s += `<circle cx="${mk2.x.toFixed(1)}" cy="${mk2.y.toFixed(1)}" r="3.4" fill="#0e5a86" stroke="#ffffff" stroke-width="1.2"/>`;
        }

        /* 落点与标注 */
        s += `<line x1="${ex.toFixed(1)}" y1="${groundY.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${AXISY}" stroke="#c5443d" stroke-width="1.3" stroke-dasharray="4 4"/>`;
        s += `<circle cx="${ex.toFixed(1)}" cy="${groundY.toFixed(1)}" r="5.5" fill="#c5443d" stroke="#ffffff" stroke-width="2"/>`;
        s += `<text x="${ex.toFixed(1)}" y="${(groundY + 14).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c5443d" paint-order="stroke" stroke="#f4fbff" stroke-width="3">x = ${api.fmt(range, 3)} m</text>`;
        s += `<text x="586" y="${(groundY - 7).toFixed(1)}" text-anchor="end" font-size="10.5" font-weight="700" fill="#8a5a2b" paint-order="stroke" stroke="#f4fbff" stroke-width="3">地面（h = ${api.fmt(h, 2)} m）</text>`;
        s += `<text x="${X0}" y="296" font-size="10" fill="#456b82">等时间间隔 0.1 s：水平间距相等，竖直间距逐渐增大</text>`;
        return s;
      }

      function render() {
        compute();
        dispV0.textContent = api.fmt(state.v0, 2) + ' m/s';
        dispH.textContent = api.fmt(state.h, 2) + ' m';
        outT.textContent = api.fmt(state.T, 2);
        outX.textContent = api.fmt(state.range, 3);
        outVy.textContent = api.fmt(state.vy, 2);
        outV.textContent = api.fmt(state.v, 2);
        outTheta.textContent = api.fmt(state.theta, 1);
        scene.innerHTML = buildScene();
      }

      function addRecord() {
        render();
        var tr = tbody.insertRow(-1);
        var cells = [
          String(tbody.rows.length),
          api.fmt(state.v0, 1),
          api.fmt(state.h, 1),
          api.fmt(state.T, 2),
          api.fmt(state.range, 3),
          api.fmt(state.vy, 2),
          api.fmt(state.v, 2)
        ];
        for (var i = 0; i < cells.length; i++) tr.insertCell(-1).textContent = cells[i];
        hint.textContent = '已记录 ' + tbody.rows.length + ' 组';
      }

      function clearRecords() {
        tbody.innerHTML = '';
        hint.textContent = '已记录 0 组';
      }

      elV0.addEventListener('input', render);
      elH.addEventListener('input', render);
      root.querySelector('[data-lab-action="record"]').addEventListener('click', addRecord);
      root.querySelector('[data-lab-action="clear"]').addEventListener('click', clearRecords);
      render();
    }
  });
})();

/* 格物 · 高中物理 · M2 圆周与能量 专属实验作者源文件（T05–T10）
 * 本文件只注册实验对象到 window.GEWU_LABS_SOURCE，由 tools/build-labs.mjs 合并。
 * 所有仿真均为教学模型，常量与理想化条件写在讲义、实验台注记与读数中。
 */
(function () {
  'use strict';

  /* 通用 SVG 箭头：从 (x1, y1) 指向 (x2, y2)，返回 SVG 片段字符串 */
  function labArrow(x1, y1, x2, y2, color, width) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var ux = dx / len;
    var uy = dy / len;
    var head = Math.min(8, Math.max(5, len * 0.35));
    var bx = x2 - ux * head;
    var by = y2 - uy * head;
    var px = -uy * head * 0.55;
    var py = ux * head * 0.55;
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round"/>' +
      '<polygon points="' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' ' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' ' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + '" fill="' + color + '"/>';
  }

  /* 双向尺寸箭头 */
  function labDoubleArrow(x1, y1, x2, y2, color, width) {
    return labArrow(x1, y1, x2, y2, color, width) + labArrow(x2, y2, x1, y1, color, width);
  }

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T05-lab',
    topicId: 'T05',
    title: '探究向心力大小与半径、角速度、质量的关系',
    type: '教材实验',
    tagline: '用向心力演示器控制变量，探究向心力 F 与质量 m、半径 r、角速度 ω 的定量关系。',
    aim: '用控制变量法探究做匀速圆周运动的小球所需向心力 F 与小球质量 m、运动半径 r、角速度 ω 的关系，验证 F = mω²r，并体会向心力由指向圆心的合力提供、线速度 v = ωr。',
    equipment: [
      '向心力演示器（含皮带轮、标尺、弹簧测力套筒、转臂）',
      '质量不同的钢球、铝球（附质量标记）',
      '天平（或电子秤）',
      '刻度尺、游标卡尺',
      '转速可调的电动机与皮带轮',
      '停表或光电测速装置'
    ],
    principle: '做匀速圆周运动的物体，加速度方向始终指向圆心，大小 a = ω²r = v²/r。由牛顿第二定律，物体所需向心力 F = ma = mω²r，方向始终指向圆心；线速度 v = ωr，方向沿圆周切线。\n\n当质量 m、半径 r 一定时，F 与 ω² 成正比；当 m、ω 一定时，F 与 r 成正比；当 r、ω 一定时，F 与 m 成正比。实验中用向心力演示器让小球随转臂做匀速圆周运动，由标尺读出弹簧提供的向心力，用皮带轮传动比与转速测出角速度 ω = 2πn；采用控制变量法，每次只改变一个量，记录多组数据，分别作 F–ω²、F–r、F–m 图像。若图像均为过原点的直线，则说明 F ∝ ω²、F ∝ r、F ∝ m，综合得 F = mω²r。\n\n本仿真取小球质量 m、轨道半径 r、角速度 ω 为可调量，按 F = mω²r 与 v = ωr 计算；向心力由弹簧拉力提供，转台在水平面内匀速转动，忽略空气阻力与摩擦，小球视为质点。',
    steps: [
      '用天平测出钢球、铝球的质量并标记，用刻度尺测出转臂上小球的转动半径 r。',
      '保持小球质量 m 和半径 r 不变，启动电动机，改变皮带轮传动比或转速，使 ω 取 2、3、4、5、6 rad/s 等不同值，待小球轨迹稳定后由标尺读出向心力 F，记入表格。',
      '保持 m 和 ω 不变，把小球分别固定在半径不同的槽位上，改变 r 并读取对应的向心力 F。',
      '保持 r 和 ω 不变，换用质量不同的钢球、铝球，重复测量并记录向心力 F。',
      '分别作 F–ω²、F–r、F–m 图像，求各图线斜率，比较斜率与理论式中对应系数的关系，归纳 F 与 m、r、ω 的关系。',
      '重复测量多次取平均值，检查图线是否过原点，并分析弹簧测力、摩擦等带来的误差。'
    ],
    dataProcessing: '记录每组的小球质量 m/kg、半径 r/m、转速 n/(r·s⁻¹) 或角速度 ω/(rad·s⁻¹)，由 ω = 2πn 换算，读取向心力 F/N。先作 F–ω² 图：当 m、r 一定时，图线应为过原点的直线，斜率 k₁ = mr；再作 F–r 图（斜率 k₂ = mω²）与 F–m 图（斜率 k₃ = ω²r）。用图线斜率与理论系数比较，或计算各组 F/(mω²r)，若比值在误差允许范围内接近 1，则说明 F = mω²r。注意横、纵坐标的标度与单位，描点后用直线拟合，不让个别偏离点主导图线。',
    conclusion: '在实验误差允许范围内，做匀速圆周运动的小球所需向心力与角速度的平方成正比、与轨道半径成正比、与小球质量成正比，即 F = mω²r = mv²/r，方向始终指向圆心。该结论适用于速度大小不变、半径固定的匀速圆周运动；若角速度改变而半径不变，需重新达到稳定转动后再读数。',
    errors: [
      '弹簧测力套筒或标尺存在零点误差，读数时视线未与刻度线齐平，造成向心力读数偏大或偏小。',
      '皮带传动存在打滑，实际转速低于由电动机转速估算的值，使 ω 偏小、按 F = mω²r 计算的比值偏大。',
      '小球转动时受空气阻力与转臂摩擦，且轨迹可能偏离理想圆周，半径 r 与 ω 的测量存在系统误差。'
    ],
    notes: [
      '转动前检查小球是否固定牢靠、皮带轮是否张紧；转动时不要把手伸入转臂扫过的区域，防止碰伤。',
      '每次改变转速后应等待转动稳定再读数；角速度换算时注意转速单位是 r/s（转每秒）还是 r/min，1 r/s = 2π rad/s。',
      '本仿真按 F = mω²r、v = ωr 计算，取小球为质点、转动半径为 r，读数用于理解规律，不代表真实测量数据。'
    ],
    thinking: [
      {
        q: '若保持 m 和 r 不变，把角速度增大为原来的 2 倍，所需向心力变为原来的几倍？',
        a: '由 F = mω²r 可知变为原来的 4 倍；因为向心力与角速度的平方成正比，而不是与角速度成正比。'
      },
      {
        q: '当 ω、r 不变，换用质量为原来 2 倍的小球时，标尺读数和线速度如何变化？',
        a: '由 F = mω²r，向心力变为原来的 2 倍，标尺读数加倍；由 v = ωr，线速度不变，因为线速度只与 ω 和 r 有关。'
      }
    ],
    mount: function (root, api) {
      var fmt = api.fmt;
      var reduceMotion = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="向心力演示器俯视示意图：小球随转台做匀速圆周运动，显示半径、向心力与线速度方向"></svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t05-m">小球质量 m</label><span class="lab-control-value" data-lab-value="m">0.30 kg</span></div>',
        '        <input type="range" class="lab-slider" id="t05-m" data-lab-control="m" min="0.10" max="0.50" step="0.05" value="0.30">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t05-r">转动半径 r</label><span class="lab-control-value" data-lab-value="r">0.30 m</span></div>',
        '        <input type="range" class="lab-slider" id="t05-r" data-lab-control="r" min="0.10" max="0.50" step="0.05" value="0.30">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t05-omega">角速度 ω</label><span class="lab-control-value" data-lab-value="omega">4.00 rad/s</span></div>',
        '        <input type="range" class="lab-slider" id="t05-omega" data-lab-control="omega" min="2.0" max="8.0" step="0.5" value="4.0">',
        '      </div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>向心力 F</small><b data-lab-output="F">1.44</b><span>N</span></div>',
        '      <div class="lab-readout"><small>线速度 v</small><b data-lab-output="v">1.20</b><span>m/s</span></div>',
        '      <div class="lab-readout"><small>角速度 ω</small><b data-lab-output="omega">4.00</b><span>rad/s</span></div>',
        '      <div class="lab-readout"><small>转动半径 r</small><b data-lab-output="r">0.30</b><span>m</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap">',
        '  <table class="lab-data-table">',
        '    <thead><tr><th>质量 m/kg</th><th>半径 r/m</th><th>角速度 ω/(rad·s⁻¹)</th><th>线速度 v/(m·s⁻¹)</th><th>向心力 F/N</th></tr></thead>',
        '    <tbody data-lab-records></tbody>',
        '  </table>',
        '</div>',
        '<p class="lab-note">实验条件：转台在水平面内做匀速圆周运动，忽略空气阻力与摩擦；小球视为质点，向心力由弹簧拉力提供。仿真按 F = mω²r、v = ωr 计算，读数用于理解规律。</p>'
      ].join('\n');

      function q(sel) { return root.querySelector(sel); }
      var sliders = {
        m: q('[data-lab-control="m"]'),
        r: q('[data-lab-control="r"]'),
        omega: q('[data-lab-control="omega"]')
      };
      var out = {
        F: q('[data-lab-output="F"]'),
        v: q('[data-lab-output="v"]'),
        omega: q('[data-lab-output="omega"]'),
        r: q('[data-lab-output="r"]')
      };
      var val = {
        m: q('[data-lab-value="m"]'),
        r: q('[data-lab-value="r"]'),
        omega: q('[data-lab-value="omega"]')
      };
      var svg = q('[data-lab-visual]');
      var tbody = q('[data-lab-records]');
      var hint = q('[data-lab-record-hint]');

      var CX = 215;
      var CY = 150;
      var state = { m: 0.30, r: 0.30, omega: 4.0 };
      var calc = { m: 0.30, r: 0.30, omega: 4.0, F: 1.44, v: 1.2 };
      var angle = 0.6;

      function render() {
        state.m = parseFloat(sliders.m.value);
        state.r = parseFloat(sliders.r.value);
        state.omega = parseFloat(sliders.omega.value);
        var F = state.m * state.omega * state.omega * state.r;
        var v = state.omega * state.r;
        calc = { m: state.m, r: state.r, omega: state.omega, F: F, v: v };

        val.m.textContent = fmt(state.m, 2) + ' kg';
        val.r.textContent = fmt(state.r, 2) + ' m';
        val.omega.textContent = fmt(state.omega, 2) + ' rad/s';
        out.F.textContent = fmt(F, 2);
        out.v.textContent = fmt(v, 2);
        out.omega.textContent = fmt(state.omega, 2);
        out.r.textContent = fmt(state.r, 2);

        var R = state.r * 200;
        var ballR = 11;
        var fLen = Math.max(6, Math.min(R - 16, 10 + 46 * Math.sqrt(F / 16)));
        var vLen = Math.min(54, 8 + 12 * v);
        var deg = (angle * 180 / Math.PI).toFixed(2);
        var fStart = CX + R - ballR;
        var fEnd = fStart - fLen;
        var vEnd = CY + ballR + vLen;

        svg.innerHTML = [
          '<rect x="10" y="10" width="620" height="280" rx="16" fill="#f4fbff" stroke="#d7e8f3"/>',
          '<text x="26" y="26" font-size="12" fill="#5a7d90">向心力演示器（俯视示意）：小球随转台匀速转动</text>',
          '<circle cx="' + CX + '" cy="' + CY + '" r="118" fill="#eaf6fd" stroke="#b9dcef" stroke-width="1.5"/>',
          '<circle cx="' + CX + '" cy="' + CY + '" r="' + R.toFixed(1) + '" fill="none" stroke="#9fc9df" stroke-width="1.4" stroke-dasharray="5 6"/>',
          '<g data-lab-rot="t05" transform="rotate(' + deg + ' ' + CX + ' ' + CY + ')">',
          '  <line x1="' + CX + '" y1="' + CY + '" x2="' + fStart.toFixed(1) + '" y2="' + CY + '" stroke="#1f8bc4" stroke-width="2"/>',
          '  ' + labArrow(fStart, CY, fEnd, CY, '#c5443d', 3),
          '  <text x="' + ((fStart + fEnd) / 2).toFixed(1) + '" y="' + (CY - 9) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#c5443d">F</text>',
          '  <circle cx="' + (CX + R).toFixed(1) + '" cy="' + CY + '" r="' + ballR + '" fill="#0e5a86" stroke="#ffffff" stroke-width="2"/>',
          '  <circle cx="' + (CX + R - 4).toFixed(1) + '" cy="' + (CY - 4) + '" r="3.2" fill="#8fd8f5" opacity="0.85"/>',
          '  <text x="' + (CX + R).toFixed(1) + '" y="' + (CY + 4) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">m</text>',
          '  ' + labArrow(CX + R, CY + ballR, CX + R, vEnd, '#168f7a', 3),
          '  <text x="' + (CX + R + 13).toFixed(1) + '" y="' + (CY + ballR + vLen * 0.6 + 3).toFixed(1) + '" font-size="13" font-weight="700" fill="#168f7a">v</text>',
          '</g>',
          '<circle cx="' + CX + '" cy="' + CY + '" r="6" fill="#0e5a86"/>',
          '<text x="' + (CX - 17) + '" y="' + (CY + 21) + '" font-size="12" font-weight="700" fill="#0e5a86">O</text>',
          '<rect x="382" y="38" width="228" height="224" rx="14" fill="#f4fbff" stroke="#d7e8f3"/>',
          '<text x="496" y="68" text-anchor="middle" font-size="16" font-weight="700" fill="#0e5a86">F = mω²r</text>',
          '<text x="496" y="88" text-anchor="middle" font-size="11" fill="#5a7d90">向心力方向始终指向圆心 O</text>',
          '<text x="404" y="118" font-size="13" fill="#10344a">质量 m = ' + fmt(state.m, 2) + ' kg</text>',
          '<text x="404" y="144" font-size="13" fill="#10344a">半径 r = ' + fmt(state.r, 2) + ' m</text>',
          '<text x="404" y="170" font-size="13" fill="#10344a">角速度 ω = ' + fmt(state.omega, 2) + ' rad/s</text>',
          '<text x="404" y="196" font-size="13" fill="#10344a">线速度 v = ωr = ' + fmt(v, 2) + ' m/s</text>',
          '<text x="404" y="224" font-size="13.5" font-weight="700" fill="#c5443d">向心力 F = ' + fmt(F, 2) + ' N</text>',
          '<text x="404" y="250" font-size="10.5" fill="#5a7d90">黄色虚线圆为半径 r 对应的运动轨迹</text>'
        ].join('\n');
      }

      Object.keys(sliders).forEach(function (key) {
        sliders[key].addEventListener('input', render);
      });

      q('[data-lab-action="record"]').addEventListener('click', function () {
        tbody.insertAdjacentHTML('beforeend',
          '<tr><td>' + fmt(calc.m, 2) + '</td><td>' + fmt(calc.r, 2) + '</td><td>' + fmt(calc.omega, 2) + '</td><td>' + fmt(calc.v, 2) + '</td><td>' + fmt(calc.F, 2) + '</td></tr>');
        hint.textContent = '已记录 ' + tbody.children.length + ' 组';
      });
      q('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        hint.textContent = '已记录 0 组';
      });

      render();

      if (!reduceMotion) {
        var last = 0;
        api.raf(function (ms) {
          if (last === 0) last = ms;
          var dt = (ms - last) / 1000;
          last = ms;
          if (dt > 0.1) dt = 0.1;
          angle = (angle + state.omega * dt) % (2 * Math.PI);
          var g = root.querySelector('[data-lab-rot="t05"]');
          if (g) g.setAttribute('transform', 'rotate(' + (angle * 180 / Math.PI).toFixed(2) + ' ' + CX + ' ' + CY + ')');
        });
      }
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T06-lab',
    topicId: 'T06',
    title: '用万有引力定律模拟卫星轨道',
    type: '模型探究',
    tagline: '改变中心天体质量与轨道半径，模拟卫星的线速度、周期和向心加速度。',
    aim: '用万有引力定律分析人造卫星绕中心天体做匀速圆周运动的规律，模拟改变中心天体质量 M 和轨道半径 r 时卫星的线速度、周期与向心加速度，验证 v = √(GM/r)、T = 2π√(r³/GM)、a = GM/r²。',
    equipment: [
      '中心天体（质量 M 可调，本仿真以 10²⁴ kg 为单位）',
      '环绕卫星（质量远小于中心天体，轨道视为圆）',
      '万有引力常量 G = 6.67×10⁻¹¹ N·m²/kg²',
      '轨道半径标尺与周期计时装置（仿真中由计算给出读数）',
      '描点作图工具（作 v²–1/r、a–1/r² 等关系图）'
    ],
    principle: '设中心天体质量为 M、卫星质量为 m，卫星绕中心天体做半径为 r 的匀速圆周运动。中心天体对卫星的万有引力提供向心力：GMm/r² = mv²/r = mω²r = m(4π²/T²)r。\n\n由此可得卫星的线速度 v = √(GM/r)，角速度 ω = √(GM/r³)，周期 T = 2πr/v = 2π√(r³/(GM))，向心加速度 a = GM/r²。可见在圆轨道模型中，v、T、a 只由中心天体质量 M 和轨道半径 r 决定，与卫星质量 m 无关。\n\n本仿真取 G = 6.67×10⁻¹¹ N·m²/kg²，中心天体质量 M 在 2.0×10²⁴～8.0×10²⁴ kg 间可调，轨道半径 r 在 7.0×10⁶～20.0×10⁶ m 间可调。把中心天体视为质量分布均匀的球体（对球外质点等效为全部质量集中于球心），卫星视为质点，轨道为圆轨道，忽略其他天体引力与空气阻力；示意图未按真实比例绘制。',
    steps: [
      '保持中心天体质量 M 不变，改变轨道半径 r（如取 7.0、10.0、14.0、20.0×10⁶ m），记录对应的线速度 v、周期 T 和向心加速度 a。',
      '保持轨道半径 r 不变，改变中心天体质量 M（如取 2.0、4.0、6.0、8.0×10²⁴ kg），记录 v、T、a 的变化。',
      '由 v = √(GM/r) 和 T = 2π√(r³/(GM)) 计算理论值，与仿真读数比较，验证公式。',
      '作 v²–1/r 图像（或 a–1/r² 图像），当 M 一定时图线应为过原点的直线，斜率等于 GM，由此体会 GM 的物理意义。',
      '分析卫星的周期随轨道半径增大的变化趋势，归纳“高轨低速长周期”的规律，并说明各公式的适用条件。'
    ],
    dataProcessing: '记录中心天体质量 M/kg、轨道半径 r/m，读取线速度 v/(m/s)、周期 T/s 和向心加速度 a/(m·s⁻²)。以 M 一定为例，计算 v² 与 1/r，作 v²–1/r 图像，图线应为过原点的直线，斜率 k = GM；由 T = 2πr/v 计算周期并与读数比较。还可作 a–1/r² 图像，斜率应为 GM。比较不同 M 下的图线斜率，说明 M 越大，同半径轨道的卫星线速度和向心加速度越大、周期越短。注意统一用 kg、m、s 计算后再换算成 km/s、min 等常用单位。',
    conclusion: '在圆轨道、中心天体视为质点、卫星只受中心天体万有引力的条件下，卫星的线速度 v = √(GM/r)，周期 T = 2π√(r³/(GM))，向心加速度 a = GM/r²。轨道半径越大，卫星线速度越小、周期越长、向心加速度越小；中心天体质量越大，同一半径轨道的线速度越大、周期越短。',
    errors: [
      '把轨道半径 r 误当成卫星到中心天体表面的高度；公式中的 r 必须是卫星到中心天体球心的距离。',
      '忽略中心天体的半径：若 r 小于中心天体半径，圆轨道模型不再成立；本仿真中 r 取 7.0×10⁶ m 以上，仍按质点模型处理。',
      '计算时单位不统一，如把 M 以 10²⁴ kg 为单位直接代入、或把 r 以 km 代入，都会导致数量级错误；应统一成 kg、m、s 后再代入公式。'
    ],
    notes: [
      '本实验为理想化模型探究：把中心天体视为质量集中于球心的质点、卫星视为质点，轨道为圆轨道，忽略其他天体引力、空气阻力与中心天体自转等因素。',
      '注意 G 的单位是 N·m²/kg²，计算时先把 M、r 换算为国际单位制基本单位；仿真结果用于理解规律，不等同于真实卫星的精确轨道数据。'
    ],
    thinking: [
      {
        q: '同一中心天体，轨道半径增大为原来的 2 倍时，卫星的线速度、周期和向心加速度分别变为原来的多少倍？',
        a: '由 v = √(GM/r)，v 变为原来的 1/√2 倍；由 T = 2π√(r³/(GM))，T 变为原来的 2√2 倍；由 a = GM/r²，a 变为原来的 1/4。'
      },
      {
        q: '为什么不同质量的卫星在同一轨道半径上具有相同的线速度和周期？',
        a: '因为万有引力提供向心力时 GMm/r² = mv²/r，两边约去卫星质量 m，得到 v = √(GM/r)，与卫星质量无关；周期和向心加速度也只由 M、r 决定。'
      }
    ],
    mount: function (root, api) {
      var fmt = api.fmt;
      var reduceMotion = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="卫星绕中心天体做匀速圆周运动的示意图，显示轨道半径、卫星位置与轨迹拖尾"></svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t06-M">中心天体质量 M</label><span class="lab-control-value" data-lab-value="M">6.0×10²⁴ kg</span></div>',
        '        <input type="range" class="lab-slider" id="t06-M" data-lab-control="M" min="2.0" max="8.0" step="0.5" value="6.0">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t06-r">轨道半径 r</label><span class="lab-control-value" data-lab-value="r">10.0×10⁶ m</span></div>',
        '        <input type="range" class="lab-slider" id="t06-r" data-lab-control="r" min="7.0" max="20.0" step="0.5" value="10.0">',
        '      </div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>线速度 v</small><b data-lab-output="v">6.32</b><span>km/s</span></div>',
        '      <div class="lab-readout"><small>周期 T</small><b data-lab-output="T">165.6</b><span>min</span></div>',
        '      <div class="lab-readout"><small>向心加速度 a</small><b data-lab-output="a">4.00</b><span>m/s²</span></div>',
        '      <div class="lab-readout"><small>角速度 ω</small><b data-lab-output="omega">0.000632</b><span>rad/s</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap">',
        '  <table class="lab-data-table">',
        '    <thead><tr><th>M/(10²⁴ kg)</th><th>r/(10⁶ m)</th><th>v/(km·s⁻¹)</th><th>T/min</th><th>a/(m·s⁻²)</th></tr></thead>',
        '    <tbody data-lab-records></tbody>',
        '  </table>',
        '</div>',
        '<p class="lab-note">模型条件：取 G = 6.67×10⁻¹¹ N·m²/kg²，中心天体视为质量集中于球心的质点，卫星做圆轨道运动，忽略其他天体引力与空气阻力。轨道半径 r 从中心天体球心算起；读数按 v = √(GM/r)、T = 2πr/v、a = GM/r² 计算，为教学仿真值。</p>'
      ].join('\n');

      function q(sel) { return root.querySelector(sel); }
      var sliders = {
        M: q('[data-lab-control="M"]'),
        r: q('[data-lab-control="r"]')
      };
      var out = {
        v: q('[data-lab-output="v"]'),
        T: q('[data-lab-output="T"]'),
        a: q('[data-lab-output="a"]'),
        omega: q('[data-lab-output="omega"]')
      };
      var val = {
        M: q('[data-lab-value="M"]'),
        r: q('[data-lab-value="r"]')
      };
      var svg = q('[data-lab-visual]');
      var tbody = q('[data-lab-records]');
      var hint = q('[data-lab-record-hint]');

      var G = 6.67e-11;
      var CX = 212;
      var CY = 150;
      var angle = 0.75;
      var orbitR = 56;
      var Tsec = 0;
      var state = { Mx: 6.0, rx: 10.0 };
      var calc = { Mx: 6.0, rx: 10.0, vKms: 0, Tmin: 0, a: 0 };
      var Tref = 2 * Math.PI * Math.sqrt(Math.pow(10e6, 3) / (G * 6e24));

      function trailPath(a) {
        var a0 = a - 0.9;
        var x0 = CX + orbitR * Math.cos(a0);
        var y0 = CY + orbitR * Math.sin(a0);
        var x1 = CX + orbitR * Math.cos(a);
        var y1 = CY + orbitR * Math.sin(a);
        return 'M ' + x0.toFixed(2) + ' ' + y0.toFixed(2) + ' A ' + orbitR.toFixed(2) + ' ' + orbitR.toFixed(2) + ' 0 0 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2);
      }

      function render() {
        state.Mx = parseFloat(sliders.M.value);
        state.rx = parseFloat(sliders.r.value);
        var M = state.Mx * 1e24;
        var r = state.rx * 1e6;
        var v = Math.sqrt(G * M / r);
        var T = 2 * Math.PI * r / v;
        var acc = G * M / (r * r);
        var omega = 2 * Math.PI / T;
        var vKms = v / 1000;
        var Tmin = T / 60;
        Tsec = T;
        calc = { Mx: state.Mx, rx: state.rx, vKms: vKms, Tmin: Tmin, a: acc };

        val.M.textContent = fmt(state.Mx, 1) + '×10²⁴ kg';
        val.r.textContent = fmt(state.rx, 1) + '×10⁶ m';
        out.v.textContent = fmt(vKms, 2);
        out.T.textContent = fmt(Tmin, 1);
        out.a.textContent = fmt(acc, 2);
        out.omega.textContent = fmt(omega, 6);

        orbitR = 56 + ((state.rx - 7) / 13) * 62;
        var bodyR = 18 + ((state.Mx - 2) / 6) * 10;
        var deg = (angle * 180 / Math.PI).toFixed(2);
        var trail = trailPath(angle);

        svg.innerHTML = [
          '<rect x="10" y="10" width="620" height="280" rx="16" fill="#f4fbff" stroke="#d7e8f3"/>',
          '<text x="24" y="24" font-size="12" fill="#5a7d90">圆轨道卫星（示意图，未按真实比例）</text>',
          '<circle cx="' + CX + '" cy="' + CY + '" r="' + orbitR.toFixed(1) + '" fill="#f7fcff"/>',
          '<circle cx="' + CX + '" cy="' + CY + '" r="' + orbitR.toFixed(1) + '" fill="none" stroke="#9fc9df" stroke-width="1.6" stroke-dasharray="5 6"/>',
          '<path data-lab-trail="t06" d="' + trail + '" fill="none" stroke="#d68a1f" stroke-width="3" stroke-linecap="round" opacity="0.55"/>',
          '<g data-lab-rot="t06" transform="rotate(' + deg + ' ' + CX + ' ' + CY + ')">',
          '  <line x1="' + (CX + bodyR + 4).toFixed(1) + '" y1="' + CY + '" x2="' + (CX + orbitR - 8).toFixed(1) + '" y2="' + CY + '" stroke="#1f8bc4" stroke-width="1.6" stroke-dasharray="4 4"/>',
          '  <circle cx="' + (CX + orbitR).toFixed(1) + '" cy="' + CY + '" r="14" fill="#fde9c8" opacity="0.8"/>',
          '  <circle cx="' + (CX + orbitR).toFixed(1) + '" cy="' + CY + '" r="8" fill="#d68a1f" stroke="#ffffff" stroke-width="2"/>',
          '  <circle cx="' + (CX + orbitR).toFixed(1) + '" cy="' + CY + '" r="2.6" fill="#ffffff"/>',
          '</g>',
          '<circle cx="' + CX + '" cy="' + CY + '" r="' + bodyR.toFixed(1) + '" fill="#1f8bc4" stroke="#0e5a86" stroke-width="1.5"/>',
          '<ellipse cx="' + (CX - bodyR * 0.35).toFixed(1) + '" cy="' + (CY - bodyR * 0.3).toFixed(1) + '" rx="' + (bodyR * 0.42).toFixed(1) + '" ry="' + (bodyR * 0.24).toFixed(1) + '" fill="#7fd3f5" opacity="0.65"/>',
          '<ellipse cx="' + (CX + bodyR * 0.32).toFixed(1) + '" cy="' + (CY + bodyR * 0.36).toFixed(1) + '" rx="' + (bodyR * 0.46).toFixed(1) + '" ry="' + (bodyR * 0.22).toFixed(1) + '" fill="#7fd3f5" opacity="0.55"/>',
          '<text x="' + CX + '" y="' + (CY + 5) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">M</text>',
          '<text x="' + CX + '" y="' + (CY + bodyR + 20).toFixed(1) + '" text-anchor="middle" font-size="11" fill="#0e5a86">中心天体</text>',
          '<rect x="378" y="38" width="238" height="226" rx="14" fill="#f4fbff" stroke="#d7e8f3"/>',
          '<text x="497" y="66" text-anchor="middle" font-size="15" font-weight="700" fill="#0e5a86">v = √(GM/r)</text>',
          '<text x="497" y="84" text-anchor="middle" font-size="10.5" fill="#5a7d90">T = 2πr/v = 2π√(r³/GM)</text>',
          '<text x="398" y="112" font-size="12.5" fill="#10344a">M = ' + fmt(state.Mx, 1) + '×10²⁴ kg</text>',
          '<text x="398" y="136" font-size="12.5" fill="#10344a">r = ' + fmt(state.rx, 1) + '×10⁶ m</text>',
          '<text x="398" y="160" font-size="12.5" fill="#10344a">v = ' + fmt(vKms, 2) + ' km/s</text>',
          '<text x="398" y="184" font-size="12.5" fill="#10344a">T = ' + fmt(Tmin, 1) + ' min</text>',
          '<text x="398" y="208" font-size="12.5" fill="#10344a">a = GM/r² = ' + fmt(acc, 2) + ' m/s²</text>',
          '<text x="398" y="234" font-size="10.5" fill="#5a7d90">轨道半径由中心天体球心算起</text>',
          '<text x="398" y="250" font-size="10.5" fill="#5a7d90">高轨：v 小、T 大、a 小</text>'
        ].join('\n');
      }

      Object.keys(sliders).forEach(function (key) {
        sliders[key].addEventListener('input', render);
      });

      q('[data-lab-action="record"]').addEventListener('click', function () {
        tbody.insertAdjacentHTML('beforeend',
          '<tr><td>' + fmt(calc.Mx, 1) + '</td><td>' + fmt(calc.rx, 1) + '</td><td>' + fmt(calc.vKms, 2) + '</td><td>' + fmt(calc.Tmin, 1) + '</td><td>' + fmt(calc.a, 2) + '</td></tr>');
        hint.textContent = '已记录 ' + tbody.children.length + ' 组';
      });
      q('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        hint.textContent = '已记录 0 组';
      });

      render();

      if (!reduceMotion) {
        var last = 0;
        api.raf(function (ms) {
          if (last === 0) last = ms;
          var dt = (ms - last) / 1000;
          last = ms;
          if (dt > 0.1) dt = 0.1;
          var rate = (2 * Math.PI / 4.0) * (Tref / Tsec);
          angle = (angle + rate * dt) % (2 * Math.PI);
          var g = root.querySelector('[data-lab-rot="t06"]');
          if (g) g.setAttribute('transform', 'rotate(' + (angle * 180 / Math.PI).toFixed(2) + ' ' + CX + ' ' + CY + ')');
          var tr = root.querySelector('[data-lab-trail="t06"]');
          if (tr) tr.setAttribute('d', trailPath(angle));
        });
      }
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T07-lab',
    topicId: 'T07',
    title: '探究双星系统的运动规律',
    type: '模型探究',
    tagline: '改变两星质量与间距，模拟双星绕共同圆心的转动，验证轨道半径与周期公式。',
    aim: '用万有引力定律和匀速圆周运动规律探究双星系统：在相互作用的万有引力提供向心力条件下，推导并验证双星轨道半径 r₁ = m₂L/(m₁+m₂)、r₂ = m₁L/(m₁+m₂) 与周期 T = 2π√(L³/[G(m₁+m₂)])，理解双星“同周期、共圆心、质量大者轨道半径小”的规律。',
    equipment: [
      '两颗可视为质点的恒星，质量 m₁、m₂ 可调（以太阳质量 M☉ = 1.99×10³⁰ kg 为单位）',
      '双星间距离 L 标尺（以 10¹¹ m 为单位）',
      '万有引力常量 G = 6.67×10⁻¹¹ N·m²/kg²',
      '计算机仿真实验台（模型探究）',
      '描点与计算工具（验证 r₁ + r₂ = L、m₁r₁ = m₂r₂ 等）'
    ],
    principle: '双星系统由两颗相距为 L 的恒星组成，它们只在彼此间的万有引力作用下绕共同圆心（系统的质心）做匀速圆周运动。设两星质量分别为 m₁、m₂，轨道半径分别为 r₁、r₂，角速度均为 ω，周期均为 T，且 r₁ + r₂ = L。\n\n对星1：Gm₁m₂/L² = m₁ω²r₁ = m₁(4π²/T²)r₁；对星2：Gm₁m₂/L² = m₂ω²r₂ = m₂(4π²/T²)r₂。两式相比得 m₁r₁ = m₂r₂，即双星到共同圆心的距离与质量成反比；结合 r₁ + r₂ = L 可得 r₁ = m₂L/(m₁+m₂)，r₂ = m₁L/(m₁+m₂)。\n\n把 r₁ + r₂ = L 代入向心力方程可得 G(m₁+m₂)/L² = 4π²L/T²，所以 T = 2π√(L³/[G(m₁+m₂)])。可见周期只由总质量 m₁+m₂ 和间距 L 决定，与两星质量如何分配无关；两星线速度 v₁ = 2πr₁/T、v₂ = 2πr₂/T，且 m₁v₁ = m₂v₂。\n\n本仿真取 G = 6.67×10⁻¹¹ N·m²/kg²，1 M☉ = 1.99×10³⁰ kg，1 年 = 3.156×10⁷ s；m₁、m₂ 在 0.5～3.0 M☉ 间可调，L 在 3.0×10¹¹～10.0×10¹¹ m 间可调。忽略其他天体影响，两星视为质点，轨道为圆轨道；示意图未按真实比例绘制。',
    steps: [
      '取 m₁ = 1.0 M☉、m₂ = 2.0 M☉，改变间距 L（如 3.0、5.0、8.0、10.0×10¹¹ m），记录 r₁、r₂、T、v₁、v₂，观察 r₁ + r₂ 是否等于 L。',
      '保持 m₁、m₂ 不变，比较不同 L 对应的 T，验证 T ∝ L^(3/2) 的规律（或作 T²–L³ 图像）。',
      '保持 L 不变，改变质量组合（如 m₁ = m₂；m₁ 大 m₂ 小；m₁ 小 m₂ 大），记录轨道半径与周期，验证质量大的星轨道半径小。',
      '用公式 r₁ = m₂L/(m₁+m₂)、r₂ = m₁L/(m₁+m₂) 计算理论值，与仿真读数比较，并验证 m₁r₁ = m₂r₂。',
      '用 T = 2π√(L³/[G(m₁+m₂)]) 计算周期并换算成年，与仿真读数比较，分析总质量或间距变化对周期的影响。'
    ],
    dataProcessing: '记录双星质量 m₁、m₂、间距 L，读取 r₁、r₂、T、v₁、v₂。先检验 r₁ + r₂ = L 以及 m₁r₁ = m₂r₂（即 r₁/r₂ = m₂/m₁）；再由 r₁ = m₂L/(m₁+m₂)、r₂ = m₁L/(m₁+m₂) 计算理论值并与读数比较。保持质量不变时，以 L³ 为横轴、T² 为纵轴作图，图线应为过原点的直线，斜率 k = 4π²/[G(m₁+m₂)]，由斜率可求总质量 m₁+m₂ = 4π²/(Gk)。最后用 v = 2πr/T 检验线速度，计算前统一到 m、kg、s，再换算成年、km/s。',
    conclusion: '在只有相互间万有引力提供向心力、两星做匀速圆周运动的理想条件下：双星绕共同圆心（质心）转动，周期和角速度相同；轨道半径与质量成反比，r₁ = m₂L/(m₁+m₂)、r₂ = m₁L/(m₁+m₂)，且 r₁ + r₂ = L；周期 T = 2π√(L³/[G(m₁+m₂)])，由总质量和间距决定，与两星质量如何分配无关。',
    errors: [
      '误认为两星绕连线上某颗星转动或轨道半径就是 L；实际上两星绕共同质心转动，r₁ + r₂ = L，且质量大的星轨道半径小。',
      '把 L 当成某一颗星的轨道半径代入周期公式，或漏掉总质量中的一颗星；T 公式分母应为 G(m₁+m₂)，根号内应为 L³。',
      '单位换算出错（M☉、年、10¹¹ m 与基本单位混用）导致周期数量级错误；计算前应先统一到 kg、m、s。'
    ],
    notes: [
      '注意公式中的 L 是两星中心间的距离，r₁、r₂ 是两星到共同圆心的距离；双星模型忽略恒星大小及其他天体引力。',
      '本仿真取 G = 6.67×10⁻¹¹ N·m²/kg²、M☉ = 1.99×10³⁰ kg、1 年 = 3.156×10⁷ s，结果用于理解双星规律，不等同于真实观测数据。'
    ],
    thinking: [
      {
        q: '双星系统中，质量较大的恒星轨道半径较大还是较小？为什么？',
        a: '较小。两星所受万有引力大小相等、角速度相同，由 Gm₁m₂/L² = m₁ω²r₁ = m₂ω²r₂ 得 m₁r₁ = m₂r₂，轨道半径与质量成反比，所以质量较大的恒星轨道半径较小。'
      },
      {
        q: '若两星总质量不变，把间距 L 增大为原来的 2 倍，周期变为原来的几倍？',
        a: '由 T = 2π√(L³/[G(m₁+m₂)])，总质量不变时 T ∝ L^(3/2)，所以周期变为原来的 2^(3/2) = 2√2 ≈ 2.83 倍。'
      },
      {
        q: '双星系统中两星的线速度大小与质量有什么关系？',
        a: '由 v = 2πr/T 与 m₁r₁ = m₂r₂ 得 m₁v₁ = m₂v₂，即线速度大小与质量成反比；质量大的星线速度小。'
      }
    ],
    mount: function (root, api) {
      var fmt = api.fmt;
      var reduceMotion = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="双星系统示意图：两颗恒星绕共同圆心 O 转动，标出各自轨道半径 r₁、r₂ 与间距 L"></svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t07-m1">恒星1质量 m₁</label><span class="lab-control-value" data-lab-value="m1">1.0 M☉</span></div>',
        '        <input type="range" class="lab-slider" id="t07-m1" data-lab-control="m1" min="0.5" max="3.0" step="0.1" value="1.0">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t07-m2">恒星2质量 m₂</label><span class="lab-control-value" data-lab-value="m2">2.0 M☉</span></div>',
        '        <input type="range" class="lab-slider" id="t07-m2" data-lab-control="m2" min="0.5" max="3.0" step="0.1" value="2.0">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t07-L">两星间距 L</label><span class="lab-control-value" data-lab-value="L">4.00×10¹¹ m</span></div>',
        '        <input type="range" class="lab-slider" id="t07-L" data-lab-control="L" min="3.0" max="10.0" step="0.25" value="4.0">',
        '      </div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>轨道半径 r₁</small><b data-lab-output="r1">2.67</b><span>×10¹¹ m</span></div>',
        '      <div class="lab-readout"><small>轨道半径 r₂</small><b data-lab-output="r2">1.33</b><span>×10¹¹ m</span></div>',
        '      <div class="lab-readout"><small>周期 T</small><b data-lab-output="T">2.53</b><span>年</span></div>',
        '      <div class="lab-readout"><small>线速度 v₁</small><b data-lab-output="v1">21.04</b><span>km/s</span></div>',
        '      <div class="lab-readout"><small>线速度 v₂</small><b data-lab-output="v2">10.52</b><span>km/s</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap">',
        '  <table class="lab-data-table">',
        '    <thead><tr><th>m₁/M☉</th><th>m₂/M☉</th><th>L/(10¹¹ m)</th><th>r₁/(10¹¹ m)</th><th>r₂/(10¹¹ m)</th><th>T/年</th><th>v₁/(km·s⁻¹)</th><th>v₂/(km·s⁻¹)</th></tr></thead>',
        '    <tbody data-lab-records></tbody>',
        '  </table>',
        '</div>',
        '<p class="lab-note">模型条件：取 G = 6.67×10⁻¹¹ N·m²/kg²、1 M☉ = 1.99×10³⁰ kg、1 年 = 3.156×10⁷ s；两星视为质点，只在相互间万有引力作用下绕共同质心做匀速圆周运动。按 r₁ = m₂L/(m₁+m₂)、r₂ = m₁L/(m₁+m₂)、T = 2π√(L³/[G(m₁+m₂)]) 计算，为教学仿真值。</p>'
      ].join('\n');

      function q(sel) { return root.querySelector(sel); }
      var sliders = {
        m1: q('[data-lab-control="m1"]'),
        m2: q('[data-lab-control="m2"]'),
        L: q('[data-lab-control="L"]')
      };
      var out = {
        r1: q('[data-lab-output="r1"]'),
        r2: q('[data-lab-output="r2"]'),
        T: q('[data-lab-output="T"]'),
        v1: q('[data-lab-output="v1"]'),
        v2: q('[data-lab-output="v2"]')
      };
      var val = {
        m1: q('[data-lab-value="m1"]'),
        m2: q('[data-lab-value="m2"]'),
        L: q('[data-lab-value="L"]')
      };
      var svg = q('[data-lab-visual]');
      var tbody = q('[data-lab-records]');
      var hint = q('[data-lab-record-hint]');

      var G = 6.67e-11;
      var MS = 1.99e30;
      var YR = 3.156e7;
      var CX = 320;
      var CY = 138;
      var PXL = 11.5;
      var angle = 0.6;
      var Tsec = 0;
      var state = { m1x: 1.0, m2x: 2.0, Lx: 4.0 };
      var calc = { m1x: 1.0, m2x: 2.0, Lx: 4.0, r1u: 2.67, r2u: 1.33, Tyr: 2.53, v1k: 21.04, v2k: 10.52 };
      var Tref = 2 * Math.PI * Math.sqrt(Math.pow(4e11, 3) / (G * (1 * MS + 2 * MS)));

      function render() {
        state.m1x = parseFloat(sliders.m1.value);
        state.m2x = parseFloat(sliders.m2.value);
        state.Lx = parseFloat(sliders.L.value);
        var m1 = state.m1x * MS;
        var m2 = state.m2x * MS;
        var L = state.Lx * 1e11;
        var sum = m1 + m2;
        var r1 = m2 * L / sum;
        var r2 = m1 * L / sum;
        var T = 2 * Math.PI * Math.sqrt(L * L * L / (G * sum));
        var Tyr = T / YR;
        var v1 = 2 * Math.PI * r1 / T;
        var v2 = 2 * Math.PI * r2 / T;
        var r1u = r1 / 1e11;
        var r2u = r2 / 1e11;
        var v1k = v1 / 1000;
        var v2k = v2 / 1000;
        Tsec = T;
        calc = { m1x: state.m1x, m2x: state.m2x, Lx: state.Lx, r1u: r1u, r2u: r2u, Tyr: Tyr, v1k: v1k, v2k: v2k };

        val.m1.textContent = fmt(state.m1x, 1) + ' M☉';
        val.m2.textContent = fmt(state.m2x, 1) + ' M☉';
        val.L.textContent = fmt(state.Lx, 2) + '×10¹¹ m';
        out.r1.textContent = fmt(r1u, 2);
        out.r2.textContent = fmt(r2u, 2);
        out.T.textContent = fmt(Tyr, 2);
        out.v1.textContent = fmt(v1k, 2);
        out.v2.textContent = fmt(v2k, 2);

        var r1px = r1u * PXL;
        var r2px = r2u * PXL;
        var s1 = 5 + 3.2 * Math.pow(state.m1x, 1 / 3);
        var s2 = 5 + 3.2 * Math.pow(state.m2x, 1 / 3);
        var deg = (angle * 180 / Math.PI).toFixed(2);
        var yDim = 286;
        var l1x, l1a, l2x, l2a;
        if (r1px < 62) { l1x = CX + r1px + 6; l1a = 'start'; } else { l1x = CX + r1px / 2; l1a = 'middle'; }
        if (r2px < 62) { l2x = CX - r2px - 6; l2a = 'end'; } else { l2x = CX - r2px / 2; l2a = 'middle'; }
        var r1Label = 'r₁ = ' + fmt(r1u, 2) + '×10¹¹ m';
        var r2Label = 'r₂ = ' + fmt(r2u, 2) + '×10¹¹ m';

        svg.innerHTML = [
          '<rect x="10" y="10" width="620" height="280" rx="16" fill="#f4fbff" stroke="#d7e8f3"/>',
          '<text x="22" y="24" font-size="12" fill="#5a7d90">双星系统（俯视示意）：两星绕共同圆心 O 转动</text>',
          '<circle cx="' + CX + '" cy="' + CY + '" r="' + r1px.toFixed(1) + '" fill="none" stroke="#d68a1f" stroke-width="1.4" stroke-dasharray="4 5" opacity="0.8"/>',
          '<circle cx="' + CX + '" cy="' + CY + '" r="' + r2px.toFixed(1) + '" fill="none" stroke="#1f8bc4" stroke-width="1.4" stroke-dasharray="4 5" opacity="0.8"/>',
          '<g data-lab-rot="t07" transform="rotate(' + deg + ' ' + CX + ' ' + CY + ')">',
          '  <circle cx="' + (CX + r1px).toFixed(1) + '" cy="' + CY + '" r="' + s1.toFixed(1) + '" fill="#d68a1f" stroke="#ffffff" stroke-width="2"/>',
          '  <text x="' + (CX + r1px).toFixed(1) + '" y="' + (CY + 4) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">1</text>',
          '  <circle cx="' + (CX - r2px).toFixed(1) + '" cy="' + CY + '" r="' + s2.toFixed(1) + '" fill="#1f8bc4" stroke="#ffffff" stroke-width="2"/>',
          '  <text x="' + (CX - r2px).toFixed(1) + '" y="' + (CY + 4) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">2</text>',
          '</g>',
          '<line x1="' + (CX - 7) + '" y1="' + CY + '" x2="' + (CX + 7) + '" y2="' + CY + '" stroke="#10344a" stroke-width="1.6"/>',
          '<line x1="' + CX + '" y1="' + (CY - 7) + '" x2="' + CX + '" y2="' + (CY + 7) + '" stroke="#10344a" stroke-width="1.6"/>',
          '<circle cx="' + CX + '" cy="' + CY + '" r="2" fill="#10344a"/>',
          '<text x="22" y="50" font-size="12" fill="#10344a">星1（橙） m₁ = ' + fmt(state.m1x, 1) + ' M☉</text>',
          '<text x="22" y="72" font-size="12" fill="#10344a">星2（蓝） m₂ = ' + fmt(state.m2x, 1) + ' M☉</text>',
          '<text x="22" y="94" font-size="12" fill="#10344a">间距 L = ' + fmt(state.Lx, 2) + '×10¹¹ m</text>',
          '<text x="22" y="122" font-size="11" fill="#5a7d90">双星周期相同、角速度相同</text>',
          '<text x="22" y="140" font-size="11" fill="#5a7d90">质量大者轨道半径小</text>',
          '<rect x="456" y="34" width="166" height="204" rx="12" fill="#f4fbff" stroke="#d7e8f3"/>',
          '<text x="539" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#0e5a86">双星公式</text>',
          '<text x="466" y="78" font-size="10.5" fill="#10344a">r₁ = m₂L/(m₁+m₂)</text>',
          '<text x="466" y="96" font-size="10.5" fill="#10344a">r₂ = m₁L/(m₁+m₂)</text>',
          '<text x="466" y="116" font-size="9.7" fill="#10344a">T = 2π√(L³/[G(m₁+m₂)])</text>',
          '<text x="466" y="138" font-size="10.5" fill="#10344a">r₁ + r₂ = L</text>',
          '<text x="466" y="156" font-size="10.5" fill="#10344a">m₁v₁ = m₂v₂</text>',
          '<text x="466" y="178" font-size="9.6" fill="#5a7d90">G = 6.67×10⁻¹¹</text>',
          '<text x="466" y="192" font-size="9.6" fill="#5a7d90">N·m²/kg²</text>',
          '<line x1="' + CX + '" y1="' + yDim + '" x2="' + (CX + r1px).toFixed(1) + '" y2="' + yDim + '" stroke="#d68a1f" stroke-width="2.4"/>',
          '<line x1="' + (CX - r2px).toFixed(1) + '" y1="' + yDim + '" x2="' + CX + '" y2="' + yDim + '" stroke="#1f8bc4" stroke-width="2.4"/>',
          '<line x1="' + (CX - r2px).toFixed(1) + '" y1="' + (yDim - 5) + '" x2="' + (CX - r2px).toFixed(1) + '" y2="' + (yDim + 5) + '" stroke="#1f8bc4" stroke-width="1.6"/>',
          '<line x1="' + CX + '" y1="' + (yDim - 5) + '" x2="' + CX + '" y2="' + (yDim + 5) + '" stroke="#10344a" stroke-width="1.6"/>',
          '<line x1="' + (CX + r1px).toFixed(1) + '" y1="' + (yDim - 5) + '" x2="' + (CX + r1px).toFixed(1) + '" y2="' + (yDim + 5) + '" stroke="#d68a1f" stroke-width="1.6"/>',
          '<text x="' + l1x.toFixed(1) + '" y="276" text-anchor="' + l1a + '" font-size="11.5" fill="#b27312">' + r1Label + '</text>',
          '<text x="' + l2x.toFixed(1) + '" y="276" text-anchor="' + l2a + '" font-size="11.5" fill="#0e5a86">' + r2Label + '</text>',
          '<text x="' + CX + '" y="274" text-anchor="middle" font-size="11" font-weight="700" fill="#10344a">O</text>'
        ].join('\n');
      }

      Object.keys(sliders).forEach(function (key) {
        sliders[key].addEventListener('input', render);
      });

      q('[data-lab-action="record"]').addEventListener('click', function () {
        tbody.insertAdjacentHTML('beforeend',
          '<tr><td>' + fmt(calc.m1x, 1) + '</td><td>' + fmt(calc.m2x, 1) + '</td><td>' + fmt(calc.Lx, 2) + '</td><td>' + fmt(calc.r1u, 2) + '</td><td>' + fmt(calc.r2u, 2) + '</td><td>' + fmt(calc.Tyr, 2) + '</td><td>' + fmt(calc.v1k, 2) + '</td><td>' + fmt(calc.v2k, 2) + '</td></tr>');
        hint.textContent = '已记录 ' + tbody.children.length + ' 组';
      });
      q('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        hint.textContent = '已记录 0 组';
      });

      render();

      if (!reduceMotion) {
        var last = 0;
        api.raf(function (ms) {
          if (last === 0) last = ms;
          var dt = (ms - last) / 1000;
          last = ms;
          if (dt > 0.1) dt = 0.1;
          var rate = (2 * Math.PI / 6.0) * (Tref / Tsec);
          angle = (angle + rate * dt) % (2 * Math.PI);
          var g = root.querySelector('[data-lab-rot="t07"]');
          if (g) g.setAttribute('transform', 'rotate(' + (angle * 180 / Math.PI).toFixed(2) + ' ' + CX + ' ' + CY + ')');
        });
      }
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T08-lab',
    topicId: 'T08',
    title: '探究功与物体速度变化的关系',
    type: '教材实验',
    tagline: '用恒力拉动小车，测量功与末速度，作 W–v² 图像并验证 W = ½mv²。',
    aim: '用恒力拉动置于光滑水平面上的小车，测量恒力做的功 W 与小车末速度 v，探究功与物体速度变化的关系，验证初速度为零时 W = Fs = ½mv²、W ∝ v²，并理解 W–v² 图线斜率的意义。',
    equipment: [
      '长木板（或气垫导轨）与小车',
      '打点计时器、纸带（或速度传感器、光电门）',
      '钩码（或恒力牵引装置，如跨过定滑轮的细绳与重物）',
      '刻度尺、天平',
      '电源、导线、坐标纸'
    ],
    principle: '物体在恒力 F 作用下沿力的方向发生位移 s（初速度为零、水平面光滑）时，恒力做的功 W = Fs。由牛顿第二定律，物体的加速度 a = F/m；由匀变速直线运动规律 v² = 2as，得 v = √(2as) = √(2Fs/m)，即 v² = 2Fs/m。\n\n因此 W = Fs = ½mv²，即恒力做的功等于物体动能的增加量；在质量 m 一定时，W 与 v² 成正比，以 W 为纵轴、v² 为横轴作出的图线为过原点的直线，斜率 k = m/2。\n\n本仿真中可调恒力 F（1.0～10.0 N）、位移 s（0.5～5.0 m）和小车质量 m（0.5～5.0 kg），小车初速度为零，水平面光滑，忽略空气阻力，F 为作用在小车上的恒定合外力。仿真按 W = Fs、a = F/m、v = √(2Fs/m) 计算。',
    steps: [
      '用天平测出小车质量 m，把长木板（或气垫导轨）调至水平并平衡摩擦力，减小摩擦影响。',
      '将打点计时器固定好并接通电源，用细绳跨过定滑轮悬挂钩码（或用力传感器）给小车提供恒定的拉力 F，调整滑轮高度使细绳与木板平行。',
      '由静止释放小车，让小车在恒力作用下运动一段位移 s，记录纸带（或速度传感器读数），用逐差法或 v = (xₙ₊₁ − xₙ₋₁)/(2T) 求小车末速度 v。',
      '保持 m 不变，改变位移 s（或改变恒力 F），重复实验，记录多组 (F、s、m、v)，计算 W = Fs 与 v²。',
      '以 W 为纵轴、v² 为横轴作 W–v² 图像，若为过原点的直线，说明 W 与 v² 成正比；求斜率 k 并与 m/2 比较，验证 W = ½mv²。',
      '改变小车质量 m 重复实验，比较不同 m 对应的图线斜率，说明 W–v² 图线斜率由质量决定。'
    ],
    dataProcessing: '记录恒力 F/N、位移 s/m、小车质量 m/kg，计算 W = Fs/J、a = F/m/(m·s⁻²)、v = √(2Fs/m)/(m·s⁻¹) 与 v²/(m²·s⁻²)。作 W–v² 图像，图线应为过原点的直线，斜率 k = m/2；改变质量后斜率随 m 增大而增大。也可直接比较各组 W 与 ½mv²，在误差允许范围内应相等。若实验中有摩擦，需先平衡摩擦力或用气垫导轨减小误差；若初速度不为零，则恒力做的功应等于 ½mv² − ½mv₀²。',
    conclusion: '在初速度为零、只有恒力 F 做功（或合外力为 F）的条件下，恒力做的功 W = Fs 与物体末速度的平方 v² 成正比，且 W = ½mv²，即恒力做的功等于物体动能的增加量。W–v² 图线是过原点的直线，斜率 k = m/2，质量越大斜率越大。',
    errors: [
      '小车与木板间存在摩擦，实际合外力小于拉力 F，使测得的 v 偏小、W–v² 图线斜率偏大或不过原点；应平衡摩擦力或使用气垫导轨。',
      '细绳与木板不平行、拉力的测量有误差，或滑轮摩擦使小车所受合力不等于所测拉力。',
      '速度测量误差：纸带点迹间距测量不准、瞬时速度用平均速度近似，或释放小车时初速度不为零，都会影响 v² 与 W 的关系。'
    ],
    notes: [
      '实验前应平衡摩擦力：不挂重物时轻推小车，使小车能匀速运动；每次改变小车质量后应重新检查。',
      '细绳应与长木板平行，小车应从靠近打点计时器处由静止释放，先接通电源再释放小车。',
      '本仿真为理想模型：初速度为零、水平面光滑、F 为恒定的合外力；教学仿真数据用于理解规律，不代表真实测量结果。'
    ],
    thinking: [
      {
        q: '若保持小车质量 m 和位移 s 不变，把恒力 F 增大为原来的 2 倍，小车末速度 v 和恒力做的功 W 各变为原来的几倍？',
        a: '由 W = Fs，W 变为原来的 2 倍；由 v = √(2Fs/m)，v 变为原来的 √2 倍（因为 v ∝ √F）。'
      },
      {
        q: 'W–v² 图像的斜率表示什么？若换用质量更大的小车，图线如何变化？',
        a: '由 W = ½mv² 可知 W–v² 图线的斜率 k = m/2，表示小车质量的一半；换用质量更大的小车，斜率变大，图线更陡。'
      },
      {
        q: '实验中为什么要求小车的初速度为零？',
        a: '因为 W = ½mv² 是在初速度为零时恒力做功等于动能增加量的形式；若初速度不为零，恒力做的功应等于 ½mv² − ½mv₀²，需要同时测量初、末速度。'
      }
    ],
    mount: function (root, api) {
      var fmt = api.fmt;
      var reduceMotion = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="恒力拉动小车的示意图与 W–v² 图像：小车在光滑水平面上由静止开始运动，图像显示功与速度平方的关系"></svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t08-F">恒定拉力 F</label><span class="lab-control-value" data-lab-value="F">4.0 N</span></div>',
        '        <input type="range" class="lab-slider" id="t08-F" data-lab-control="F" min="1.0" max="10.0" step="0.5" value="4.0">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t08-s">位移 s</label><span class="lab-control-value" data-lab-value="s">2.00 m</span></div>',
        '        <input type="range" class="lab-slider" id="t08-s" data-lab-control="s" min="0.5" max="5.0" step="0.1" value="2.0">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t08-m">小车质量 m</label><span class="lab-control-value" data-lab-value="m">1.0 kg</span></div>',
        '        <input type="range" class="lab-slider" id="t08-m" data-lab-control="m" min="0.5" max="5.0" step="0.1" value="1.0">',
        '      </div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>恒力做的功 W</small><b data-lab-output="W">8.00</b><span>J</span></div>',
        '      <div class="lab-readout"><small>加速度 a</small><b data-lab-output="a">4.00</b><span>m/s²</span></div>',
        '      <div class="lab-readout"><small>末速度 v</small><b data-lab-output="v">4.00</b><span>m/s</span></div>',
        '      <div class="lab-readout"><small>速度平方 v²</small><b data-lab-output="v2">16.00</b><span>m²/s²</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap">',
        '  <table class="lab-data-table">',
        '    <thead><tr><th>F/N</th><th>s/m</th><th>m/kg</th><th>W/J</th><th>a/(m·s⁻²)</th><th>v/(m·s⁻¹)</th><th>v²/(m²·s⁻²)</th></tr></thead>',
        '    <tbody data-lab-records></tbody>',
        '  </table>',
        '</div>',
        '<p class="lab-note">仿真条件：小车初速度为零，水平面光滑，F 为恒定的合外力，忽略空气阻力；按 W = Fs、a = F/m、v = √(2Fs/m) 计算。W–v² 图线为过原点的直线，斜率 k = m/2。</p>'
      ].join('\n');

      function q(sel) { return root.querySelector(sel); }
      var sliders = {
        F: q('[data-lab-control="F"]'),
        s: q('[data-lab-control="s"]'),
        m: q('[data-lab-control="m"]')
      };
      var out = {
        W: q('[data-lab-output="W"]'),
        a: q('[data-lab-output="a"]'),
        v: q('[data-lab-output="v"]'),
        v2: q('[data-lab-output="v2"]')
      };
      var val = {
        F: q('[data-lab-value="F"]'),
        s: q('[data-lab-value="s"]'),
        m: q('[data-lab-value="m"]')
      };
      var svg = q('[data-lab-visual]');
      var tbody = q('[data-lab-records]');
      var hint = q('[data-lab-record-hint]');

      var XS = 70;
      var CYCLE = 3.8;
      var MOVE = 2.8;
      var phase = 0;
      var sPx = 95.2;
      var state = { F: 4.0, s: 2.0, m: 1.0 };
      var calc = { F: 4.0, s: 2.0, m: 1.0, W: 8.0, a: 4.0, v: 4.0, v2: 16.0 };

      function cartDx() {
        if (reduceMotion) return sPx;
        var ph = phase % CYCLE;
        if (ph < MOVE) {
          var tau = ph / MOVE;
          return sPx * tau * tau;
        }
        return sPx;
      }

      function render() {
        state.F = parseFloat(sliders.F.value);
        state.s = parseFloat(sliders.s.value);
        state.m = parseFloat(sliders.m.value);
        var F = state.F;
        var s = state.s;
        var m = state.m;
        var W = F * s;
        var acc = F / m;
        var v = Math.sqrt(2 * F * s / m);
        var v2 = v * v;
        calc = { F: F, s: s, m: m, W: W, a: acc, v: v, v2: v2 };

        val.F.textContent = fmt(F, 1) + ' N';
        val.s.textContent = fmt(s, 2) + ' m';
        val.m.textContent = fmt(m, 1) + ' kg';
        out.W.textContent = fmt(W, 2);
        out.a.textContent = fmt(acc, 2);
        out.v.textContent = fmt(v, 2);
        out.v2.textContent = fmt(v2, 2);

        sPx = 28 + (s / 5) * 168;
        var fPx = 16 + 28 * (F / 10);
        var dx = cartDx();
        var dimMid = XS + sPx / 2;

        var X0 = 404;
        var X1 = 604;
        var Y0 = 246;
        var Y1 = 78;
        var plotW = X1 - X0;
        var plotH = Y0 - Y1;
        var grid = [];
        var ti;
        for (ti = 0; ti <= 4; ti++) {
          var tx = X0 + (ti * 50 / 200) * plotW;
          grid.push('<line x1="' + tx.toFixed(1) + '" y1="' + Y1 + '" x2="' + tx.toFixed(1) + '" y2="' + Y0 + '" stroke="#e3f1f9" stroke-width="1"/>');
          grid.push('<text x="' + tx.toFixed(1) + '" y="' + (Y0 + 16) + '" text-anchor="middle" font-size="9.5" fill="#5a7d90">' + (ti * 50) + '</text>');
        }
        for (ti = 0; ti <= 5; ti++) {
          var ty = Y0 - (ti * 10 / 50) * plotH;
          grid.push('<line x1="' + X0 + '" y1="' + ty.toFixed(1) + '" x2="' + X1 + '" y2="' + ty.toFixed(1) + '" stroke="#e3f1f9" stroke-width="1"/>');
          grid.push('<text x="' + (X0 - 6) + '" y="' + (ty + 3).toFixed(1) + '" text-anchor="end" font-size="9.5" fill="#5a7d90">' + (ti * 10) + '</text>');
        }
        var v2End = 100 / m;
        var lineEndX = X0 + (v2End / 200) * plotW;
        var px = X0 + (v2 / 200) * plotW;
        var py = Y0 - (W / 50) * plotH;
        var labX, labAnchor, labY;
        if (px > 560) { labX = px - 10; labAnchor = 'end'; } else { labX = px + 10; labAnchor = 'start'; }
        if (py < 98) { labY = py + 18; } else { labY = py - 9; }

        svg.innerHTML = [
          '<rect x="10" y="10" width="620" height="280" rx="16" fill="#f4fbff" stroke="#d7e8f3"/>',
          '<text x="24" y="24" font-size="12" fill="#5a7d90">恒力做功与小车速度（光滑水平面，初速度为零）</text>',
          '<text x="24" y="46" font-size="11.5" fill="#10344a">W = Fs = ' + fmt(W, 2) + ' J，½mv² = ' + fmt(0.5 * m * v2, 2) + ' J，v = ' + fmt(v, 2) + ' m/s</text>',
          '<line x1="36" y1="188" x2="348" y2="188" stroke="#10344a" stroke-width="3" stroke-linecap="round"/>',
          '<line x1="' + XS + '" y1="138" x2="' + XS + '" y2="196" stroke="#9fc9df" stroke-width="1.4" stroke-dasharray="4 4"/>',
          '<text x="' + XS + '" y="132" text-anchor="middle" font-size="10.5" fill="#5a7d90">起点</text>',
          '<g data-lab-cart="t08" transform="translate(' + dx.toFixed(2) + ' 0)">',
          '  <rect x="-24" y="152" width="48" height="28" rx="6" fill="#1f8bc4" stroke="#0e5a86" stroke-width="1.5"/>',
          '  <text x="0" y="171" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">m</text>',
          '  <circle cx="-13" cy="181.5" r="6.5" fill="#10344a"/>',
          '  <circle cx="-13" cy="181.5" r="2.2" fill="#8fd8f5"/>',
          '  <circle cx="13" cy="181.5" r="6.5" fill="#10344a"/>',
          '  <circle cx="13" cy="181.5" r="2.2" fill="#8fd8f5"/>',
          '  ' + labArrow(26, 166, 26 + fPx, 166, '#c5443d', 3),
          '  <text x="' + (26 + fPx / 2).toFixed(1) + '" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c5443d">F = ' + fmt(F, 1) + ' N</text>',
          '</g>',
          labDoubleArrow(XS, 210, XS + sPx, 210, '#0e5a86', 1.8),
          '<line x1="' + XS + '" y1="203" x2="' + XS + '" y2="217" stroke="#0e5a86" stroke-width="1.6"/>',
          '<line x1="' + (XS + sPx).toFixed(1) + '" y1="203" x2="' + (XS + sPx).toFixed(1) + '" y2="217" stroke="#0e5a86" stroke-width="1.6"/>',
          '<text x="' + dimMid.toFixed(1) + '" y="228" text-anchor="middle" font-size="11.5" fill="#0e5a86">s = ' + fmt(s, 2) + ' m</text>',
          '<text x="24" y="274" font-size="10.5" fill="#5a7d90">满足条件：初速度为零、水平面光滑、F 为恒定合外力</text>',
          '<rect x="366" y="22" width="258" height="262" rx="14" fill="#f4fbff" stroke="#d7e8f3"/>',
          '<text x="495" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e5a86">W–v² 图像（W = ½mv²）</text>',
          '<text x="495" y="58" text-anchor="middle" font-size="10.5" fill="#5a7d90">图线斜率 = m/2 = ' + fmt(m / 2, 2) + ' kg</text>',
          grid.join(''),
          '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="#10344a" stroke-width="1.6"/>',
          '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + Y1 + '" stroke="#10344a" stroke-width="1.6"/>',
          '<text x="' + (X0 + plotW / 2) + '" y="' + (Y0 + 32) + '" text-anchor="middle" font-size="10.5" fill="#10344a">v²/(m²·s⁻²)</text>',
          '<text x="' + (X0 - 6) + '" y="' + (Y1 - 10) + '" text-anchor="end" font-size="10.5" fill="#10344a">W/J</text>',
          '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + lineEndX.toFixed(1) + '" y2="' + Y1 + '" stroke="#1f8bc4" stroke-width="2.6"/>',
          '<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + Y0 + '" stroke="#e0a94a" stroke-width="1.2" stroke-dasharray="3 4"/>',
          '<line x1="' + X0 + '" y1="' + py.toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#e0a94a" stroke-width="1.2" stroke-dasharray="3 4"/>',
          '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="6.5" fill="#d68a1f" stroke="#ffffff" stroke-width="2"/>',
          '<text x="' + labX.toFixed(1) + '" y="' + labY.toFixed(1) + '" text-anchor="' + labAnchor + '" font-size="10.5" font-weight="700" fill="#c5443d">当前点</text>',
          '<text x="495" y="277" text-anchor="middle" font-size="9.5" fill="#5a7d90">质量 m 一定时，W 与 v² 成正比</text>'
        ].join('\n');
      }

      Object.keys(sliders).forEach(function (key) {
        sliders[key].addEventListener('input', render);
      });

      q('[data-lab-action="record"]').addEventListener('click', function () {
        tbody.insertAdjacentHTML('beforeend',
          '<tr><td>' + fmt(calc.F, 1) + '</td><td>' + fmt(calc.s, 2) + '</td><td>' + fmt(calc.m, 1) + '</td><td>' + fmt(calc.W, 2) + '</td><td>' + fmt(calc.a, 2) + '</td><td>' + fmt(calc.v, 2) + '</td><td>' + fmt(calc.v2, 2) + '</td></tr>');
        hint.textContent = '已记录 ' + tbody.children.length + ' 组';
      });
      q('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        hint.textContent = '已记录 0 组';
      });

      render();

      if (!reduceMotion) {
        var last = 0;
        api.raf(function (ms) {
          if (last === 0) last = ms;
          var dt = (ms - last) / 1000;
          last = ms;
          if (dt > 0.1) dt = 0.1;
          phase = (phase + dt) % CYCLE;
          var g = root.querySelector('[data-lab-cart="t08"]');
          if (g) g.setAttribute('transform', 'translate(' + cartDx().toFixed(2) + ' 0)');
        });
      }
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T09-lab',
    topicId: 'T09',
    title: '验证机械能守恒定律',
    type: '教材实验',
    tagline: '用重物自由下落的纸带测出高度与瞬时速度，比较重力势能减少量与动能增加量。',
    aim: '利用重物自由下落时打点计时器打出的纸带，测出重物下落的高度 h 及对应时刻的瞬时速度 v，计算重力势能的减少量 ΔEp = mgh 与动能的增加量 ΔEk = ½mv²（或 ½mv² − ½mv₀²），在实验误差允许的范围内验证机械能守恒定律。',
    equipment: [
      '铁架台（带铁夹）、打点计时器',
      '交流电源（电压按计时器铭牌选择）、导线、纸带',
      '重物（带夹子的重锤或钩码）、天平',
      '毫米刻度尺',
      '坐标纸、铅笔（用于作 ½mv²–h 图像）'
    ],
    principle: '只有重力做功时，物体的动能与重力势能相互转化，机械能总量保持不变。设重物质量为 m，从某点下落 h 高度时的速度为 v，则该过程中重力势能的减少量 ΔEp = mgh，动能的增加量 ΔEk = ½mv²；若初速度为 v₀，则 ΔEk = ½mv² − ½mv₀²。\n\n理论上有 mgh = ½mv² − ½mv₀²，即 v² = v₀² + 2gh，v = √(v₀² + 2gh)。实验中通过纸带测出重物下落的高度 h，并用匀变速直线运动的中间时刻速度公式 vₙ = (hₙ₊₁ − hₙ₋₁)/(2T) 求出打某点时重物的瞬时速度 v，再比较 ΔEp 与 ΔEk 是否相等。\n\n本仿真取 g = 9.8 m/s²（方向竖直向下）。实际实验中打点计时器对纸带的摩擦、空气阻力等会使重物下落的加速度略小于 g；仿真中采用等效阻力模型：设重物下落的实际加速度 a = 0.98g = 9.604 m/s²，则理论速度 v理 = √(v₀² + 2gh)，纸带测得的末速度 v测 = √(v₀² + 2ah)，实测动能增加量 ΔEk = ½m(v测² − v₀²) = 0.98mgh，相对误差 η = |ΔEk − ΔEp|/ΔEp × 100% = 2.00%。若 v₀ = 0，则 ΔEk 略小于 ΔEp。h 取 0.20～1.00 m、m 取 0.10～1.00 kg、v₀ 取 0～2.00 m/s；重力势能的减少量按 ΔEp = mgh 计算，动能增加量按纸带测得的 v测 计算。',
    steps: [
      '将打点计时器竖直固定在铁架台上，使限位孔在同一竖直线上；用天平测出重物（带夹子）的质量 m 并记录。',
      '将纸带一端用夹子固定在重物上，另一端穿过打点计时器的限位孔，用手提着纸带使重物靠近打点计时器，保持纸带竖直、重物静止。',
      '先接通打点计时器电源，待计时器稳定工作后，再松开纸带，让重物带着纸带自由下落；打点结束后立即关闭电源。',
      '取下纸带，选取点迹清晰的一段，以第一个清晰的点为起始点 O，每隔若干个点取一个计数点，用刻度尺测出各计数点到 O 点的距离 hₙ，并记录相邻计数点间的时间间隔 T（T = 0.02 s 或其整数倍）。',
      '用 vₙ = (hₙ₊₁ − hₙ₋₁)/(2T) 计算打第 n 个计数点时重物的瞬时速度 vₙ；若从静止开始下落且初速度为零，也可比较任意两点间的 Δh 与 v₂² − v₁² 是否满足 2gΔh。',
      '计算各计数点对应的重力势能减少量 ΔEp = mgh 与动能增加量 ΔEk = ½mv²，并求相对误差 η = |ΔEk − ΔEp|/ΔEp × 100%。',
      '以 h 为横轴、½mv² 为纵轴描点作图，若图线为过原点的直线且斜率近似等于 mg，则说明在误差允许范围内机械能守恒。'
    ],
    dataProcessing: '记录重物质量 m、相邻计数点时间间隔 T、各计数点到起始点 O 的距离 hₙ，列表整理。由 vₙ = (hₙ₊₁ − hₙ₋₁)/(2T) 求出各计数点的瞬时速度（注意 hₙ₊₁、hₙ₋₁ 是相邻两计数点到 O 的距离），计算 ΔEp = mghₙ 与 ΔEk = ½mvₙ²（若从静止释放且以 O 为起点），或计算两点间 ΔEp = mgΔh 与 ΔEk = ½mv₂² − ½mv₁²。若以 ½mv² 为纵轴、h 为横轴作图，图线应为过原点的直线，斜率 k = mg，由此可验证机械能守恒。最后求相对误差 η = |ΔEk − ΔEp|/ΔEp × 100%，分析阻力、测量等因素对结果的影响。',
    conclusion: '在实验误差允许的范围内，重物自由下落过程中重力势能的减少量 ΔEp = mgh 与动能的增加量 ΔEk = ½mv²（或 ½mv₂² − ½mv₁²）近似相等，即 ΔEp ≈ ΔEk，验证了机械能守恒定律。守恒的条件是只有重力（或弹簧弹力）做功，其他力不做功或做功可忽略；由于纸带与限位孔间的摩擦、空气阻力等，实际加速度略小于 g，通常测得 ΔEk 略小于 ΔEp，而本仿真中 η = 2.00%。',
    errors: [
      '纸带与打点计时器限位孔之间的摩擦、重物受到的空气阻力等做负功，使重物下落的实际加速度小于 g，测得的动能增加量偏小，ΔEk 略小于 ΔEp。',
      '测量误差：用毫米刻度尺测各计数点到起始点距离时有读数误差；纸带点迹密集或模糊会使命中计数点、测 hₙ 不准，进而影响速度与能量计算。',
      '操作不当：先释放纸带再接通电源，会使起始点迹不清晰或初速度不为零；重物质量 m 未包含夹子质量、纸带未竖直等也会带来误差。',
      '数据处理时把 Δh 或 v 的对应关系弄错，例如用 vₙ = (hₙ₊₁ − hₙ₋₁)/(2T) 时误把 hₙ 当作相邻两点间的距离，或未将各计数点的 hₙ 与 vₙ 一一对应。'
    ],
    notes: [
      '打点计时器应竖直固定，使纸带、重物在同一竖直线上，减小纸带与限位孔之间的摩擦；重物应靠近打点计时器并由静止释放。',
      '必须先接通电源、待打点计时器工作稳定后再释放纸带；打点结束后及时断开电源。',
      '本仿真取 g = 9.8 m/s²；若实验地点或题目取 g = 10 m/s²，应相应代入并在数据中注明。测 h 与求 v 必须对应同一段运动过程。',
      '注意安全：重物下落时不要用手去接落下的重物，可在地面放软垫；实验数据应多次测量取平均值。'
    ],
    thinking: [
      {
        q: '验证机械能守恒定律时，为什么可以不测重物的质量 m？',
        a: '因为 ΔEp = mgh、ΔEk = ½mv² 都含有质量 m，比较两者时 m 可以约去，只需验证 gh 与 ½v² 是否近似相等（或 ½v²–h 图线斜率是否近似为 g）；但本实验仍测质量，便于计算能量、作 ½mv²–h 图并求斜率 mg。'
      },
      {
        q: '若重物自由下落，为什么通常测得的 ΔEk 略小于 ΔEp？',
        a: '因为纸带与打点计时器限位孔间存在摩擦、重物受到空气阻力，这些力做负功，使重物下落的加速度略小于 g，纸带测得的末速度 v测 = √(v₀² + 2ah) 偏小，所以 ΔEk = ½m(v测² − v₀²) 略小于 ΔEp = mgh（本仿真中为 2.00%）。'
      },
      {
        q: '为什么要先接通电源再释放纸带？若顺序反了会怎样？',
        a: '先接通电源可保证纸带一开始运动就打出清晰的点，起始点迹明确；若先释放纸带后接通电源，重物已经开始下落，起始段没有点迹或点迹模糊，初速度不为零，选取起始点和测 h 都会产生较大误差。'
      }
    ],
    mount: function (root, api) {
      var fmt = api.fmt;
      var reduceMotion = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="重物下落与纸带示意图及能量条比较：左侧重物下落并带出等时间间隔打点的纸带，右侧比较重力势能减少量与动能增加量"></svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t09-h">下落高度 h</label><span class="lab-control-value" data-lab-value="h">0.50 m</span></div>',
        '        <input type="range" class="lab-slider" id="t09-h" data-lab-control="h" min="0.20" max="1.00" step="0.05" value="0.50">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t09-m">重物质量 m</label><span class="lab-control-value" data-lab-value="m">0.50 kg</span></div>',
        '        <input type="range" class="lab-slider" id="t09-m" data-lab-control="m" min="0.10" max="1.00" step="0.05" value="0.50">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t09-v0">释放初速度 v₀</label><span class="lab-control-value" data-lab-value="v0">0.00 m/s</span></div>',
        '        <input type="range" class="lab-slider" id="t09-v0" data-lab-control="v0" min="0.00" max="2.00" step="0.10" value="0.00">',
        '      </div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>重力势能减少量 ΔEp</small><b data-lab-output="Ep">2.45</b><span>J</span></div>',
        '      <div class="lab-readout"><small>理论末速度 v理</small><b data-lab-output="vTheo">3.130</b><span>m/s</span></div>',
        '      <div class="lab-readout"><small>纸带测得末速度 v测</small><b data-lab-output="vMeas">3.099</b><span>m/s</span></div>',
        '      <div class="lab-readout"><small>动能增加量 ΔEk（测得）</small><b data-lab-output="Ek">2.40</b><span>J</span></div>',
        '      <div class="lab-readout"><small>相对误差 η</small><b data-lab-output="eta">2.00</b><span>%</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap">',
        '  <table class="lab-data-table">',
        '    <thead><tr><th>h/m</th><th>m/kg</th><th>v₀/(m·s⁻¹)</th><th>ΔEp/J</th><th>v理/(m·s⁻¹)</th><th>v测/(m·s⁻¹)</th><th>ΔEk/J</th><th>η/%</th></tr></thead>',
        '    <tbody data-lab-records></tbody>',
        '  </table>',
        '</div>',
        '<p class="lab-note">本仿真取 g = 9.8 m/s²。实际实验存在空气阻力和纸带摩擦；仿真用等效阻力模型 a = 0.98g = 9.604 m/s² 生成纸带测得的速度：v理 = √(v₀² + 2gh)，v测 = √(v₀² + 2×0.98gh)，ΔEp = mgh，ΔEk = ½m(v测² − v₀²)，η = |ΔEk − ΔEp|/ΔEp × 100%。</p>'
      ].join('\n');

      function q(sel) { return root.querySelector(sel); }
      var sliders = {
        h: q('[data-lab-control="h"]'),
        m: q('[data-lab-control="m"]'),
        v0: q('[data-lab-control="v0"]')
      };
      var out = {
        Ep: q('[data-lab-output="Ep"]'),
        vTheo: q('[data-lab-output="vTheo"]'),
        vMeas: q('[data-lab-output="vMeas"]'),
        Ek: q('[data-lab-output="Ek"]'),
        eta: q('[data-lab-output="eta"]')
      };
      var val = {
        h: q('[data-lab-value="h"]'),
        m: q('[data-lab-value="m"]'),
        v0: q('[data-lab-value="v0"]')
      };
      var svg = q('[data-lab-visual]');
      var tbody = q('[data-lab-records]');
      var hint = q('[data-lab-record-hint]');

      var G = 9.8;
      var A_EFF = 0.98 * G;
      var CYCLE = 3.0;
      var MOTION = 2.2;
      var phase = 0;
      var tFall = 0.3;
      var fallPx = 85;
      var state = { h: 0.50, m: 0.50, v0: 0.00 };
      var calc = { h: 0.50, m: 0.50, v0: 0.00, Ep: 2.45, vTheo: 3.130, vMeas: 3.099, Ek: 2.40, eta: 2.00 };

      function render() {
        state.h = parseFloat(sliders.h.value);
        state.m = parseFloat(sliders.m.value);
        state.v0 = parseFloat(sliders.v0.value);
        var h = state.h;
        var m = state.m;
        var v0 = state.v0;
        var Ep = m * G * h;
        var vTheo = Math.sqrt(v0 * v0 + 2 * G * h);
        var vMeas = Math.sqrt(v0 * v0 + 2 * A_EFF * h);
        var Ek = 0.5 * m * (vMeas * vMeas - v0 * v0);
        var eta = Math.abs(Ek - Ep) / Ep * 100;
        tFall = (vMeas - v0) / A_EFF;
        fallPx = h * 170;
        calc = { h: h, m: m, v0: v0, Ep: Ep, vTheo: vTheo, vMeas: vMeas, Ek: Ek, eta: eta };

        val.h.textContent = fmt(h, 2) + ' m';
        val.m.textContent = fmt(m, 2) + ' kg';
        val.v0.textContent = fmt(v0, 2) + ' m/s';
        out.Ep.textContent = fmt(Ep, 2);
        out.vTheo.textContent = fmt(vTheo, 3);
        out.vMeas.textContent = fmt(vMeas, 3);
        out.Ek.textContent = fmt(Ek, 2);
        out.eta.textContent = fmt(eta, 2);

        var initF = reduceMotion ? 1 : 0;
        var topBase = 27;
        var tapeTop = 48;
        var tapeBottom = tapeTop + fallPx + 12;
        var dots = [];
        var i;
        for (i = 0; i <= 7; i++) {
          var ti = (i / 7) * tFall;
          var sPos = (v0 * ti + 0.5 * A_EFF * ti * ti) / h;
          if (sPos < 0) sPos = 0;
          if (sPos > 1) sPos = 1;
          dots.push('<circle cx="288" cy="' + (tapeTop + fallPx * sPos).toFixed(1) + '" r="2.8" fill="#10344a"/>');
        }
        var ruler = [];
        for (i = 0; i <= 5; i++) {
          var hv = i * 0.2;
          var ry = 212 - 170 * hv;
          ruler.push('<line x1="42" y1="' + ry.toFixed(1) + '" x2="49" y2="' + ry.toFixed(1) + '" stroke="#0e5a86" stroke-width="1.4"/>');
          ruler.push('<text x="37" y="' + (ry + 3.5).toFixed(1) + '" text-anchor="end" font-size="9.5" fill="#5a7d90">' + hv.toFixed(1) + '</text>');
        }
        var barBase = 242;
        var barFull = 140;
        var barEp = barFull;
        var barEk = barFull * (Ek / Ep);
        var bar1X = 386;
        var bar2X = 522;
        var barW = 56;
        var c1 = bar1X + barW / 2;
        var c2 = bar2X + barW / 2;

        svg.innerHTML = [
          '<rect x="10" y="10" width="620" height="280" rx="16" fill="#f4fbff" stroke="#d7e8f3"/>',
          '<text x="24" y="22" font-size="12" font-weight="700" fill="#0e5a86">重物下落与纸带（g = 9.8 m/s²，慢放示意）</text>',
          '<line x1="42" y1="42" x2="42" y2="212" stroke="#9fc9df" stroke-width="1.6"/>',
          ruler.join(''),
          '<text x="42" y="36" font-size="9.5" fill="#5a7d90">h/m</text>',
          '<g data-lab-fall="t09" transform="translate(0 ' + (fallPx * initF).toFixed(1) + ')">',
          '  <rect x="88" y="' + topBase + '" width="40" height="34" rx="7" fill="#1f8bc4" stroke="#0e5a86" stroke-width="1.5"/>',
          '  <text x="108" y="' + (topBase + 22) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">m</text>',
          '</g>',
          labDoubleArrow(158, topBase, 158, topBase + fallPx, '#0e5a86', 1.8),
          '<line x1="150" y1="' + topBase + '" x2="166" y2="' + topBase + '" stroke="#0e5a86" stroke-width="1.4"/>',
          '<line x1="150" y1="' + (topBase + fallPx).toFixed(1) + '" x2="166" y2="' + (topBase + fallPx).toFixed(1) + '" stroke="#0e5a86" stroke-width="1.4"/>',
          '<text x="170" y="' + (topBase + fallPx / 2 + 4).toFixed(1) + '" font-size="11.5" fill="#0e5a86">h = ' + fmt(h, 2) + ' m</text>',
          '<rect x="270" y="' + tapeTop + '" width="36" height="' + (tapeBottom - tapeTop).toFixed(1) + '" rx="3" fill="#fff7e6" stroke="#e0c48a" stroke-width="1.3"/>',
          '<text x="288" y="42" text-anchor="middle" font-size="10.5" fill="#5a7d90">纸带</text>',
          dots.join(''),
          '<text x="288" y="' + (tapeBottom + 12).toFixed(1) + '" text-anchor="middle" font-size="9.5" fill="#5a7d90">等时间间隔打点</text>',
          '<text x="24" y="282" font-size="10" fill="#5a7d90">纸带记录等时间间隔的点迹；阻力使实测速度略小</text>',
          '<rect x="336" y="22" width="292" height="262" rx="14" fill="#f4fbff" stroke="#d7e8f3"/>',
          '<text x="482" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e5a86">能量比较</text>',
          '<text x="482" y="58" text-anchor="middle" font-size="10.5" fill="#5a7d90">阻力模型 a = 0.98g，η = ' + fmt(eta, 2) + '%</text>',
          '<rect x="' + bar1X + '" y="' + (barBase - barEp) + '" width="' + barW + '" height="' + barEp + '" rx="4" fill="#1f8bc4"/>',
          '<rect x="' + bar2X + '" y="' + (barBase - barEk).toFixed(1) + '" width="' + barW + '" height="' + barEk.toFixed(1) + '" rx="4" fill="#168f7a"/>',
          '<text x="' + c1 + '" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#0e5a86">ΔEp = ' + fmt(Ep, 2) + ' J</text>',
          '<text x="' + c2 + '" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#0e5a86">ΔEk = ' + fmt(Ek, 2) + ' J</text>',
          '<line x1="352" y1="' + barBase + '" x2="612" y2="' + barBase + '" stroke="#10344a" stroke-width="1.6"/>',
          '<text x="' + c1 + '" y="259" text-anchor="middle" font-size="10.5" fill="#10344a">ΔEp（理论）</text>',
          '<text x="' + c2 + '" y="259" text-anchor="middle" font-size="10.5" fill="#10344a">ΔEk（测得）</text>',
          '<text x="482" y="277" text-anchor="middle" font-size="9.3" fill="#5a7d90">理想：ΔEp = ΔEk；阻力使 ΔEk 略小于 ΔEp</text>'
        ].join('\n');
      }

      Object.keys(sliders).forEach(function (key) {
        sliders[key].addEventListener('input', render);
      });

      q('[data-lab-action="record"]').addEventListener('click', function () {
        tbody.insertAdjacentHTML('beforeend',
          '<tr><td>' + fmt(calc.h, 2) + '</td><td>' + fmt(calc.m, 2) + '</td><td>' + fmt(calc.v0, 2) + '</td><td>' + fmt(calc.Ep, 2) + '</td><td>' + fmt(calc.vTheo, 3) + '</td><td>' + fmt(calc.vMeas, 3) + '</td><td>' + fmt(calc.Ek, 2) + '</td><td>' + fmt(calc.eta, 2) + '</td></tr>');
        hint.textContent = '已记录 ' + tbody.children.length + ' 组';
      });
      q('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        hint.textContent = '已记录 0 组';
      });

      render();

      if (!reduceMotion) {
        var last = 0;
        api.raf(function (ms) {
          if (last === 0) last = ms;
          var dt = (ms - last) / 1000;
          last = ms;
          if (dt > 0.1) dt = 0.1;
          phase = (phase + dt) % CYCLE;
          var tau = phase < MOTION ? phase / MOTION : 1;
          var t = tau * tFall;
          var f = (state.v0 * t + 0.5 * A_EFF * t * t) / state.h;
          if (f < 0) f = 0;
          if (f > 1) f = 1;
          var g = root.querySelector('[data-lab-fall="t09"]');
          if (g) g.setAttribute('transform', 'translate(0 ' + (fallPx * f).toFixed(1) + ')');
        });
      }
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T10-lab',
    topicId: 'T10',
    title: '探究弹簧弹力与形变量的关系',
    type: '教材实验',
    tagline: '改变钩码质量，测量弹簧的伸长量，作 F–x 图像探究弹簧弹力与形变量的关系。',
    aim: '探究弹簧弹力 F 与形变量（伸长量）x 的关系：在弹性限度内，通过改变悬挂钩码的质量测出弹簧的弹力 F 和伸长量 x，作 F–x 图像并求出弹簧的劲度系数 k，验证胡克定律 F = kx。',
    equipment: [
      '弹簧（劲度系数约 20～60 N/m，带挂钩）',
      '铁架台（带铁夹或弹簧夹）、毫米刻度尺',
      '钩码若干（每个质量已知，如 50 g）',
      '天平（测量钩码质量）',
      '坐标纸、铅笔（描点作图）'
    ],
    principle: '胡克定律：在弹性限度内，弹簧发生弹性形变时，弹力 F 的大小与弹簧的伸长量（或压缩量）x 成正比，即 F = kx。式中 k 叫做弹簧的劲度系数，单位是牛每米（N/m），由弹簧本身的材料、粗细、匝数、长度等决定。\n\n实验中把弹簧竖直悬挂在铁架台上，测出弹簧的原长 L₀。在弹簧下端悬挂质量已知的钩码，待弹簧静止时，弹簧弹力 F 与钩码重力大小相等，即 F = mg（本实验取 g = 9.8 m/s²）；用刻度尺测出此时弹簧的长度 L，则伸长量 x = L − L₀。改变钩码质量，测出多组 (F, x)，以 F 为纵轴、x 为横轴描点作图：若图线是过原点的直线，则说明 F 与 x 成正比，F = kx，图线的斜率 k = ΔF/Δx 即为弹簧的劲度系数。\n\n本仿真取弹簧原长 L₀ = 0.10 m（10.0 cm），g = 9.8 m/s²；劲度系数 k 在 20～60 N/m 间可调，钩码质量 m 在 0.05～0.40 kg 间可调，则弹力 F = mg 在 0.49～3.92 N 之间，伸长量 x = F/k = mg/k，理论值约在 0.8～19.6 cm 之间。数据均在弹性限度内，弹簧质量、钩码体积等影响忽略不计。',
    steps: [
      '安装实验装置：把弹簧悬挂在铁架台的铁夹（或弹簧夹）上，使弹簧自然竖直下垂；在弹簧旁竖直固定毫米刻度尺，刻度尺的零刻度或某一整刻度与弹簧上端对齐。',
      '弹簧不挂钩码时，待其静止后读出弹簧下端指针（或下端）对应的长度，记为原长 L₀ = 0.10 m。',
      '在弹簧下端挂 1 个钩码（质量为 m），用手托住钩码缓慢释放，待弹簧静止后读出弹簧长度 L，计算伸长量 x = L − L₀，并计算钩码重力 F = mg 作为弹簧弹力；读取时视线与刻度尺垂直。',
      '逐个增加钩码（每次增加相同质量），重复测量 5～6 组不同的质量 m、弹力 F 和对应的弹簧长度 L、伸长量 x，把数据填入表格；注意所挂钩码不要超过弹簧的弹性限度。',
      '以弹力 F 为纵轴、伸长量 x 为横轴，在坐标纸上描点并作出 F–x 图像（让尽可能多的点落在直线上，其余点均匀分布在直线两侧）。',
      '若图线为过原点的直线，说明 F 与 x 成正比；在直线上取相距较远的两点，用 k = ΔF/Δx 求出图线斜率，即弹簧的劲度系数，并与 F/x 的计算值比较。',
      '改变弹簧（或换用不同劲度系数的弹簧）重复实验，比较 F–x 图线的斜率，说明劲度系数是弹簧本身的属性。'
    ],
    dataProcessing: '记录弹簧原长 L₀、钩码质量 m、弹簧长度 L；计算弹力 F = mg（g = 9.8 m/s²）与伸长量 x = L − L₀；将 x 换算为米（或 cm）并统一单位。以 F/N 为纵轴、x/m 为横轴描点作 F–x 图像，若图线为过原点的直线，则 F 与 x 成正比，F = kx；在图线上取相距较远的两点求斜率 k = ΔF/Δx，单位为 N/m，即为弹簧的劲度系数，也可由 k = F/x 求平均值。若图线不过原点，分析原因：弹簧自重影响原长测量、刻度尺零刻度未对齐、挂钩与弹簧未调直等。',
    conclusion: '在弹性限度内，弹簧的弹力 F 与伸长量 x 成正比，F–x 图像是一条过原点的直线，满足胡克定律 F = kx；图线的斜率等于弹簧的劲度系数 k，单位为 N/m。劲度系数由弹簧本身决定：k 越大，弹簧越“硬”，相同的弹力产生的形变量越小（x = F/k）。',
    errors: [
      '弹簧自重的影响：竖直悬挂时弹簧自身重力会使其伸长，若未把自重计入或未正确确定原长，图线可能不过原点；应使用轻弹簧，或比较同一弹簧的伸长量与弹力关系。',
      '长度测量误差：刻度尺零刻度未与弹簧上端对齐、视线不垂直、指针位置读取不准或弹簧下端挂钩变形，导致 L 和 x 的测量存在误差；应使刻度尺贴近弹簧、视线正对刻度。',
      '钩码质量不准确或未待弹簧静止就读数；弹簧倾斜、与刻度尺摩擦或挂钩摆动，都会使弹力与伸长量的对应关系出现偏差。',
      '所挂钩码过多超过弹性限度，弹簧发生塑性形变，撤去钩码后不能恢复原长，F–x 图像在末端发生弯曲，不再满足胡克定律。'
    ],
    notes: [
      '实验应在弹性限度内进行：逐次少量增加钩码，不要用力猛拉弹簧；若弹簧已明显伸长不能恢复，应更换弹簧重做。',
      '弹簧应自然竖直悬挂，挂钩码后待其静止再读数；读数时视线与刻度尺垂直，刻度尺应靠近弹簧且保持竖直。',
      '本仿真取 g = 9.8 m/s²、弹簧原长 L₀ = 0.10 m；实际实验应使用当地重力加速度，并注意弹簧自重对原长的影响。',
      '作 F–x 图像时，坐标轴标度要合适，使图线尽量充满坐标纸；求斜率时要取直线上相距较远的两点，不能用测量点直接代入。'
    ],
    thinking: [
      {
        q: '悬挂 m = 0.20 kg 的钩码时，若弹簧劲度系数 k = 30 N/m，取 g = 9.8 m/s²，弹簧的伸长量是多少？',
        a: '弹力 F = mg = 0.20×9.8 N = 1.96 N；由 F = kx 得 x = F/k = 1.96/30 m ≈ 0.0653 m = 6.53 cm。'
      },
      {
        q: '同一根弹簧的 F–x 图线为什么可能不过原点？',
        a: '可能是弹簧自重使悬挂时的伸长量中包含了自重引起的形变、原长测量偏小或偏大、刻度尺零刻度未对齐，或图线纵轴表示的是钩码重力而横轴包含了弹簧自重带来的伸长；排除测量因素后，图线不过原点通常与弹簧自重或原长确定有关。'
      },
      {
        q: '若换用劲度系数更大的弹簧，F–x 图线有什么变化？',
        a: 'F–x 图线的斜率等于劲度系数 k，劲度系数更大的弹簧图线斜率更大、更陡，即产生相同伸长量需要更大的弹力；反之，k 越小图线越平缓。'
      }
    ],
    mount: function (root, api) {
      var fmt = api.fmt;
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="弹簧悬挂示意图与 F–x 图像：左侧弹簧下挂钩码，右侧 F–x 图线为过原点的直线并标出当前点"></svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t10-k">弹簧劲度系数 k</label><span class="lab-control-value" data-lab-value="k">30 N/m</span></div>',
        '        <input type="range" class="lab-slider" id="t10-k" data-lab-control="k" min="20" max="60" step="2" value="30">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t10-m">钩码质量 m</label><span class="lab-control-value" data-lab-value="m">0.20 kg</span></div>',
        '        <input type="range" class="lab-slider" id="t10-m" data-lab-control="m" min="0.05" max="0.40" step="0.01" value="0.20">',
        '      </div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>弹簧弹力 F = mg</small><b data-lab-output="F">1.96</b><span>N</span></div>',
        '      <div class="lab-readout"><small>伸长量 x = F/k</small><b data-lab-output="x">6.53</b><span>cm</span></div>',
        '      <div class="lab-readout"><small>比值 F/x（斜率 k）</small><b data-lab-output="ratio">30.0</b><span>N/m</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap">',
        '  <table class="lab-data-table">',
        '    <thead><tr><th>k/(N·m⁻¹)</th><th>m/kg</th><th>F/N</th><th>x/cm</th><th>F/x/(N·m⁻¹)</th></tr></thead>',
        '    <tbody data-lab-records></tbody>',
        '  </table>',
        '</div>',
        '<p class="lab-note">本仿真取 g = 9.8 m/s²、弹簧原长 L₀ = 0.10 m，在弹性限度内按胡克定律 F = mg、x = F/k = mg/k 计算；F–x 图像为过原点的直线，斜率等于劲度系数 k。</p>'
      ].join('\n');

      function q(sel) { return root.querySelector(sel); }
      var sliders = {
        k: q('[data-lab-control="k"]'),
        m: q('[data-lab-control="m"]')
      };
      var out = {
        F: q('[data-lab-output="F"]'),
        x: q('[data-lab-output="x"]'),
        ratio: q('[data-lab-output="ratio"]')
      };
      var val = {
        k: q('[data-lab-value="k"]'),
        m: q('[data-lab-value="m"]')
      };
      var svg = q('[data-lab-visual]');
      var tbody = q('[data-lab-records]');
      var hint = q('[data-lab-record-hint]');

      var G = 9.8;
      var L0 = 0.10;
      var state = { k: 30, m: 0.20 };
      var calc = { k: 30, m: 0.20, F: 1.96, xCm: 6.53, ratio: 30.0 };

      function springPath(topY, botY) {
        var pts = ['M150 ' + topY.toFixed(1)];
        var n = 18;
        for (var i = 1; i <= n; i++) {
          var yy = topY + (botY - topY) * (i / n);
          var xx = 150 + (i % 2 === 1 ? 16 : -16);
          pts.push('L' + xx + ' ' + yy.toFixed(1));
        }
        pts.push('L150 ' + botY.toFixed(1));
        return pts.join(' ');
      }

      function render() {
        state.k = parseFloat(sliders.k.value);
        state.m = parseFloat(sliders.m.value);
        var k = state.k;
        var mass = state.m;
        var F = mass * G;
        var xm = F / k;
        var xCm = xm * 100;
        var ratio = F / xm;
        calc = { k: k, m: mass, F: F, xCm: xCm, ratio: ratio };

        val.k.textContent = fmt(k, 0) + ' N/m';
        val.m.textContent = fmt(mass, 2) + ' kg';
        out.F.textContent = fmt(F, 2);
        out.x.textContent = fmt(xCm, 2);
        out.ratio.textContent = fmt(ratio, 1);

        var topY = 52;
        var natY = 118;
        var extPx = xCm * 4.6;
        var yBot = natY + extPx;
        var springD = springPath(topY, yBot);
        var weightTop = yBot + 12;

        var GX0 = 392;
        var GX1 = 604;
        var GY0 = 244;
        var GY1 = 82;
        var plotW = GX1 - GX0;
        var plotH = GY0 - GY1;

        var grid = [];
        var i;
        for (i = 0; i <= 4; i++) {
          var gx = GX0 + (i / 4) * plotW;
          grid.push('<line x1="' + gx.toFixed(1) + '" y1="' + GY1 + '" x2="' + gx.toFixed(1) + '" y2="' + GY0 + '" stroke="#e3f1f9" stroke-width="1"/>');
          grid.push('<text x="' + gx.toFixed(1) + '" y="260" text-anchor="middle" font-size="9.5" fill="#5a7d90">' + (i * 5) + '</text>');
        }
        for (i = 0; i <= 4; i++) {
          var gy = GY0 - (i / 4) * plotH;
          grid.push('<line x1="' + GX0 + '" y1="' + gy.toFixed(1) + '" x2="' + GX1 + '" y2="' + gy.toFixed(1) + '" stroke="#e3f1f9" stroke-width="1"/>');
          grid.push('<text x="' + (GX0 - 6) + '" y="' + (gy + 3).toFixed(1) + '" text-anchor="end" font-size="9.5" fill="#5a7d90">' + i + '</text>');
        }
        var xEndCm = Math.min(20, 400 / k);
        var lineEndX = GX0 + (xEndCm / 20) * plotW;
        var px = GX0 + (xCm / 20) * plotW;
        var py = GY0 - (F / 4) * plotH;
        var labX, labAnchor, labY;
        if (px > 560) { labX = px - 10; labAnchor = 'end'; } else { labX = px + 10; labAnchor = 'start'; }
        if (py < 98) { labY = py + 18; } else { labY = py - 9; }

        svg.innerHTML = [
          '<rect x="10" y="10" width="620" height="280" rx="16" fill="#f4fbff" stroke="#d7e8f3"/>',
          '<text x="24" y="24" font-size="12" font-weight="700" fill="#0e5a86">弹簧悬挂示意图（g = 9.8 m/s²，L₀ = 10.0 cm）</text>',
          '<rect x="68" y="36" width="164" height="9" rx="2" fill="#10344a"/>',
          '<text x="62" y="45" text-anchor="end" font-size="10" fill="#5a7d90">固定端</text>',
          '<line x1="150" y1="45" x2="150" y2="' + topY + '" stroke="#5a7d90" stroke-width="2.4"/>',
          '<path d="' + springD + '" fill="none" stroke="#0e5a86" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>',
          '<text x="250" y="66" text-anchor="end" font-size="10.5" fill="#0e5a86">k = ' + fmt(k, 0) + ' N/m</text>',
          '<line x1="44" y1="' + natY + '" x2="272" y2="' + natY + '" stroke="#9fc9df" stroke-width="1.4" stroke-dasharray="5 5"/>',
          '<text x="48" y="' + (natY - 7) + '" font-size="10" fill="#5a7d90">原长位置</text>',
          '<line x1="150" y1="' + yBot.toFixed(1) + '" x2="150" y2="' + weightTop.toFixed(1) + '" stroke="#5a7d90" stroke-width="2"/>',
          '<rect x="122" y="' + weightTop.toFixed(1) + '" width="56" height="40" rx="8" fill="#1f8bc4" stroke="#0e5a86" stroke-width="1.5"/>',
          '<text x="150" y="' + (weightTop + 26).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">m</text>',
          '<text x="116" y="' + (weightTop + 26).toFixed(1) + '" text-anchor="end" font-size="11" fill="#10344a">m = ' + fmt(mass, 2) + ' kg</text>',
          labDoubleArrow(214, natY, 214, yBot, '#0e5a86', 1.8),
          '<line x1="206" y1="' + natY + '" x2="222" y2="' + natY + '" stroke="#0e5a86" stroke-width="1.4"/>',
          '<line x1="206" y1="' + yBot.toFixed(1) + '" x2="222" y2="' + yBot.toFixed(1) + '" stroke="#0e5a86" stroke-width="1.4"/>',
          '<text x="228" y="' + ((natY + yBot) / 2 + 4).toFixed(1) + '" font-size="11.5" fill="#0e5a86">x = ' + fmt(xCm, 2) + ' cm</text>',
          '<text x="24" y="282" font-size="10" fill="#5a7d90">静止时 F = mg，x = L − L₀ = F/k；取 g = 9.8 m/s²</text>',
          '<rect x="356" y="22" width="264" height="262" rx="14" fill="#f4fbff" stroke="#d7e8f3"/>',
          '<text x="488" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e5a86">F–x 图像（F = kx）</text>',
          '<text x="488" y="58" text-anchor="middle" font-size="10.5" fill="#5a7d90">斜率 = k = ' + fmt(k, 0) + ' N/m</text>',
          grid.join(''),
          '<line x1="' + GX0 + '" y1="' + GY0 + '" x2="' + GX1 + '" y2="' + GY0 + '" stroke="#10344a" stroke-width="1.6"/>',
          '<line x1="' + GX0 + '" y1="' + GY0 + '" x2="' + GX0 + '" y2="' + GY1 + '" stroke="#10344a" stroke-width="1.6"/>',
          '<text x="' + (GX0 + plotW / 2) + '" y="279" text-anchor="middle" font-size="10.5" fill="#10344a">x/cm</text>',
          '<text x="388" y="72" text-anchor="end" font-size="10.5" fill="#10344a">F/N</text>',
          '<line x1="' + GX0 + '" y1="' + GY0 + '" x2="' + lineEndX.toFixed(1) + '" y2="' + GY1 + '" stroke="#1f8bc4" stroke-width="2.6"/>',
          '<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + GY0 + '" stroke="#e0a94a" stroke-width="1.2" stroke-dasharray="3 4"/>',
          '<line x1="' + GX0 + '" y1="' + py.toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#e0a94a" stroke-width="1.2" stroke-dasharray="3 4"/>',
          '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="6.5" fill="#d68a1f" stroke="#ffffff" stroke-width="2"/>',
          '<text x="' + labX.toFixed(1) + '" y="' + labY.toFixed(1) + '" text-anchor="' + labAnchor + '" font-size="10.5" font-weight="700" fill="#c5443d">当前点</text>'
        ].join('\n');
      }

      Object.keys(sliders).forEach(function (key) {
        sliders[key].addEventListener('input', render);
      });

      q('[data-lab-action="record"]').addEventListener('click', function () {
        tbody.insertAdjacentHTML('beforeend',
          '<tr><td>' + fmt(calc.k, 0) + '</td><td>' + fmt(calc.m, 2) + '</td><td>' + fmt(calc.F, 2) + '</td><td>' + fmt(calc.xCm, 2) + '</td><td>' + fmt(calc.ratio, 1) + '</td></tr>');
        hint.textContent = '已记录 ' + tbody.children.length + ' 组';
      });
      q('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        hint.textContent = '已记录 0 组';
      });

      render();
    }
  });
})();

/* 格物 · 专属实验作者源：M3 电场与电路（T11–T15）
 * T11 探究影响电荷间相互作用力的因素（教材实验）
 * T12 探究电容器的充电、放电与电容（教材实验）
 * T13 探究带电粒子在匀强电场中的偏转（虚拟仿真）
 * T14 测定电源的电动势和内阻（教材实验）
 * T15 探究热敏电阻的温度特性（教材实验）
 * 所有交互只使用 root 局部查询、局部事件与 api 助手；动画统一通过 api.raf 创建。
 */
(function () {
  'use strict';

  var E_CHARGE = 1.60e-19;      // 元电荷 / C
  var M_ELECTRON = 9.11e-31;    // 电子质量 / kg
  var D_PLATE_CM = 2.0;         // T13 固定板距 / cm
  var R25_KOHM = 10;            // T15 R₂₅ / kΩ
  var B_NTC = 3500;             // T15 材料常数 / K
  var T25_K = 298.15;           // 25 °C 对应的热力学温度 / K

  function niceCeil(value, list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i] >= value - 1e-12) return list[i];
    }
    return list[list.length - 1];
  }

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({

    /* ================================================================== *
     * T11 探究影响电荷间相互作用力的因素
     * ================================================================== */
    id: 'T11-lab',
    topicId: 'T11',
    title: '探究影响电荷间相互作用力的因素',
    type: '教材实验',
    tagline: '用库仑扭秤与带电小球模型，控制电荷量与距离，探究 F 与 q₁、q₂、r 的定量关系。',
    aim: '探究真空中两个点电荷之间相互作用力的大小与电荷量 q₁、q₂ 及距离 r 的关系，验证库仑定律 F=kq₁q₂/r²，体会控制变量法与微小量放大思想。',
    equipment: [
      '库仑扭秤（或带电小球悬挂装置、绝缘细线与扭转刻度盘）',
      '带正电的小球 A、B（或用丝绸摩擦过的玻璃棒使小球带电）',
      '刻度尺（测量两球球心间距 r）',
      '验电器、绝缘底座与干燥支架',
      '干燥环境（干燥剂或干燥箱）'
    ],
    principle: '真空中两个静止点电荷之间的相互作用力（库仑力）大小与两电荷电荷量的乘积成正比，与它们之间距离的二次方成反比，方向沿两电荷的连线，这就是库仑定律：F=kq₁q₂/r²，其中静电力常量 k=9.0×10⁹ N·m²/C²。\n\n本实验用控制变量法研究：保持 q₂、r 不变，改变 q₁，F 与 q₁ 成正比；保持 q₁、q₂ 不变，改变 r，F 与 r² 成反比；保持 q₁、r 不变，改变 q₂，F 与 q₂ 成正比。两球受到的库仑力是一对作用力与反作用力，大小相等、方向相反；同种电荷相互排斥，异种电荷相互吸引。\n\n库仑力通常非常小，库仑扭秤通过悬丝扭转角把微小的力“放大”为可读的角度，扭转角与库仑力矩成正比，因此可用扭转角比较力的大小。仿真中取真空、静止点电荷与同种正电荷，q₁、q₂ 以 μC 计、r 以 cm 计；把数值直接代入时 F=90q₁q₂/r²（N，q 用 μC、r 用 cm），因为 9.0×10⁹×(10⁻⁶)²/(10⁻²)²=90；也可先换算为 C 和 m 再代入 F=kq₁q₂/r²。',
    steps: [
      '将两个带电小球 A、B 用绝缘细线悬挂在扭秤横梁两端（或装在扭秤两端），调节底座水平，待小球静止时记录悬丝初始零点与两球球心间距 r。',
      '用丝绸摩擦玻璃棒后接触小球 A、B，使两球带上同种正电荷；通过接触起电或电荷分配改变其中一球的电荷量，并用验电器估测 q₁、q₂。',
      '保持 q₂ 与 r 不变，使小球 A 的电荷量 q₁ 依次取 0.25、0.50、0.75、1.00 μC，待小球静止后由悬丝扭转角比较库仑力 F，把数据填入表格。',
      '保持 q₁、q₂ 不变，改变两球球心间距 r（如 5、10、15、20 cm），每次待小球静止后记录扭转角与力 F，观察 r 增大时 F 的变化。',
      '保持 q₁ 与 r 不变，改变小球 B 的电荷量 q₂，重复测量并记录 F；每次改变电荷量后注意消除两球间的相互感应与漏电影响。',
      '分别作 F–q₁、F–q₂、F–1/r² 图像，若均为过原点的直线，则说明 F 与 q₁、q₂ 成正比、与 r² 成反比，综合得到 F=kq₁q₂/r²。'
    ],
    dataProcessing: '记录 q₁（μC）、q₂（μC）、r（cm）和 F（N），并计算 F·r²（N·cm²）与 F/(q₁q₂)（N/μC²）。控制变量分析：固定 q₂、r，作 F–q₁ 图像，若为过原点的直线，则 F∝q₁；固定 q₁、q₂，作 F–1/r² 图像（或作 F–r 图像），若 F 与 1/r² 成正比，则 F∝1/r²；固定 q₁、r，作 F–q₂ 图像，若为过原点直线，则 F∝q₂。综合得 F∝q₁q₂/r²，即 F=kq₁q₂/r²。表中 F/(q₁q₂) 只由 r 决定，r 不变时应为定值；F·r² 只由 q₁q₂ 决定，与 r 无关，可用来检验 F∝1/r²。把 F·r²/(q₁q₂) 换算成国际单位后可求 k，并与 9.0×10⁹ N·m²/C² 比较。本仿真为理想模型，记录值严格满足公式；真实实验应多次测量取平均值并作线性拟合。',
    conclusion: '在真空中、两点电荷静止的条件下，电荷间相互作用力（库仑力）的大小与两电荷电荷量的乘积成正比、与它们之间距离的二次方成反比，即 F=kq₁q₂/r²，k=9.0×10⁹ N·m²/C²；同种电荷相斥、异种电荷相吸，力沿两电荷连线，且两球受到的力大小相等、方向相反。电荷量越大、距离越小，库仑力越大；距离减半时力变为原来的 4 倍，电荷量加倍时力也加倍（另一电荷量不变）。',
    errors: [
      '带电小球漏电或环境潮湿会使电荷量逐渐减小，测量过程中 F 变小；应保持环境干燥、快速读数并重新校准电荷量。',
      '两球距离很近时不能视为点电荷，球面电荷分布会相互影响；应保证 r 远大于小球半径，本仿真只在点电荷模型下成立。',
      '库仑扭秤悬丝存在弹性滞后与零点漂移，扭转角读数有误差；测量前应调零、轻敲消除摩擦，并多次测量取平均。',
      '距离 r 应测两球球心间距，若误测为球面间距或两球不在同一高度，会使 F 的测量出现偏差。'
    ],
    notes: [
      '库仑力非常小，必须用扭秤等微小量放大装置测量；不要用手直接接触带电小球，实验环境应保持干燥。',
      '本仿真取同种正电荷、点电荷模型，q₁、q₂ 取 0.25–1.00 μC，r 取 5–20 cm，k=9.0×10⁹ N·m²/C²，计算结果为理想值，不对应真实测量数据。'
    ],
    thinking: [
      { q: '保持 q₂=1.00 μC、r=15 cm 不变，把 q₁ 由 0.25 μC 增大到 0.75 μC，库仑力变为原来的几倍？', a: '由 F∝q₁（q₂、r 不变）知，q₁ 变为原来的 3 倍，库仑力也变为原来的 3 倍；由 F=90q₁q₂/r² 得 F 由 0.100 N 增大到 0.300 N。' },
      { q: '保持 q₁、q₂ 不变，把两球间距 r 由 10 cm 增大到 20 cm，库仑力怎样变化？若 r 减半呢？', a: '由 F∝1/r² 知，r 增大为原来的 2 倍时 F 变为原来的 1/4；r 减半时 F 变为原来的 4 倍。例如 q₁=0.50 μC、q₂=1.00 μC 时，r=10 cm 时 F=0.450 N，r=20 cm 时 F=0.1125 N。' },
      { q: '两球之间的库仑力是一对作用力与反作用力，为什么两球所受的力大小总相等？若两球电荷量不同、质量不同，它们的加速度大小相等吗？', a: '根据牛顿第三定律，相互作用力等大、反向、同时产生同时消失，与两球电荷量和质量是否相等无关。但由牛顿第二定律 a=F/m，质量不同时加速度大小不同，质量小的球加速度更大；本实验用悬丝扭转角比较的是力的大小，而不是加速度。' }
    ],
    mount: function (root, api) {
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="两个同种正电荷小球相互排斥的库仑力示意图">',
        '      <defs>',
        '        <marker id="t11-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#c5443d"></path></marker>',
        '      </defs>',
        '      <rect x="0" y="0" width="640" height="300" rx="10" fill="#f7fcff"></rect>',
        '      <text x="20" y="26" font-size="12" font-weight="800" fill="#c5443d">同种正电荷 · 相互排斥</text>',
        '      <text x="620" y="26" text-anchor="end" font-size="11" fill="#0e5a86">F = k q₁q₂ / r²，k = 9.0×10⁹ N·m²/C²</text>',
        '      <g data-t11-scene></g>',
        '      <text x="300" y="268" text-anchor="middle" font-size="10.5" fill="#527185">控制变量：固定 q₂、r 改变 q₁；固定 q₁、q₂ 改变 r；固定 q₁、r 改变 q₂。</text>',
        '      <text x="300" y="286" text-anchor="middle" font-size="10" fill="#6b8496">本仿真取真空、静止点电荷与同种正电荷，忽略带电小球体积与空气影响。</text>',
        '    </svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t11-q1">电荷量 q₁</label><span class="lab-control-value" data-t11-val="q1">0.50 μC</span></div>',
        '        <input type="range" class="lab-slider" id="t11-q1" data-lab-control="q1" min="0.25" max="1" step="0.05" value="0.5">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t11-q2">电荷量 q₂</label><span class="lab-control-value" data-t11-val="q2">1.00 μC</span></div>',
        '        <input type="range" class="lab-slider" id="t11-q2" data-lab-control="q2" min="0.25" max="1" step="0.05" value="1">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t11-r">两球球心间距 r</label><span class="lab-control-value" data-t11-val="r">15 cm</span></div>',
        '        <input type="range" class="lab-slider" id="t11-r" data-lab-control="r" min="5" max="20" step="1" value="15">',
        '      </div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>库仑力 F</small><b data-lab-output="F">0.200</b><span>N</span></div>',
        '      <div class="lab-readout"><small>F·r²（只随 q₁q₂ 变）</small><b data-lab-output="Fr2">45.00</b><span>N·cm²</span></div>',
        '      <div class="lab-readout"><small>F/(q₁q₂)（只随 r 变）</small><b data-lab-output="Fq">0.400</b><span>N/μC²</span></div>',
        '    </div>',
        '    <p class="lab-note">控制变量：固定 q₂、r 改变 q₁ 时 F∝q₁；固定 q₁、q₂ 改变 r 时 F∝1/r²；固定 q₁、r 改变 q₂ 时 F∝q₂。表中 F·r² 与 F/(q₁q₂) 可帮助你检验 F∝q₁q₂/r²。</p>',
        '  </div>',
        '</div>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap">',
        '  <table class="lab-data-table">',
        '    <thead><tr><th>q₁ / μC</th><th>q₂ / μC</th><th>r / cm</th><th>F / N</th><th>F·r² / (N·cm²)</th><th>F/(q₁q₂) / (N/μC²)</th></tr></thead>',
        '    <tbody data-lab-records></tbody>',
        '  </table>',
        '</div>'
      ].join('\n');

      var q = function (sel) { return root.querySelector(sel); };
      var scene = q('[data-t11-scene]');
      var tbody = q('[data-lab-records]');
      var hint = q('[data-lab-record-hint]');
      var outF = q('[data-lab-output="F"]');
      var outFr2 = q('[data-lab-output="Fr2"]');
      var outFq = q('[data-lab-output="Fq"]');
      var valQ1 = q('[data-t11-val="q1"]');
      var valQ2 = q('[data-t11-val="q2"]');
      var valR = q('[data-t11-val="r"]');

      function read() {
        var q1 = parseFloat(q('[data-lab-control="q1"]').value);
        var q2 = parseFloat(q('[data-lab-control="q2"]').value);
        var r = parseFloat(q('[data-lab-control="r"]').value);
        var F = 90 * q1 * q2 / (r * r);
        return { q1: q1, q2: q2, r: r, F: F, Fr2: F * r * r, Fq: F / (q1 * q2) };
      }
      function px(v) { return Math.round(v * 10) / 10; }

      function render() {
        var d = read();
        valQ1.textContent = api.fmt(d.q1, 2) + ' μC';
        valQ2.textContent = api.fmt(d.q2, 2) + ' μC';
        valR.textContent = api.fmt(d.r, 0) + ' cm';
        outF.textContent = api.fmt(d.F, 3);
        outFr2.textContent = api.fmt(d.Fr2, 2);
        outFq.textContent = api.fmt(d.Fq, 3);

        var y = 150;
        var half = 45 + (d.r - 5) / 15 * 145;
        var xA = 300 - half;
        var xB = 300 + half;
        var rA = 15 + 4 * d.q1;
        var rB = 15 + 4 * d.q2;
        var arrowLen = 26 + 50 * Math.sqrt(d.F / 3.6);
        var aStart = xA - rA - 6;
        var aEnd = aStart - arrowLen;
        var bStart = xB + rB + 6;
        var bEnd = bStart + arrowLen;
        var s = [];
        s.push('<line x1="' + px(xA) + '" y1="190" x2="' + px(xB) + '" y2="190" stroke="#0e5a86" stroke-width="1.3" stroke-dasharray="5 4"></line>');
        s.push('<line x1="' + px(xA) + '" y1="182" x2="' + px(xA) + '" y2="198" stroke="#0e5a86" stroke-width="1.3"></line>');
        s.push('<line x1="' + px(xB) + '" y1="182" x2="' + px(xB) + '" y2="198" stroke="#0e5a86" stroke-width="1.3"></line>');
        s.push('<text x="300" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0e5a86">r = ' + api.fmt(d.r, 0) + ' cm</text>');
        s.push('<line x1="' + px(aStart) + '" y1="' + y + '" x2="' + px(aEnd) + '" y2="' + y + '" stroke="#c5443d" stroke-width="3" stroke-linecap="round" marker-end="url(#t11-arrow)"></line>');
        s.push('<line x1="' + px(bStart) + '" y1="' + y + '" x2="' + px(bEnd) + '" y2="' + y + '" stroke="#c5443d" stroke-width="3" stroke-linecap="round" marker-end="url(#t11-arrow)"></line>');
        s.push('<text x="' + px((aStart + aEnd) / 2) + '" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c5443d">F₁</text>');
        s.push('<text x="' + px((bStart + bEnd) / 2) + '" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c5443d">F₂</text>');
        s.push('<circle cx="' + px(xA) + '" cy="' + y + '" r="' + px(rA) + '" fill="#1f8bc4" stroke="#0b4d73" stroke-width="1.5"></circle>');
        s.push('<ellipse cx="' + px(xA - 5) + '" cy="' + (y - 6) + '" rx="' + px(rA * 0.42) + '" ry="' + px(rA * 0.28) + '" fill="rgba(255,255,255,0.28)"></ellipse>');
        s.push('<text x="' + px(xA) + '" y="' + (y + 5.5) + '" text-anchor="middle" font-size="16" font-weight="800" fill="#ffffff">+</text>');
        s.push('<circle cx="' + px(xB) + '" cy="' + y + '" r="' + px(rB) + '" fill="#d68a1f" stroke="#8a5610" stroke-width="1.5"></circle>');
        s.push('<ellipse cx="' + px(xB - 5) + '" cy="' + (y - 6) + '" rx="' + px(rB * 0.42) + '" ry="' + px(rB * 0.28) + '" fill="rgba(255,255,255,0.3)"></ellipse>');
        s.push('<text x="' + px(xB) + '" y="' + (y + 5.5) + '" text-anchor="middle" font-size="16" font-weight="800" fill="#ffffff">+</text>');
        s.push('<text x="' + px(xA) + '" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#0b4d73">q₁ = +' + api.fmt(d.q1, 2) + ' μC</text>');
        s.push('<text x="' + px(xB) + '" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#8a5610">q₂ = +' + api.fmt(d.q2, 2) + ' μC</text>');
        s.push('<text x="300" y="246" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c5443d">F₁ = F₂ = ' + api.fmt(d.F, 3) + ' N（等大、反向，沿两球连线）</text>');
        scene.innerHTML = s.join('');
      }

      var inputs = root.querySelectorAll('input[type="range"]');
      for (var i = 0; i < inputs.length; i++) inputs[i].addEventListener('input', render);

      function updateHint() { hint.textContent = '已记录 ' + tbody.children.length + ' 组'; }

      q('[data-lab-action="record"]').addEventListener('click', function () {
        var d = read();
        tbody.insertAdjacentHTML('beforeend',
          '<tr><td>' + api.fmt(d.q1, 2) + '</td><td>' + api.fmt(d.q2, 2) + '</td><td>' + api.fmt(d.r, 0) + '</td><td>' + api.fmt(d.F, 3) + '</td><td>' + api.fmt(d.Fr2, 2) + '</td><td>' + api.fmt(d.Fq, 3) + '</td></tr>');
        updateHint();
      });
      q('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        updateHint();
      });

      render();
      updateHint();
    }

  }, {

    /* ================================================================== *
     * T12 探究电容器的充电、放电与电容
     * ================================================================== */
    id: 'T12-lab',
    topicId: 'T12',
    title: '探究电容器的充电、放电与电容',
    type: '教材实验',
    tagline: '在 RC 电路中观察电容器充电与放电，记录 q–t、i–t 图像，探究 C、R、U 对电荷量、时间常数与储能的影响。',
    aim: '观察电容器通过电阻的充电、放电过程，理解电容 C=Q/U 的物理意义；探究电容 C、电阻 R、电压 U 对电荷量 Q、初始电流 I₀、时间常数 τ=RC 和储能 E=½CU² 的影响，学会用 q–t、i–t 图像描述充放电过程。',
    equipment: [
      '电容器若干（10–200 μF，注意额定电压与极性）',
      '定值电阻若干（1–20 kΩ）',
      '直流稳压电源（1–12 V，内阻小）',
      '单刀双掷开关、灵敏电流计（或电流表）、电压表',
      '秒表、导线、面包板或实验电路板'
    ],
    principle: '电容器两极板间电压为 U 时所带电荷量 Q 与 U 成正比：Q=CU，比值 C=Q/U 叫电容，单位法拉（F），1 F=10⁶ μF=10¹² pF；电容由电容器本身的结构（极板面积、板间距、电介质）决定，与所带电荷量和电压无关。\n\n充电时开关接电源，电源通过电阻 R 给电容器充电：电荷量 q=CU(1−e^(−t/RC))，电流 i=(U/R)e^(−t/RC)，电容器两端电压 u_C=U(1−e^(−t/RC))。放电时电容器通过 R 放电：q=CUe^(−t/RC)，i=(U/R)e^(−t/RC)，u_C=Ue^(−t/RC)。充电电流从最大值 I₀=U/R 逐渐减小到 0，放电电流方向与充电电流方向相反、大小也从 I₀ 按指数规律减小到 0。\n\n时间常数 τ=RC 反映充放电的快慢：τ 越大，充放电越慢；当 t=5τ 时 q 已达到稳定值的 99.3%（放电时只剩初始值的 0.67%），可认为过程基本完成。电容器储能 E=½CU²。本仿真取理想电源、理想电表、理想电容器与电阻，忽略电源内阻、导线电阻、电容器漏电和电表内阻；U 以 V 计、C 以 μF 计、R 以 kΩ 计时，有 Q=CU（μC）、I₀=U/R（mA）、τ=RC/1000（s）、E=½CU²/1000（mJ）。',
    steps: [
      '按电路图连接器材：电源、单刀双掷开关、电阻 R、电容器 C 与电流表串联组成充电和放电回路，电压表并联在电容器两端；检查无误后将开关接 1 开始充电。',
      '观察电流表：刚接通时电流最大 I₀≈U/R，随后逐渐减小到 0；同时电压表读数由 0 逐渐增大到电源电压 U，说明电容器所带电荷量不断增大。',
      '保持 C、U 不变，改变 R（如 1、5、10、20 kΩ），用秒表记录电流减到 I₀/2 左右所需时间或电流接近 0 的时间，比较充放电快慢与 τ=RC 的关系。',
      '保持 R、U 不变，改变电容 C（如 10、50、100、200 μF），重复步骤 3，观察时间常数 τ=RC 的变化，并记录不同 C 对应的 Q=CU。',
      '保持 C、R 不变，改变电源电压 U（如 2、4、6、8、12 V），记录稳定后的电压表读数、初始电流 I₀ 与电荷量 Q，验证 Q 与 U 成正比、I₀ 与 U 成正比。',
      '将开关拨到 2 使电容器放电，观察电流方向反向、电流表读数逐渐减小到 0，电压表读数由 U 逐渐降为 0；记录放电过程的 q–t、i–t 曲线并与充电过程比较。',
      '改变参数多次测量，把数据填入表格并作 q–t、i–t 图像，分析 τ 与 R、C 的关系以及储能 E 与 C、U 的关系。'
    ],
    dataProcessing: '记录 C（μF）、R（kΩ）、U（V），计算 Q=CU（μC）、I₀=U/R（mA）、τ=RC/1000（s）、E=½CU²/1000（mJ）。在 q–t 图像中，充电时 q 从 0 按指数规律趋近 Q=CU，放电时 q 从 Q 按指数规律趋近 0；在 i–t 图像中，充放电电流大小均从 I₀=U/R 按指数规律衰减，充电与放电电流方向相反。由图像可知：（1）同一电容器，Q 与 U 成正比，Q/U=C 为定值；（2）τ=RC 越大，曲线衰减越慢，R、C 的乘积决定时间常数，与 U 无关；（3）充电结束（t≥5τ）时 q≈CU、i≈0，电容器储能 E=½CU²。记录多组不同 C、R、U 的数据，比较 Q/C 是否等于 U、τ 是否等于 RC/1000、E 是否等于 ½CU²/1000。',
    conclusion: '电容器所带电荷量 Q 与两极板间电压 U 成正比，Q=CU，电容 C=Q/U 由电容器本身决定；通过电阻 R 对电容器充放电时，q、u_C、i 按指数规律变化：充电时 q、u_C 从 0 增大到稳定值、电流从 I₀=U/R 减小到 0，放电时 q、u_C、i 均从最大值衰减到 0；时间常数 τ=RC 越大，充放电越慢；电容器储能 E=½CU²。电阻 R 起限流作用，不改变最终电荷量与储能。',
    errors: [
      '电流表、电压表内阻并非理想：电压表分流、电流表分压会使测得的 Q、U 和电流存在系统误差；应选用内阻合适的电表或进行修正。',
      '电容器漏电、介质损耗及开关接触电阻使实测电流不能严格按指数规律衰减到 0，稳定后电压略小于电源电压；应选用漏电小的电容器。',
      '读数时间与计时起点的偏差、秒表反应时间造成 τ 测量误差；可测多组数据作 i–t 图，或用半衰期、时间常数拟合减小误差。',
      '电源内阻和导线电阻不可忽略时，实际充电电压略小于电源电动势，最大电流也小于 U/R；应选用内阻小的稳压电源并缩短导线。'
    ],
    notes: [
      '电解电容器有极性，接入电路时正负极不能接反；实验前先认清正负极，充电电压不得超过电容器额定电压。',
      '改变 R 或 C 前应先断开电源并让电容器充分放电，避免残存电荷损坏电表或造成电击；实验结束及时断开电源。',
      '本仿真取理想电源、理想电表与理想电容器，τ=RC；C 取 10–200 μF、R 取 1–20 kΩ、U 取 1–12 V，时间轴按实际 τ 自适应显示。仿真忽略电容器漏电、电源内阻及电表内阻，与真实测量存在差异。'
    ],
    thinking: [
      { q: '把 C=100 μF、U=6 V 的电容器充电到稳定后再通过 R=10 kΩ 放电，放电开始瞬间电流多大？经过 2τ 后电容器电荷量变为多少？', a: 'I₀=U/R=6/10000 A=0.6 mA；Q=CU=100×10⁻⁶×6 C=6×10⁻⁴ C；τ=RC=10000×100×10⁻⁶ s=1 s；经过 2τ 后 q=Qe⁻²≈6×10⁻⁴×0.135 C≈8.1×10⁻⁵ C（约 81 μC），约为初始电荷量的 13.5%。' },
      { q: '为什么说电容 C 由电容器本身决定，与所加电压 U 无关？若把同一电容器两端电压加倍，Q、C、E 各怎样变化？', a: '平行板电容器的电容 C=εS/(4πkd)，只由极板面积、板间距和电介质决定，与 Q、U 无关；电压加倍时，由 Q=CU 知 Q 加倍，C 不变，E=½CU² 变为原来的 4 倍。' },
      { q: '在 q–t 图像中，为什么充电曲线和放电曲线分别在 t=5τ 时可认为过程结束？', a: '充电时 q=CU(1−e⁻⁵)≈0.993CU，与最终值相差不到 0.7%；放电时 q=CUe⁻⁵≈0.0067CU，只剩初始值的 0.67%，均已达到稳定值的 99% 以上，可认为充放电基本完成。' }
    ],
    mount: function (root, api) {
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="RC 充放电电路以及电荷量、电流随时间变化的图像">',
        '      <rect x="0" y="0" width="640" height="300" rx="10" fill="#f7fcff"></rect>',
        '      <text x="20" y="24" font-size="12" font-weight="800" fill="#0e5a86">RC 充放电电路</text>',
        '      <text x="364" y="44" font-size="10" font-weight="700" fill="#1f8bc4">q / μC</text>',
        '      <line x1="432" y1="40" x2="448" y2="40" stroke="#1f8bc4" stroke-width="2.4"></line>',
        '      <text x="452" y="44" font-size="9.5" fill="#527185">q–t</text>',
        '      <line x1="488" y1="40" x2="504" y2="40" stroke="#d68a1f" stroke-width="2.2"></line>',
        '      <text x="508" y="44" font-size="9.5" fill="#527185">i/I₀</text>',
        '      <text x="632" y="44" text-anchor="end" font-size="9.5" font-weight="700" fill="#d68a1f">右轴 i/I₀</text>',
        '      <text x="604" y="68" font-size="9" fill="#b06a12">1.0</text>',
        '      <text x="604" y="155" font-size="9" fill="#b06a12">0.5</text>',
        '      <text x="604" y="242" font-size="9" fill="#b06a12">0</text>',
        '      <text x="481" y="272" text-anchor="middle" font-size="10" font-weight="700" fill="#0e5a86">t / s</text>',
        '      <g data-t12-circuit></g>',
        '      <g data-t12-plot></g>',
        '      <text data-t12-status x="20" y="266" font-size="10.2" font-weight="700" fill="#0e5a86">当前：充电过程（开关接 1，电源经 R 给电容器充电）</text>',
        '      <text data-t12-now x="20" y="284" font-size="9.6" fill="#527185">t = 0.00 s（t/τ = 0.00）· q = 0.0 μC · i = 0.60 mA</text>',
        '    </svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t12-mode">开关位置（充/放电过程）</label></div>',
        '        <select class="lab-select" id="t12-mode" data-lab-control="mode">',
        '          <option value="charge">接 1：充电（电源经 R 给 C 充电）</option>',
        '          <option value="discharge">接 2：放电（C 经 R 放电）</option>',
        '        </select>',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t12-c">电容 C</label><span class="lab-control-value" data-t12-val="c">100 μF</span></div>',
        '        <input type="range" class="lab-slider" id="t12-c" data-lab-control="C" min="10" max="200" step="10" value="100">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t12-r">电阻 R</label><span class="lab-control-value" data-t12-val="r">10.0 kΩ</span></div>',
        '        <input type="range" class="lab-slider" id="t12-r" data-lab-control="R" min="1" max="20" step="1" value="10">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t12-u">电源电压 U</label><span class="lab-control-value" data-t12-val="u">6.0 V</span></div>',
        '        <input type="range" class="lab-slider" id="t12-u" data-lab-control="U" min="1" max="12" step="0.5" value="6">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><span>充放电动画</span><span class="lab-control-value" data-t12-run-state>运行中</span></div>',
        '        <button type="button" class="lab-btn lab-btn-ghost" data-t12-run>暂停动画</button>',
        '      </div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>电荷量 Q=CU</small><b data-lab-output="Q">600.0</b><span>μC</span></div>',
        '      <div class="lab-readout"><small>初始电流 I₀=U/R</small><b data-lab-output="I0">0.60</b><span>mA</span></div>',
        '      <div class="lab-readout"><small>时间常数 τ=RC</small><b data-lab-output="tau">1.00</b><span>s</span></div>',
        '      <div class="lab-readout"><small>储能 E=½CU²</small><b data-lab-output="E">1.800</b><span>mJ</span></div>',
        '    </div>',
        '    <p class="lab-note">充电：q=CU(1−e^(−t/RC))，i=(U/R)e^(−t/RC)；放电：q=CUe^(−t/RC)，|i|=(U/R)e^(−t/RC)。本仿真忽略电源内阻、电表内阻与电容器漏电；R 起限流作用，不改变最终电荷量 Q=CU 与储能 E=½CU²。</p>',
        '  </div>',
        '</div>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap">',
        '  <table class="lab-data-table">',
        '    <thead><tr><th>C / μF</th><th>R / kΩ</th><th>U / V</th><th>Q / μC</th><th>τ / s</th><th>I₀ / mA</th><th>E / mJ</th></tr></thead>',
        '    <tbody data-lab-records></tbody>',
        '  </table>',
        '</div>'
      ].join('\n');

      var q = function (sel) { return root.querySelector(sel); };
      var circuit = q('[data-t12-circuit]');
      var plot = q('[data-t12-plot]');
      var statusEl = q('[data-t12-status]');
      var nowEl = q('[data-t12-now]');
      var runBtn = q('[data-t12-run]');
      var runState = q('[data-t12-run-state]');
      var tbody = q('[data-lab-records]');
      var hint = q('[data-lab-record-hint]');
      var outQ = q('[data-lab-output="Q"]');
      var outI0 = q('[data-lab-output="I0"]');
      var outTau = q('[data-lab-output="tau"]');
      var outE = q('[data-lab-output="E"]');
      var valC = q('[data-t12-val="c"]');
      var valR = q('[data-t12-val="r"]');
      var valU = q('[data-t12-val="u"]');

      var x0 = 364, x1 = 598, y0 = 64, y1 = 238;
      var W = x1 - x0, H = y1 - y0;
      var reduced = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();
      var state = { mode: 'charge', t: reduced ? 2.0 : 0, running: !reduced, last: null, d: null, xMax: 5, yMax: 1000, markers: null };

      function px(v) { return Math.round(v * 10) / 10; }
      function linePath(pts) {
        var out = [];
        for (var i = 0; i < pts.length; i++) out.push(px(pts[i][0]) + ',' + px(pts[i][1]));
        return 'M' + out.join(' L');
      }
      function fillPath(pts, baseX, baseY) {
        var out = [];
        for (var i = 0; i < pts.length; i++) out.push(px(pts[i][0]) + ',' + px(pts[i][1]));
        return 'M' + px(baseX) + ',' + px(baseY) + ' L' + out.join(' L') + ' L' + px(pts[pts.length - 1][0]) + ',' + px(baseY) + ' Z';
      }
      function fmtTimeTick(v) {
        if (state.xMax >= 1) return v.toFixed(1);
        if (state.xMax >= 0.1) return v.toFixed(2);
        return v.toFixed(3);
      }

      function read() {
        var C = parseFloat(q('[data-lab-control="C"]').value);
        var R = parseFloat(q('[data-lab-control="R"]').value);
        var U = parseFloat(q('[data-lab-control="U"]').value);
        var mode = q('[data-lab-control="mode"]').value === 'discharge' ? 'discharge' : 'charge';
        return { mode: mode, C: C, R: R, U: U, Q: C * U, I0: U / R, tau: C * R / 1000, E: 0.5 * C * U * U / 1000 };
      }

      function circuitSvg(d) {
        var charge = d.mode === 'charge';
        var s = [];
        s.push('<line x1="36" y1="240" x2="264" y2="240" stroke="#10344a" stroke-width="2.2" stroke-linecap="round"></line>');
        s.push('<line x1="36" y1="102" x2="36" y2="240" stroke="#10344a" stroke-width="2.2" stroke-linecap="round"></line>');
        s.push('<line x1="36" y1="102" x2="82" y2="102" stroke="#10344a" stroke-width="2.2" stroke-linecap="round"></line>');
        s.push('<line x1="82" y1="70" x2="58" y2="70" stroke="#10344a" stroke-width="2.2" stroke-linecap="round"></line>');
        s.push('<line x1="58" y1="70" x2="58" y2="134" stroke="#10344a" stroke-width="2.2" stroke-linecap="round"></line>');
        s.push('<line x1="58" y1="142" x2="58" y2="240" stroke="#10344a" stroke-width="2.2" stroke-linecap="round"></line>');
        s.push('<line x1="112" y1="70" x2="160" y2="70" stroke="#10344a" stroke-width="2.2" stroke-linecap="round"></line>');
        s.push('<line x1="214" y1="70" x2="264" y2="70" stroke="#10344a" stroke-width="2.2" stroke-linecap="round"></line>');
        s.push('<line x1="264" y1="70" x2="264" y2="120" stroke="#10344a" stroke-width="2.2" stroke-linecap="round"></line>');
        s.push('<line x1="264" y1="132" x2="264" y2="240" stroke="#10344a" stroke-width="2.2" stroke-linecap="round"></line>');
        s.push('<line x1="48" y1="134" x2="68" y2="134" stroke="#10344a" stroke-width="3.2" stroke-linecap="round"></line>');
        s.push('<line x1="52" y1="142" x2="64" y2="142" stroke="#10344a" stroke-width="3.2" stroke-linecap="round"></line>');
        s.push('<text x="72" y="125" font-size="12" font-weight="800" fill="#c5443d">+</text>');
        s.push('<text x="72" y="146" font-size="10.5" font-weight="700" fill="#0e5a86">U = ' + api.fmt(d.U, 1) + ' V</text>');
        s.push('<text x="72" y="165" font-size="13" font-weight="800" fill="#0e5a86">−</text>');
        s.push('<rect x="160" y="60" width="54" height="20" rx="3" fill="#ffffff" stroke="#10344a" stroke-width="2"></rect>');
        s.push('<text x="187" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e5a86">R = ' + api.fmt(d.R, 1) + ' kΩ</text>');
        s.push('<line x1="244" y1="120" x2="284" y2="120" stroke="#10344a" stroke-width="4" stroke-linecap="round"></line>');
        s.push('<line x1="244" y1="132" x2="284" y2="132" stroke="#10344a" stroke-width="4" stroke-linecap="round"></line>');
        s.push('<text x="238" y="128" text-anchor="end" font-size="10.5" font-weight="700" fill="#0e5a86">C = ' + api.fmt(d.C, 0) + ' μF</text>');
        s.push('<text x="291" y="118" font-size="12" font-weight="800" fill="#c5443d">+</text>');
        s.push('<text x="291" y="142" font-size="13" font-weight="800" fill="#0e5a86">−</text>');
        s.push('<circle cx="112" cy="70" r="3.2" fill="#10344a"></circle>');
        s.push('<circle cx="82" cy="70" r="3" fill="#10344a"></circle>');
        s.push('<circle cx="82" cy="102" r="3" fill="#10344a"></circle>');
        s.push('<line x1="112" y1="70" x2="' + (charge ? '82' : '82') + '" y2="' + (charge ? '70' : '102') + '" stroke="#10344a" stroke-width="3.2" stroke-linecap="round"></line>');
        s.push('<text x="96" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#527185">1</text>');
        s.push('<text x="64" y="95" text-anchor="middle" font-size="10" font-weight="700" fill="#527185">2</text>');
        s.push('<text x="122" y="61" font-size="10" font-weight="700" fill="#527185">S</text>');
        return s.join('');
      }

      function syncRun() {
        runBtn.textContent = state.running ? '暂停动画' : '继续动画';
        runState.textContent = state.running ? '运行中' : '已暂停';
      }

      function updateMarker() {
        var d = state.d;
        if (!d || !state.markers) return;
        var t = Math.max(0, Math.min(5, state.t));
        var qRel = d.mode === 'charge' ? 1 - Math.exp(-t) : Math.exp(-t);
        var iRel = Math.exp(-t);
        var tSec = t * d.tau;
        var mpx = x0 + (tSec / state.xMax) * W;
        var qy = y1 - (qRel * d.Q / state.yMax) * H;
        var iy = y1 - iRel * H;
        var mk = state.markers;
        if (mk.line) { mk.line.setAttribute('x1', px(mpx)); mk.line.setAttribute('x2', px(mpx)); }
        if (mk.qdot) { mk.qdot.setAttribute('cx', px(mpx)); mk.qdot.setAttribute('cy', px(qy)); }
        if (mk.idot) { mk.idot.setAttribute('cx', px(mpx)); mk.idot.setAttribute('cy', px(iy)); }
        var qNow = d.Q * qRel;
        var iNow = d.I0 * iRel;
        nowEl.textContent = 't = ' + api.fmt(tSec, tSec < 0.1 ? 3 : 2) + ' s（t/τ = ' + api.fmt(t, 2) + '）· q = ' + api.fmt(qNow, 1) + ' μC · i = ' + api.fmt(iNow, 2) + ' mA';
        statusEl.textContent = d.mode === 'charge'
          ? '当前：充电过程（开关接 1，电源经 R 给电容器充电）'
          : '当前：放电过程（开关接 2，电容器经 R 放电）';
      }

      function render() {
        var d = read();
        valC.textContent = api.fmt(d.C, 0) + ' μF';
        valR.textContent = api.fmt(d.R, 1) + ' kΩ';
        valU.textContent = api.fmt(d.U, 1) + ' V';
        outQ.textContent = api.fmt(d.Q, 1);
        outI0.textContent = api.fmt(d.I0, 2);
        outTau.textContent = api.fmt(d.tau, d.tau < 0.1 ? 3 : 2);
        outE.textContent = api.fmt(d.E, 3);
        state.d = d;
        state.mode = d.mode;
        state.xMax = niceCeil(5 * d.tau, [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20]);
        state.yMax = niceCeil(d.Q, [20, 50, 100, 200, 500, 1000, 2000, 3000, 5000]);
        circuit.innerHTML = circuitSvg(d);

        var s = [];
        s.push('<rect x="' + x0 + '" y="' + y0 + '" width="' + W + '" height="' + H + '" rx="6" fill="#f4fbff" stroke="#d7e8f3"></rect>');
        var j, xp, yp, yv;
        for (j = 0; j <= 5; j++) {
          xp = x0 + j / 5 * W;
          s.push('<line x1="' + px(xp) + '" y1="' + y0 + '" x2="' + px(xp) + '" y2="' + y1 + '" stroke="#d7e8f3" stroke-width="1"></line>');
          s.push('<text x="' + px(xp) + '" y="' + (y1 + 15) + '" text-anchor="middle" font-size="9" fill="#527185">' + fmtTimeTick(j / 5 * state.xMax) + '</text>');
        }
        for (j = 0; j <= 2; j++) {
          yv = state.yMax * j / 2;
          yp = y1 - j / 2 * H;
          s.push('<line x1="' + x0 + '" y1="' + px(yp) + '" x2="' + x1 + '" y2="' + px(yp) + '" stroke="#d7e8f3" stroke-width="1"></line>');
          s.push('<text x="' + (x0 - 6) + '" y="' + (yp + 3) + '" text-anchor="end" font-size="9" fill="#527185">' + api.fmt(yv, 0) + '</text>');
        }
        var qPts = [], iPts = [];
        for (j = 0; j <= 64; j++) {
          var u = j / 64;
          var tt = u * 5 * d.tau;
          var qRel = d.mode === 'charge' ? 1 - Math.exp(-5 * u) : Math.exp(-5 * u);
          var iRel = Math.exp(-5 * u);
          var cx = x0 + (tt / state.xMax) * W;
          qPts.push([cx, y1 - (qRel * d.Q / state.yMax) * H]);
          iPts.push([cx, y1 - iRel * H]);
        }
        s.push('<path d="' + fillPath(qPts, x0, y1) + '" fill="rgba(31,139,196,0.10)"></path>');
        s.push('<path data-t12-cq d="' + linePath(qPts) + '" fill="none" stroke="#1f8bc4" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"></path>');
        s.push('<path data-t12-ci d="' + linePath(iPts) + '" fill="none" stroke="#d68a1f" stroke-width="2" stroke-dasharray="5 3" stroke-linejoin="round" stroke-linecap="round"></path>');
        s.push('<line x1="' + x0 + '" y1="' + y1 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="#0e5a86" stroke-width="1.2"></line>');
        s.push('<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="#0e5a86" stroke-width="1.2"></line>');
        s.push('<line data-t12-vline x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="#73521e" stroke-width="1" stroke-dasharray="3 3"></line>');
        s.push('<circle data-t12-mq cx="' + x0 + '" cy="' + y1 + '" r="4.6" fill="#1f8bc4" stroke="#ffffff" stroke-width="1.5"></circle>');
        s.push('<circle data-t12-mi cx="' + x0 + '" cy="' + y0 + '" r="3.6" fill="#d68a1f" stroke="#ffffff" stroke-width="1.2"></circle>');
        plot.innerHTML = s.join('');
        state.markers = {
          line: q('[data-t12-vline]'),
          qdot: q('[data-t12-mq]'),
          idot: q('[data-t12-mi]')
        };
        syncRun();
        updateMarker();
      }

      function onParam() {
        state.t = 0;
        state.last = null;
        render();
      }
      var ranges = root.querySelectorAll('input[type="range"]');
      for (var i = 0; i < ranges.length; i++) ranges[i].addEventListener('input', onParam);
      var selects = root.querySelectorAll('select[data-lab-control]');
      for (var k = 0; k < selects.length; k++) {
        selects[k].addEventListener('change', onParam);
        selects[k].addEventListener('input', onParam);
      }
      runBtn.addEventListener('click', function () {
        state.running = !state.running;
        state.last = null;
        syncRun();
      });

      function updateHint() { hint.textContent = '已记录 ' + tbody.children.length + ' 组'; }

      q('[data-lab-action="record"]').addEventListener('click', function () {
        var d = read();
        tbody.insertAdjacentHTML('beforeend',
          '<tr><td>' + api.fmt(d.C, 0) + '</td><td>' + api.fmt(d.R, 1) + '</td><td>' + api.fmt(d.U, 1) + '</td><td>' + api.fmt(d.Q, 1) + '</td><td>' + api.fmt(d.tau, d.tau < 0.1 ? 3 : 2) + '</td><td>' + api.fmt(d.I0, 2) + '</td><td>' + api.fmt(d.E, 3) + '</td></tr>');
        updateHint();
      });
      q('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        updateHint();
      });

      function tick(ms) {
        if (state.last == null) state.last = ms;
        var dt = (ms - state.last) / 1000;
        state.last = ms;
        if (dt > 0.1) dt = 0.1;
        if (dt < 0) dt = 0;
        if (state.running) {
          state.t += dt * 0.9;
          if (state.t >= 5) state.t = 0;
          updateMarker();
        }
        return true;
      }

      render();
      updateHint();
      if (api && typeof api.raf === 'function') api.raf(tick);
    }

  }, {

    /* ================================================================== *
     * T13 探究带电粒子在匀强电场中的偏转
     * ================================================================== */
    id: 'T13-lab',
    topicId: 'T13',
    title: '探究带电粒子在匀强电场中的偏转',
    type: '虚拟仿真',
    tagline: '电子经 U₁ 加速后进入偏转极板，改变 U₁、U₂、L，观察侧移、偏转角与示波管轨迹。',
    aim: '探究电子在加速电场和匀强偏转电场中的运动规律，推导并验证侧移量 y=U₂L²/(4dU₁) 与偏转角正切 tanθ=U₂L/(2dU₁)，理解示波管中加速、偏转与显示的基本原理。',
    equipment: [
      '示波管（电子枪、偏转电极、荧光屏）',
      '直流加速电源（U₁ 可调，200–1000 V）',
      '直流偏转电源（U₂ 可调，0–120 V）',
      '平行金属偏转极板（板长 L 可调 4–12 cm，板距 d=2.0 cm 固定）',
      '电压表、导线与计算机仿真实验台'
    ],
    principle: '电子（电荷量大小 e=1.60×10⁻¹⁹ C，质量 m=9.11×10⁻³¹ kg；本仿真忽略相对论效应与重力）从静止经电压 U₁ 加速，由动能定理 eU₁=½mv₀²，得 v₀=√(2eU₁/m)。\n\n电子以 v₀ 沿两平行极板中线射入匀强偏转电场。板间电场 E=U₂/d，板长 L，板距 d 固定为 2.0 cm。电子在电场中受电场力 eE=eU₂/d，沿初速度方向做匀速直线运动，垂直板面方向做初速度为零的匀加速运动，加速度 a=eU₂/(md)，在板间运动时间 t=L/v₀。离开电场时的侧移 y=½at²=U₂L²/(4dU₁)，竖直分速度 v_y=at，偏转角正切 tanθ=v_y/v₀=U₂L/(2dU₁)，偏转角 θ=arctan[U₂L/(2dU₁)]。\n\n电子离开偏转电场后不受电场力，做匀速直线运动，速度偏转角 θ 保持不变；其速度反向延长线交于偏转电场中线的中点，因此可把出射看成从极板中点沿直线射出，这是示波管偏转的常用结论。若 y≥d/2，电子在离开电场前就打到极板上，不能穿出，此时偏转电压过大或加速电压过小。本仿真取电子初速度沿极板中线，忽略边缘效应、重力、相对论效应与电子束自身相互作用。',
    steps: [
      '检查初始状态：加速电压 U₁=500 V、偏转电压 U₂=40 V、板长 L=8.0 cm，板距 d=2.0 cm 固定；观察电子束沿中线进入偏转极板后的轨迹与荧光屏上的亮斑位置。',
      '保持 U₂、L 不变，改变 U₁（如 200、400、600、800、1000 V），记录电子离开加速电场时的速度 v₀、离开偏转电场时的侧移 y 与偏转角正切 tanθ。',
      '保持 U₁、L 不变，改变 U₂（如 0、20、40、60、80 V），记录 y、tanθ，观察轨迹弯曲程度与荧光屏上亮斑位置的变化，验证 y 与 U₂ 成正比。',
      '保持 U₁、U₂ 不变，改变板长 L（如 4、6、8、10、12 cm），记录 y、tanθ，验证 y 与 L² 成正比、tanθ 与 L 成正比。',
      '增大 U₂ 或减小 U₁，观察 y 增大到 d/2 时电子打在极板上的临界现象，记录临界条件 U₂L²/(4dU₁)=d/2，即 U₂=2d²U₁/L²。',
      '记录多组数据，作 y–U₂、y–L²、y–1/U₁ 等图像，分析公式 y=U₂L²/(4dU₁) 与 tanθ=U₂L/(2dU₁) 是否成立。'
    ],
    dataProcessing: '记录 U₁（V）、U₂（V）、L（cm）、v₀（×10⁷ m/s）、y（cm）、tanθ、θ（°）以及是否穿出。其中 v₀=√(2eU₁/m)，y=U₂L²/(4dU₁)（d=2.0 cm 固定），tanθ=U₂L/(2dU₁)，θ=arctan(tanθ)。控制变量分析：固定 L、U₂ 改变 U₁，作 y–1/U₁ 图线，应为过原点直线；固定 U₁、L 改变 U₂，作 y–U₂ 图线，应为过原点直线；固定 U₁、U₂ 改变 L，作 y–L² 图线，应为过原点直线；综合得 y∝U₂L²/U₁，即 y=U₂L²/(4dU₁)。tanθ 与 U₂、L 成正比，与 U₁ 成反比。当按公式计算的 y≥d/2 时，电子打在极板上，实际不能穿出，表中 y、tanθ 为公式外推值，仅用于判断临界条件；临界条件为 U₂L²/(4dU₁)=d/2。',
    conclusion: '电子经电压 U₁ 加速后以 v₀=√(2eU₁/m) 进入偏转电场，在板间做类平抛运动，离开电场时的侧移 y=U₂L²/(4dU₁)，偏转角正切 tanθ=U₂L/(2dU₁)（板距 d 固定为 2.0 cm）。在电子能穿出极板（y<d/2）的条件下，y 与 U₂、L² 成正比，与 U₁ 成反比；tanθ 与 U₂、L 成正比，与 U₁ 成反比。增大 U₂ 或板长 L、减小 U₁ 会增大偏转；若 y≥d/2，电子将打在极板上，无法穿出，示波管中应避免这种情况。',
    errors: [
      '偏转电场边缘处存在边缘效应，实际场强并非处处等于 U₂/d；本仿真忽略边缘效应，极板长度远大于板距时近似成立。',
      '实际极板间距 d 的测量误差、极板不严格平行、电子束未严格沿中线射入，都会使侧移和偏转角偏离理论公式。',
      '电子速度较大时需考虑相对论效应；本仿真取 v₀≪c（默认约 0.044c），用经典力学处理，若 U₁ 很高则公式需修正。',
      '忽略重力、电子束自身空间电荷效应以及荧光屏材料的影响；实际示波管中这些因素会造成亮斑畸变或偏移。'
    ],
    notes: [
      '本仿真固定板距 d=2.0 cm（不可调），U₁ 取 200–1000 V、U₂ 取 0–120 V、L 取 4–12 cm；取 e=1.60×10⁻¹⁹ C、m=9.11×10⁻³¹ kg，忽略相对论效应、重力与边缘效应。',
      '当按公式算出的 y≥d/2（即 y≥1.00 cm）时，电子在极板间就打到极板，实际不能穿出，轨迹在极板处终止；此时界面提示“未穿出”，y、tanθ 仅为公式外推值。',
      '改变参数时应先观察 y 是否小于 d/2；若电子打在极板上，应减小 U₂、增大 U₁ 或减小 L 后再测量，示波管中还需保证电子束沿极板中线入射。'
    ],
    thinking: [
      { q: '电子经 U₁ 加速后进入偏转电场，若 U₁ 加倍、U₂ 和 L 不变，y 和 tanθ 各怎样变化？', a: 'v₀=√(2eU₁/m) 变为原来的 √2 倍；y=U₂L²/(4dU₁) 与 U₁ 成反比，变为原来的 1/2；tanθ=U₂L/(2dU₁) 也变为原来的 1/2。电子在板间运动时间 t=L/v₀ 变为原来的 1/√2 倍。' },
      { q: '若电子离开偏转电场时 y=d/2，此时 U₁、U₂、L、d 满足什么关系？电子还能穿出吗？', a: '由 y=U₂L²/(4dU₁)=d/2 得 U₂=2d²U₁/L²；此时电子恰好擦着极板边缘飞出（临界状态）。若再增大 U₂ 或减小 U₁，则 y>d/2，电子将打在极板上不能穿出。' },
      { q: '为什么示波管中电子离开偏转电场后做匀速直线运动？其速度反向延长线有什么特点？', a: '离开电场后电子不再受电场力（忽略重力），做匀速直线运动；将出射速度反向延长，交于偏转电场中线的中点（L/2 处），因此可把偏转看成从极板中点沿直线射出，荧光屏上的总偏移量可按相似三角形计算。' }
    ],
    mount: function (root, api) {
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="电子经加速电场后进入偏转极板并打在荧光屏上的示波管示意图">',
        '      <rect x="0" y="0" width="640" height="300" rx="10" fill="#f7fcff"></rect>',
        '      <text x="20" y="24" font-size="12" font-weight="800" fill="#0e5a86">示波管原理：加速 → 偏转 → 荧光屏</text>',
        '      <text x="580" y="24" text-anchor="end" font-size="11" font-weight="700" fill="#0e5a86">y = U₂L² / (4dU₁)</text>',
        '      <text x="580" y="42" text-anchor="end" font-size="10.5" fill="#0e5a86">tanθ = U₂L / (2dU₁)</text>',
        '      <text x="20" y="44" font-size="10.5" font-weight="700" fill="#73521e">板距 d = 2.0 cm（固定）</text>',
        '      <line x1="600" y1="12" x2="600" y2="286" stroke="#168f7a" stroke-width="8" stroke-linecap="round"></line>',
        '      <line x1="600" y1="14" x2="600" y2="284" stroke="#9fe0d2" stroke-width="2.4" stroke-linecap="round"></line>',
        '      <text x="600" y="297" text-anchor="middle" font-size="10" fill="#168f7a">荧光屏</text>',
        '      <g data-t13-scene></g>',
        '      <g data-t13-dot><circle r="8" fill="rgba(255,193,94,0.25)"></circle><circle r="3.6" fill="#ffc15e" stroke="#b87316" stroke-width="1"></circle></g>',
        '    </svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t13-u1">加速电压 U₁</label><span class="lab-control-value" data-t13-val="u1">500 V</span></div>',
        '        <input type="range" class="lab-slider" id="t13-u1" data-lab-control="U1" min="200" max="1000" step="20" value="500">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t13-u2">偏转电压 U₂（上极板为正）</label><span class="lab-control-value" data-t13-val="u2">40 V</span></div>',
        '        <input type="range" class="lab-slider" id="t13-u2" data-lab-control="U2" min="0" max="120" step="5" value="40">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t13-l">偏转极板长度 L</label><span class="lab-control-value" data-t13-val="l">8.0 cm</span></div>',
        '        <input type="range" class="lab-slider" id="t13-l" data-lab-control="L" min="4" max="12" step="0.5" value="8">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><span>电子束动画</span><span class="lab-control-value" data-t13-run-state>运行中</span></div>',
        '        <button type="button" class="lab-btn lab-btn-ghost" data-t13-run>暂停电子束</button>',
        '      </div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>加速后速度 v₀</small><b data-lab-output="v0">1.325</b><span>×10⁷ m/s</span></div>',
        '      <div class="lab-readout"><small>偏转距离 y</small><b data-lab-output="y">0.640</b><span>cm</span></div>',
        '      <div class="lab-readout"><small>偏转角正切 tanθ</small><b data-lab-output="tan">0.160</b><span>无量纲</span></div>',
        '      <div class="lab-readout"><small>偏转角 θ</small><b data-lab-output="theta">9.09</b><span>°</span></div>',
        '    </div>',
        '    <p class="lab-note">板距 d = 2.0 cm（固定）；取 e=1.60×10⁻¹⁹ C、m=9.11×10⁻³¹ kg。按 y=U₂L²/(4dU₁)、tanθ=U₂L/(2dU₁) 计算；当 y≥d/2=1.00 cm 时电子打在极板上，界面提示“未穿出”，此时 y、tanθ 为公式外推值，仅用于判断临界条件。</p>',
        '  </div>',
        '</div>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap">',
        '  <table class="lab-data-table">',
        '    <thead><tr><th>U₁ / V</th><th>U₂ / V</th><th>L / cm</th><th>v₀ / (×10⁷ m/s)</th><th>y / cm</th><th>tanθ</th><th>θ / °</th><th>是否穿出</th></tr></thead>',
        '    <tbody data-lab-records></tbody>',
        '  </table>',
        '</div>'
      ].join('\n');

      var q = function (sel) { return root.querySelector(sel); };
      var scene = q('[data-t13-scene]');
      var dot = q('[data-t13-dot]');
      var runBtn = q('[data-t13-run]');
      var runState = q('[data-t13-run-state]');
      var tbody = q('[data-lab-records]');
      var hint = q('[data-lab-record-hint]');
      var outV0 = q('[data-lab-output="v0"]');
      var outY = q('[data-lab-output="y"]');
      var outTan = q('[data-lab-output="tan"]');
      var outTheta = q('[data-lab-output="theta"]');
      var valU1 = q('[data-t13-val="u1"]');
      var valU2 = q('[data-t13-val="u2"]');
      var valL = q('[data-t13-val="l"]');

      var reduced = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();
      var state = { phase: reduced ? 0.72 : 0, running: !reduced, last: null, d: null, dotEnd: 600 };

      function px(v) { return Math.round(v * 10) / 10; }

      function read() {
        var U1 = parseFloat(q('[data-lab-control="U1"]').value);
        var U2 = parseFloat(q('[data-lab-control="U2"]').value);
        var Lcm = parseFloat(q('[data-lab-control="L"]').value);
        var d = D_PLATE_CM;
        var v0 = Math.sqrt(2 * E_CHARGE * U1 / M_ELECTRON);
        var y = U2 * Lcm * Lcm / (4 * d * U1);
        var tan = U2 * Lcm / (2 * d * U1);
        var theta = Math.atan(tan) * 180 / Math.PI;
        return { U1: U1, U2: U2, Lcm: Lcm, v0: v0, y: y, tan: tan, theta: theta, hit: y >= d / 2 - 1e-9 };
      }

      function dotPos(x, d) {
        var x0 = 190, yAxis = 195;
        var xexit = x0 + d.Lcm * 20;
        if (x <= x0) return { x: x, y: yAxis };
        if (x <= xexit) {
          var u = (x - x0) / (xexit - x0);
          return { x: x, y: yAxis - 20 * Math.min(d.y, 1) * u * u };
        }
        return { x: x, y: yAxis - 20 * d.y - d.tan * (x - xexit) };
      }

      function updateDot() {
        if (!state.d) return;
        var x = 88 + Math.min(1, state.phase) * (state.dotEnd - 88);
        var pos = dotPos(x, state.d);
        dot.setAttribute('transform', 'translate(' + px(pos.x) + ' ' + px(pos.y) + ')');
      }

      function syncRun() {
        runBtn.textContent = state.running ? '暂停电子束' : '继续电子束';
        runState.textContent = state.running ? '运行中' : '已暂停';
      }

      function sceneSvg(d) {
        var x0 = 190, xexit = x0 + d.Lcm * 20, yAxis = 195;
        var s = [];
        s.push('<line x1="88" y1="195" x2="600" y2="195" stroke="#b9d4e4" stroke-width="1" stroke-dasharray="4 5"></line>');
        // 电子枪
        s.push('<line x1="36" y1="182" x2="36" y2="208" stroke="#c5443d" stroke-width="4.5" stroke-linecap="round"></line>');
        s.push('<line x1="76" y1="173" x2="76" y2="188" stroke="#0e5a86" stroke-width="4.5" stroke-linecap="round"></line>');
        s.push('<line x1="76" y1="202" x2="76" y2="217" stroke="#0e5a86" stroke-width="4.5" stroke-linecap="round"></line>');
        s.push('<text x="36" y="173" text-anchor="middle" font-size="11" font-weight="800" fill="#c5443d">−</text>');
        s.push('<text x="76" y="166" text-anchor="middle" font-size="12" font-weight="800" fill="#c5443d">＋</text>');
        // 偏转极板
        s.push('<line x1="' + x0 + '" y1="175" x2="' + px(xexit) + '" y2="175" stroke="#0e5a86" stroke-width="5" stroke-linecap="round"></line>');
        s.push('<line x1="' + x0 + '" y1="215" x2="' + px(xexit) + '" y2="215" stroke="#0e5a86" stroke-width="5" stroke-linecap="round"></line>');
        if (d.U2 > 0) {
          s.push('<text x="' + (x0 - 9) + '" y="172" text-anchor="end" font-size="12" font-weight="800" fill="#c5443d">＋</text>');
          s.push('<text x="' + (x0 - 9) + '" y="224" text-anchor="end" font-size="14" font-weight="800" fill="#0e5a86">−</text>');
        }
        s.push('<text x="150" y="150" text-anchor="middle" font-size="10.3" font-weight="700" fill="#0e5a86">U₂ = ' + api.fmt(d.U2, 0) + ' V</text>');
        // 板长 L 标注
        s.push('<line x1="' + x0 + '" y1="232" x2="' + px(xexit) + '" y2="232" stroke="#527185" stroke-width="1.1"></line>');
        s.push('<line x1="' + x0 + '" y1="226" x2="' + x0 + '" y2="238" stroke="#527185" stroke-width="1.1"></line>');
        s.push('<line x1="' + px(xexit) + '" y1="226" x2="' + px(xexit) + '" y2="238" stroke="#527185" stroke-width="1.1"></line>');
        s.push('<text x="' + px((x0 + xexit) / 2) + '" y="248" text-anchor="middle" font-size="10.3" font-weight="700" fill="#527185">L = ' + api.fmt(d.Lcm, 1) + ' cm</text>');
        // 轨迹
        var uEnd = 1;
        if (d.hit) uEnd = Math.min(1, Math.sqrt(1 / Math.max(d.y, 1e-9)));
        var pts = [];
        var N = 20, k;
        for (k = 0; k <= N; k++) {
          var u = uEnd * k / N;
          pts.push(px(x0 + u * (xexit - x0)) + ',' + px(yAxis - 20 * Math.min(d.y, 1) * u * u));
        }
        var exitY = yAxis - 20 * Math.min(d.y, 1);
        var screenY = exitY - d.tan * (600 - xexit);
        if (!d.hit) pts.push('600,' + px(screenY));
        s.push('<path d="M' + pts.join(' L') + '" fill="none" stroke="' + (d.hit ? '#c5443d' : '#1f8bc4') + '" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"></path>');
        if (!d.hit) {
          s.push('<circle cx="597" cy="' + px(screenY) + '" r="10" fill="rgba(255,179,71,0.25)"></circle>');
          s.push('<circle cx="597" cy="' + px(screenY) + '" r="5" fill="#ffb347" stroke="#ffffff" stroke-width="1.4"></circle>');
          if (d.y > 0.005) {
            s.push('<line x1="' + px(xexit) + '" y1="' + yAxis + '" x2="' + px(xexit) + '" y2="' + px(exitY) + '" stroke="#d68a1f" stroke-width="1.2" stroke-dasharray="3 3"></line>');
            s.push('<text x="' + px(xexit + 7) + '" y="' + px((yAxis + exitY) / 2 + 4) + '" font-size="10.3" font-weight="700" fill="#b06a12" paint-order="stroke" stroke="#f7fcff" stroke-width="3.5">y = ' + api.fmt(d.y, 3) + ' cm</text>');
          }
          if (d.tan > 0.004) {
            var th = Math.atan(d.tan);
            s.push('<line x1="' + px(xexit) + '" y1="' + px(exitY) + '" x2="' + px(xexit + 40) + '" y2="' + px(exitY) + '" stroke="#73521e" stroke-width="1" stroke-dasharray="3 3"></line>');
            s.push('<path d="M' + px(xexit + 24) + ',' + px(exitY) + ' A24,24 0 0 0 ' + px(xexit + 24 * Math.cos(th)) + ',' + px(exitY - 24 * Math.sin(th)) + '" fill="none" stroke="#73521e" stroke-width="1.2"></path>');
            s.push('<text x="' + px(xexit + 30) + '" y="' + px(exitY - 7) + '" font-size="10.2" font-weight="700" fill="#73521e" paint-order="stroke" stroke="#f7fcff" stroke-width="3.5">θ = ' + api.fmt(d.theta, 2) + '°</text>');
          }
        } else {
          var xHit = x0 + uEnd * (xexit - x0);
          s.push('<circle cx="' + px(xHit) + '" cy="175" r="8" fill="rgba(197,68,61,0.22)"></circle>');
          s.push('<circle cx="' + px(xHit) + '" cy="175" r="4.5" fill="#c5443d" stroke="#ffffff" stroke-width="1.4"></circle>');
          s.push('<text x="' + px(xHit) + '" y="158" text-anchor="middle" font-size="10.3" font-weight="700" fill="#c5443d" paint-order="stroke" stroke="#f7fcff" stroke-width="3.5">打在极板上</text>');
        }
        // 状态提示
        var statusText = d.hit ? '电子打在极板上（y ≥ d/2），未穿出' : '电子穿出偏转电场，打在荧光屏上';
        var statusFill = d.hit ? '#fff1ef' : '#e9f9f4';
        var statusStroke = d.hit ? '#c5443d' : '#168f7a';
        var statusColor = d.hit ? '#a53a34' : '#12735f';
        s.push('<rect x="170" y="62" width="280" height="24" rx="12" fill="' + statusFill + '" stroke="' + statusStroke + '" stroke-opacity="0.4"></rect>');
        s.push('<text x="310" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + statusColor + '">' + statusText + '</text>');
        // 电子枪标注
        s.push('<text x="20" y="270" font-size="10.3" font-weight="700" fill="#0e5a86">电子枪：加速电压 U₁ = ' + api.fmt(d.U1, 0) + ' V</text>');
        s.push('<text x="20" y="288" font-size="9.5" fill="#6b8496">电子经 U₁ 加速后沿中线射入偏转电场</text>');
        return s.join('');
      }

      function render() {
        var d = read();
        valU1.textContent = api.fmt(d.U1, 0) + ' V';
        valU2.textContent = api.fmt(d.U2, 0) + ' V';
        valL.textContent = api.fmt(d.Lcm, 1) + ' cm';
        outV0.textContent = api.fmt(d.v0 / 1e7, 3);
        outY.textContent = api.fmt(d.y, 3);
        outTan.textContent = api.fmt(d.tan, 3);
        outTheta.textContent = api.fmt(d.theta, 2);
        state.d = d;
        state.dotEnd = d.hit ? (190 + Math.sqrt(1 / Math.max(d.y, 1e-9)) * d.Lcm * 20) : 600;
        scene.innerHTML = sceneSvg(d);
        syncRun();
        updateDot();
      }

      var ranges = root.querySelectorAll('input[type="range"]');
      for (var i = 0; i < ranges.length; i++) ranges[i].addEventListener('input', render);
      runBtn.addEventListener('click', function () {
        state.running = !state.running;
        state.last = null;
        syncRun();
      });

      function updateHint() { hint.textContent = '已记录 ' + tbody.children.length + ' 组'; }

      q('[data-lab-action="record"]').addEventListener('click', function () {
        var d = read();
        tbody.insertAdjacentHTML('beforeend',
          '<tr><td>' + api.fmt(d.U1, 0) + '</td><td>' + api.fmt(d.U2, 0) + '</td><td>' + api.fmt(d.Lcm, 1) + '</td><td>' + api.fmt(d.v0 / 1e7, 3) + '</td><td>' + api.fmt(d.y, 3) + '</td><td>' + api.fmt(d.tan, 3) + '</td><td>' + api.fmt(d.theta, 2) + '</td><td>' + (d.hit ? '未穿出' : '穿出') + '</td></tr>');
        updateHint();
      });
      q('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        updateHint();
      });

      function tick(ms) {
        if (state.last == null) state.last = ms;
        var dt = (ms - state.last) / 1000;
        state.last = ms;
        if (dt > 0.1) dt = 0.1;
        if (dt < 0) dt = 0;
        if (state.running) {
          state.phase += dt * 0.42;
          if (state.phase > 1.1) state.phase = 0;
          updateDot();
        }
        return true;
      }

      render();
      updateHint();
      if (api && typeof api.raf === 'function') api.raf(tick);
    }

  }, {

    /* ================================================================== *
     * T14 测定电源的电动势和内阻
     * ================================================================== */
    id: 'T14-lab',
    topicId: 'T14',
    title: '测定电源的电动势和内阻',
    type: '教材实验',
    tagline: '调节电阻箱 R 改变外电路，记录多组电流 I 与路端电压 U，用 U–I 图线求出电动势 E 和内阻 r。',
    aim: '理解闭合电路欧姆定律 U=E−Ir 与 U–I 图像的意义，学会用伏安法测量电源的电动势和内阻，能由 U–I 图线的纵截距和斜率求出 E 和 r，并分析实验的系统误差。',
    equipment: [
      '电源（电动势 E 可调 1.0–6.0 V，内阻 r 可调 0.2–3.0 Ω）',
      '电压表（0–3 V / 0–15 V 量程）',
      '电流表（0–0.6 A / 0–3 A 量程）',
      '电阻箱或滑动变阻器（可调外电阻 R，1.0–20.0 Ω）',
      '开关 S、导线若干'
    ],
    principle: '闭合电路欧姆定律：I=E/(R+r)，路端电压 U=IR=E−Ir。\n\n在伏安法电路中，电源（电动势 E、内阻 r）、开关 S、电流表 A、电阻箱 R 串联，电压表 V 并联在外电阻 R 两端。本仿真中电流表、电压表均为理想电表（电流表内阻为零、电压表内阻无穷大），忽略导线电阻与接触电阻。改变电阻箱 R 的阻值，读出电流表示数 I 和电压表示数 U，得到多组 (I, U) 数据。以 I 为横轴、U 为纵轴描点，由 U=E−Ir 可知 U–I 图线是一条斜率为负的直线：纵轴截距等于电源电动势 E，斜率的绝对值等于电源内阻 r；图线与横轴交点（U=0）对应的电流为短路电流 I_短=E/r。\n\n本仿真中 E、r、R 可调，按 I=E/(R+r)、U=ER/(R+r)=E−Ir 实时计算。R 增大时 I 减小、U 增大，工作点沿 U–I 直线向纵轴截距靠近；R 减小时 I 增大、U 减小，工作点向右下方移动。实验中应改变 R 测多组数据，且电流不宜过大、通电时间不宜过长，以免电池内阻变化或电极极化。',
    steps: [
      '按电路图连接器材：电源、开关 S、电流表 A、电阻箱 R 串联，电压表 V 并联在电阻箱 R 两端；闭合开关前将电阻箱调至较大阻值，滑动变阻器滑片置于使接入电阻最大的位置。',
      '检查电表量程与正负接线柱：电流表串联接入并选合适量程，电压表并联在 R 两端；本仿真 E、r、R 已知可调且电表理想。',
      '闭合开关 S，调节电阻箱 R（如依次取 20.0、15.0、10.0、7.0、5.0、3.0、2.0、1.0 Ω），待示数稳定后记录电流 I 和路端电压 U，填入表格。',
      '根据 U=E−Ir 验证每组数据：计算 Ir 与 U+Ir，检查 U+Ir 是否等于 E；观察 R 减小时 I 增大、U 减小的现象。',
      '以 I 为横轴、U 为纵轴建立坐标系，描出各组 (I, U) 数据点，用直尺作出拟合直线，使点均匀分布在直线两侧；注意纵轴不从零开始时不要误读截距。',
      '读出图线纵轴截距作为电动势 E，求出图线斜率的绝对值作为内阻 r；也可取图线上相距较远的两点由 r=|ΔU/ΔI| 计算，并将结果与设定值比较，分析误差来源。'
    ],
    dataProcessing: '记录 E、r、R、I、U、Ir、U+Ir、P。由 I=E/(R+r)、U=IR=E−Ir 计算各量；以 I 为横轴、U 为纵轴描点，拟合直线 U=E−Ir：纵轴截距 b=E，斜率 k=−r，即 r=|ΔU/ΔI|。例如取图线上相距较远的两点 (I₁,U₁)、(I₂,U₂)，由 U₁=E−I₁r、U₂=E−I₂r 得 r=(U₁−U₂)/(I₂−I₁)（I₂>I₁），E=U₁+I₁r。短路电流 I_短=E/r，对应图线与横轴的交点。本仿真可把拟合得到的 E、r 与所设 E、r 比较，若设定 R 变化范围足够大且读数准确，截距与斜率应与设定值一致。数据处理时注意：坐标轴单位与标度统一；若纵轴起点不是 0，图线与纵轴交点的纵坐标并不等于电动势 E，应读取交点坐标或延长图线至 I=0；本仿真坐标轴从 0 起标度。',
    conclusion: '闭合电路中路端电压与电流的关系为 U=E−Ir。改变外电阻 R 得到多组 (I,U) 数据，U–I 图线是一条向下倾斜的直线，纵轴截距等于电源电动势 E，斜率的绝对值等于电源内阻 r，即 E=U+Ir、r=|ΔU/ΔI|。当 R 增大时，I 减小、U 增大，工作点向纵轴截距靠近；当 R 减小时，I 增大、U 减小；当 R→0 时 U→0，I→E/r（短路电流）。用图像法处理数据能减小偶然误差。',
    errors: [
      '电压表分流：实际电压表内阻并非无穷大，会分走一部分电流，使电流表读数小于通过电源的真实电流，测得的 E 和 r 均偏小；本仿真按理想电压表处理。',
      '电流表分压：实际电流表内阻不为零，会分去一部分电压，使电压表读数小于路端电压；本仿真按理想电流表处理。',
      '电池内阻随使用时间、温度和放电电流变化，大电流放电时内阻增大、电动势略降，且长期通电会产生极化现象。',
      '读数与作图误差：电表估读、坐标标度选择不当、描点不准、纵轴起点非零时误读截距，都会导致 E、r 测量偏差；应改变 R 测多组数据、用图像法并取相距较远的点求斜率。'
    ],
    notes: [
      '本仿真取理想电流表与理想电压表，忽略导线电阻与接触电阻；E 可在 1.0–6.0 V、r 可在 0.2–3.0 Ω、R 可在 1.0–20.0 Ω 范围调节，电压表读数即路端电压 U=E−Ir。',
      '实验中应选择合适量程并注意电流表串联、电压表并联及正负接线柱；改变 R 时动作要快，读完数据及时断开开关，避免电池长时间大电流放电。',
      '作 U–I 图时纵轴截距为 E、斜率的绝对值为 r；若图线纵轴起点不是 0，不能直接把图线与纵轴交点的坐标读作电动势，应读取坐标值或外推至 I=0。本仿真坐标轴从 0 开始。'
    ],
    thinking: [
      { q: '在 U–I 图像中，为什么纵轴截距等于电动势 E、斜率的绝对值等于内阻 r？', a: '由 U=E−Ir 可知 U 是 I 的一次函数，图线为直线；当 I=0 时 U=E，所以纵轴截距为 E；斜率 k=−r，故斜率绝对值为 r，且 r 越大图线越陡。' },
      { q: '若电压表内阻不是无穷大，用该电路测得的 E 和 r 与真实值相比偏大还是偏小？', a: '电压表分流使电流表读数 I 偏小，同一 U 下对应通过电源的真实电流更大；图线的斜率绝对值与纵轴截距均偏小，故测得 E、r 均偏小（测量值小于真实值）。' },
      { q: '实验中为什么不能把电阻箱 R 调到 0 长时间通电？', a: 'R=0 时电路短路，电流 I=E/r 很大，电池内阻分压大、发热严重，极易损坏电源和电流表，且大电流放电使内阻变化、电动势下降，因此只能在短时间内以较小电流测量。' }
    ],
    mount: function (root, api) {
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="伏安法测电源电动势和内阻的电路图与U-I图像">',
        '      <rect x="0" y="0" width="640" height="300" rx="10" fill="#f7fcff"></rect>',
        '      <text x="24" y="26" font-size="12" font-weight="800" fill="#0e5a86">伏安法测电源电动势和内阻</text>',
        '      <g data-t14-circuit></g>',
        '      <g data-t14-graph></g>',
        '    </svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t14-E">电源电动势 E</label><span class="lab-control-value" data-t14-val="E">3.0 V</span></div>',
        '        <input type="range" class="lab-slider" id="t14-E" data-lab-control="E" min="1" max="6" step="0.1" value="3">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t14-r">电源内阻 r</label><span class="lab-control-value" data-t14-val="r">1.00 Ω</span></div>',
        '        <input type="range" class="lab-slider" id="t14-r" data-lab-control="r" min="0.2" max="3" step="0.1" value="1">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t14-R">电阻箱阻值 R</label><span class="lab-control-value" data-t14-val="R">5.0 Ω</span></div>',
        '        <input type="range" class="lab-slider" id="t14-R" data-lab-control="R" min="1" max="20" step="0.5" value="5">',
        '      </div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>电流 I</small><b data-lab-output="I">0.500</b><span>A</span></div>',
        '      <div class="lab-readout"><small>路端电压 U</small><b data-lab-output="U">2.500</b><span>V</span></div>',
        '      <div class="lab-readout"><small>内电压 Ir</small><b data-lab-output="Ir">0.500</b><span>V</span></div>',
        '      <div class="lab-readout"><small>外电路功率 P</small><b data-lab-output="P">1.250</b><span>W</span></div>',
        '    </div>',
        '    <p class="lab-note">电流表、电压表均为理想电表，忽略导线电阻；I=E/(R+r)，U=IR=E−Ir。R 增大时 I 减小、U 增大；R→0 时 U→0、I→E/r（短路电流）。U–I 图线纵截距为 E、斜率绝对值为 r；本图坐标轴从 0 开始。</p>',
        '  </div>',
        '</div>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap">',
        '  <table class="lab-data-table">',
        '    <thead><tr><th>E / V</th><th>r / Ω</th><th>R / Ω</th><th>I / A</th><th>U / V</th><th>Ir / V</th><th>U+Ir / V</th><th>P / W</th></tr></thead>',
        '    <tbody data-lab-records></tbody>',
        '  </table>',
        '</div>'
      ].join('\n');

      var q = function (sel) { return root.querySelector(sel); };
      var circuit = q('[data-t14-circuit]');
      var graph = q('[data-t14-graph]');
      var tbody = q('[data-lab-records]');
      var hint = q('[data-lab-record-hint]');
      var outI = q('[data-lab-output="I"]');
      var outU = q('[data-lab-output="U"]');
      var outIr = q('[data-lab-output="Ir"]');
      var outP = q('[data-lab-output="P"]');
      var valE = q('[data-t14-val="E"]');
      var valRr = q('[data-t14-val="r"]');
      var valR = q('[data-t14-val="R"]');

      function read() {
        var E = parseFloat(q('[data-lab-control="E"]').value);
        var r = parseFloat(q('[data-lab-control="r"]').value);
        var R = parseFloat(q('[data-lab-control="R"]').value);
        var I = E / (R + r);
        var U = I * R;
        var Ir = I * r;
        return { E: E, r: r, R: R, I: I, U: U, Ir: Ir, P: U * I };
      }

      function circuitSvg(d) {
        var s = [];
        // 导线
        s.push('<path d="M40,74 H66 M106,74 H127 M153,74 H268 M268,74 V132 M268,160 V236 M40,74 V236 M40,236 H84 M97,236 H132 M162,236 H268 M214,74 V136 M214,164 V236" fill="none" stroke="#10344a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>');
        // 开关 S（闭合）
        s.push('<line x1="66" y1="74" x2="104" y2="74" stroke="#0e5a86" stroke-width="2.8" stroke-linecap="round"></line>');
        s.push('<circle cx="66" cy="74" r="2.8" fill="#10344a"></circle><circle cx="106" cy="74" r="2.8" fill="#10344a"></circle>');
        s.push('<text x="86" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#527185">S（闭合）</text>');
        // 电流表 A
        s.push('<circle cx="140" cy="74" r="13" fill="#ffffff" stroke="#0e5a86" stroke-width="2.2"></circle>');
        s.push('<text x="140" y="78.5" text-anchor="middle" font-size="13" font-weight="800" fill="#0e5a86">A</text>');
        // 电流标注与方向箭头
        s.push('<text x="182" y="54" text-anchor="middle" font-size="10.3" font-weight="700" fill="#b06a12">I = ' + api.fmt(d.I, 3) + ' A</text>');
        s.push('<line x1="164" y1="64" x2="192" y2="64" stroke="#d68a1f" stroke-width="2" stroke-linecap="round"></line>');
        s.push('<polygon points="192,59.5 201,64 192,68.5" fill="#d68a1f"></polygon>');
        // 电压表 V（并联在 R 两端）
        s.push('<circle cx="214" cy="150" r="14" fill="#ffffff" stroke="#0e5a86" stroke-width="2.2"></circle>');
        s.push('<text x="214" y="154.5" text-anchor="middle" font-size="13" font-weight="800" fill="#0e5a86">V</text>');
        s.push('<text x="214" y="266" text-anchor="middle" font-size="10.4" font-weight="700" fill="#168f7a">U = ' + api.fmt(d.U, 3) + ' V</text>');
        s.push('<text x="214" y="282" text-anchor="middle" font-size="9" fill="#6b8496">电压表读数（路端电压）</text>');
        // 电阻箱 R
        s.push('<rect x="256" y="132" width="24" height="28" rx="3" fill="#ffffff" stroke="#0e5a86" stroke-width="2.2"></rect>');
        s.push('<text x="286" y="147" font-size="10.6" font-weight="700" fill="#0e5a86">R = ' + api.fmt(d.R, 1) + ' Ω</text>');
        s.push('<text x="286" y="161" font-size="9" fill="#6b8496">电阻箱（可调）</text>');
        // 电源 E 与内阻 r
        s.push('<line x1="84" y1="220" x2="84" y2="252" stroke="#0e5a86" stroke-width="2.4" stroke-linecap="round"></line>');
        s.push('<line x1="97" y1="227" x2="97" y2="245" stroke="#0e5a86" stroke-width="4.6" stroke-linecap="round"></line>');
        s.push('<rect x="132" y="229" width="30" height="14" rx="3" fill="#ffffff" stroke="#0e5a86" stroke-width="2.2"></rect>');
        s.push('<text x="147" y="222" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e5a86">r = ' + api.fmt(d.r, 2) + ' Ω</text>');
        s.push('<text x="90" y="266" text-anchor="middle" font-size="10.6" font-weight="700" fill="#0e5a86">E = ' + api.fmt(d.E, 2) + ' V</text>');
        s.push('<text x="90" y="282" text-anchor="middle" font-size="9" fill="#6b8496">电源（E，r）</text>');
        s.push('<text x="147" y="282" text-anchor="middle" font-size="9" fill="#6b8496">内阻 r</text>');
        return s.join('');
      }

      function axisStep(max) {
        var cands = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10, 20, 25, 50];
        for (var i = 0; i < cands.length; i++) {
          var n = Math.floor(max / cands[i] + 1e-7);
          if (n >= 3 && n <= 6) return cands[i];
        }
        return 50;
      }
      function tickDec(step) {
        if (Math.abs(step - Math.round(step)) < 1e-9) return 0;
        if (Math.abs(step * 10 - Math.round(step * 10)) < 1e-9) return 1;
        return 2;
      }

      function graphSvg(d) {
        var ox = 400, oy = 240, gw = 210, gh = 180;
        var Imax = niceCeil(d.E / d.r, [0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]);
        var Umax = niceCeil(d.E, [1, 1.5, 2, 2.5, 3, 4, 5, 6]);
        var iStep = axisStep(Imax), uStep = axisStep(Umax);
        var iDec = tickDec(iStep), uDec = tickDec(uStep);
        var s = [];
        s.push('<text x="505" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0e5a86">U–I 图像</text>');
        s.push('<text x="612" y="42" text-anchor="end" font-size="10.2" font-weight="700" fill="#0e5a86">U = E − I r</text>');
        s.push('<text x="612" y="56" text-anchor="end" font-size="9.3" fill="#527185">纵截距 E，斜率绝对值 r</text>');
        s.push('<text x="612" y="70" text-anchor="end" font-size="9.2" fill="#b06a12">橙点：当前工作点 (I, U)</text>');
        var iv, uv, gx, gy;
        for (iv = iStep; iv <= Imax + 1e-9; iv += iStep) {
          gx = ox + gw * iv / Imax;
          s.push('<line x1="' + gx + '" y1="' + (oy - gh) + '" x2="' + gx + '" y2="' + oy + '" stroke="#d7e8f3" stroke-width="1"></line>');
          s.push('<text x="' + gx + '" y="' + (oy + 15) + '" text-anchor="middle" font-size="9.5" fill="#527185">' + iv.toFixed(iDec) + '</text>');
        }
        for (uv = uStep; uv <= Umax + 1e-9; uv += uStep) {
          gy = oy - gh * uv / Umax;
          s.push('<line x1="' + ox + '" y1="' + gy + '" x2="' + (ox + gw) + '" y2="' + gy + '" stroke="#d7e8f3" stroke-width="1"></line>');
          s.push('<text x="' + (ox - 7) + '" y="' + (gy + 3.3) + '" text-anchor="end" font-size="9.5" fill="#527185">' + uv.toFixed(uDec) + '</text>');
        }
        // 坐标轴
        s.push('<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + gw + 10) + '" y2="' + oy + '" stroke="#527185" stroke-width="1.6"></line>');
        s.push('<polygon points="' + (ox + gw + 10) + ',' + (oy - 4) + ' ' + (ox + gw + 18) + ',' + oy + ' ' + (ox + gw + 10) + ',' + (oy + 4) + '" fill="#527185"></polygon>');
        s.push('<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="' + (oy - gh - 10) + '" stroke="#527185" stroke-width="1.6"></line>');
        s.push('<polygon points="' + (ox - 4) + ',' + (oy - gh - 10) + ' ' + ox + ',' + (oy - gh - 18) + ' ' + (ox + 4) + ',' + (oy - gh - 10) + '" fill="#527185"></polygon>');
        s.push('<text x="' + (ox - 10) + '" y="' + (oy - gh - 11) + '" text-anchor="end" font-size="9.8" font-weight="700" fill="#527185">U / V</text>');
        s.push('<text x="' + (ox + gw + 10) + '" y="' + (oy + 30) + '" text-anchor="end" font-size="9.8" font-weight="700" fill="#527185">I / A</text>');
        // U–I 图线
        var yE = oy - gh * d.E / Umax;
        var Isc = d.E / d.r;
        var xEnd = ox + gw * Math.min(Isc, Imax) / Imax;
        s.push('<line x1="' + ox + '" y1="' + yE + '" x2="' + xEnd + '" y2="' + oy + '" stroke="#1f8bc4" stroke-width="2.8" stroke-linecap="round"></line>');
        s.push('<circle cx="' + ox + '" cy="' + yE + '" r="3.8" fill="#ffffff" stroke="#168f7a" stroke-width="2"></circle>');
        s.push('<text x="' + (ox + 8) + '" y="' + (yE - 7) + '" font-size="9.5" font-weight="700" fill="#168f7a">E</text>');
        // 工作点及其投影
        var px = ox + gw * d.I / Imax;
        var py = oy - gh * d.U / Umax;
        s.push('<line x1="' + ox + '" y1="' + py + '" x2="' + px + '" y2="' + py + '" stroke="#d68a1f" stroke-width="1.1" stroke-dasharray="3 3"></line>');
        s.push('<line x1="' + px + '" y1="' + oy + '" x2="' + px + '" y2="' + py + '" stroke="#d68a1f" stroke-width="1.1" stroke-dasharray="3 3"></line>');
        s.push('<circle cx="' + px + '" cy="' + py + '" r="5.6" fill="#ffb347" stroke="#ffffff" stroke-width="1.8"></circle>');
        return s.join('');
      }

      function render() {
        var d = read();
        valE.textContent = api.fmt(d.E, 1) + ' V';
        valRr.textContent = api.fmt(d.r, 2) + ' Ω';
        valR.textContent = api.fmt(d.R, 1) + ' Ω';
        outI.textContent = api.fmt(d.I, 3);
        outU.textContent = api.fmt(d.U, 3);
        outIr.textContent = api.fmt(d.Ir, 3);
        outP.textContent = api.fmt(d.P, 3);
        circuit.innerHTML = circuitSvg(d);
        graph.innerHTML = graphSvg(d);
      }

      var ranges = root.querySelectorAll('input[type="range"]');
      for (var i = 0; i < ranges.length; i++) ranges[i].addEventListener('input', render);

      function updateHint() { hint.textContent = '已记录 ' + tbody.children.length + ' 组'; }

      q('[data-lab-action="record"]').addEventListener('click', function () {
        var d = read();
        tbody.insertAdjacentHTML('beforeend',
          '<tr><td>' + api.fmt(d.E, 2) + '</td><td>' + api.fmt(d.r, 2) + '</td><td>' + api.fmt(d.R, 1) + '</td><td>' + api.fmt(d.I, 3) + '</td><td>' + api.fmt(d.U, 3) + '</td><td>' + api.fmt(d.Ir, 3) + '</td><td>' + api.fmt(d.U + d.Ir, 3) + '</td><td>' + api.fmt(d.P, 3) + '</td></tr>');
        updateHint();
      });
      q('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        updateHint();
      });

      render();
      updateHint();
    }

  }, {

    /* ================================================================== *
     * T15 探究热敏电阻的温度特性
     * ================================================================== */
    id: 'T15-lab',
    topicId: 'T15',
    title: '探究热敏电阻的温度特性',
    type: '教材实验',
    tagline: '把 NTC 热敏电阻接入电路，改变温度 t 与电源电压 U，测量电阻并绘制 R–t 曲线。',
    aim: '探究 NTC 热敏电阻的阻值随温度变化的规律，理解 R=R₂₅·exp[B(1/T−1/298.15)]（T 用开尔文）的物理意义，学会由 R–t 图线及 ln R–1/T 图线处理数据并求材料常数 B。',
    equipment: [
      'NTC 热敏电阻（R₂₅=10 kΩ，B=3500 K）',
      '恒温水浴（或烧杯、热水、冷水、温度计）',
      '直流电源（U 可调 3.0–12.0 V）',
      '定值电阻 R₀=10 kΩ、毫安表（电流表）、开关 S、导线若干',
      '多用电表（欧姆挡）或伏安法测电阻器材',
      '计算机仿真实验台'
    ],
    principle: 'NTC（负温度系数）热敏电阻由半导体材料制成，温度升高时内部载流子浓度显著增大，电阻明显减小。在常用温度范围内，其阻值与热力学温度 T 的关系可近似表示为 R=R₂₅·exp[B(1/T−1/298.15)]，其中 R₂₅=10 kΩ 为 t=25 °C（T=298.15 K）时的阻值，B=3500 K 为材料常数，T 必须用开尔文，T=t+273.15（t 为摄氏温度）。\n\n由公式可知：T=298.15 K 时指数为 0，R=R₂₅=10 kΩ；T>298.15 K（t>25 °C）时指数为负，R<R₂₅；T 越高，R 越小，且变化是非线性的——低温段阻值随温度变化更剧烈。\n\n测量电路：把 NTC 热敏电阻 R_T 与定值电阻 R₀=10 kΩ、开关 S、电流表串联接到电压为 U 的电源两端（本仿真电表理想、电源内阻不计）。电路电流 I=U/(R_T+R₀)，热敏电阻两端电压 U_T=I·R_T=U·R_T/(R_T+R₀)。温度 t 升高时 R_T 减小，电流 I 增大，U_T 减小，因此可以通过电流或电压变化反映温度变化。\n\n数据处理：记录不同温度 t 下的 R_T，作 R–t 图线可直接看到 NTC 阻值随温度升高而非线性减小；由 ln R=ln R₂₅+B(1/T−1/298.15) 可知 ln R 与 1/T 成线性关系，斜率为 B；也可取两组数据由 B=ln(R₁/R₂)/(1/T₁−1/T₂) 求材料常数（T₁、T₂ 用开尔文）。',
    steps: [
      '将 NTC 热敏电阻与温度计放入盛有适量水的烧杯中，用多用电表欧姆挡（或伏安法）测出 t=25 °C 时的阻值，检查其是否约为 10 kΩ；本仿真直接读取示数。',
      '按电路图连接器材：电源 U、开关 S、电流表、NTC 热敏电阻 R_T、定值电阻 R₀=10 kΩ 串联；闭合开关前将电源电压调至较小值（如 6.0 V）。',
      '改变温度 t（如 0、10、20、25、30、40、50、60、70、80、90、100 °C），每次待热敏电阻与水温达到热平衡后，记录 t、热力学温度 T=t+273.15、R_T、电流 I 与热敏电阻两端电压 U_T。',
      '作 R–t 图线，观察 NTC 热敏电阻的阻值随温度升高而非线性减小的规律；检查 t=25 °C 时 R 是否为 10.00 kΩ。',
      '取两组相距较远的数据，将摄氏温度换算为开尔文，计算 B=ln(R₁/R₂)/(1/T₁−1/T₂)，并与给定 B=3500 K 比较；也可作 ln R–1/T 图线，由斜率求 B。',
      '在 t=25 °C 时改变电源电压 U（3.0–12.0 V），记录电流 I 和 U_T，验证 U_T/U=R_T/(R_T+R₀) 以及 R_T 只由温度决定；解释热敏电阻测温与电路信号转换的原理。'
    ],
    dataProcessing: '记录 t（°C）、T（K）、U（V）、R_T（kΩ）、I（mA）、U_T（V）。换算 T=t+273.15；R_T=R₂₅·exp[B(1/T−1/298.15)]，R₂₅=10 kΩ，B=3500 K；I=U/(R_T+R₀)，U_T=I·R_T，R₀=10 kΩ，U 单位 V、电阻单位 kΩ 时电流单位为 mA。作 R–t 图线，应为随 t 增大而下降的曲线，低温段较陡、高温段较平缓。取 (t₁,R₁)、(t₂,R₂) 换算 T₁、T₂，由 B=ln(R₁/R₂)/(1/T₁−1/T₂) 求材料常数（ln 为自然对数）；或作 ln R–1/T 图线，图线为直线，斜率等于 B，截距为 ln R₂₅−B/298.15。还可计算温度系数 α=(1/R)(dR/dT)=−B/T²，25 °C 时约为 −3.9×10⁻² K⁻¹，即温度每升高 1 K，阻值约减小 3.9%，说明 NTC 热敏电阻对温度变化很灵敏。',
    conclusion: 'NTC 热敏电阻的阻值随温度升高而非线性减小，在 0–100 °C 范围内满足 R=R₂₅·exp[B(1/T−1/298.15)]，其中 R₂₅=10 kΩ、B=3500 K，T 用开尔文（T=t+273.15）。t=25 °C 时 R=10.00 kΩ；t=0 °C 时约 29.28 kΩ；t=100 °C 时约 0.945 kΩ。在 R_T 与 R₀=10 kΩ 串联的电路中，温度升高使 R_T 减小，总电阻减小，电流 I=U/(R_T+R₀) 增大，而热敏电阻两端电压 U_T=U·R_T/(R_T+R₀) 减小；因此可通过电流或电压把温度变化转换为电信号，这是 NTC 热敏电阻测温、控温的基础。作 ln R–1/T 图线为直线，斜率即 B。',
    errors: [
      '自热效应：测量时电流通过热敏电阻会发热，使其温度高于环境温度、阻值偏小；应限制电流（串联 R₀ 限流）、缩短通电时间或在低电压下读数。本仿真忽略自热效应。',
      '热滞后：热敏电阻与温度计、水浴达到热平衡需要时间；读数过早会使二者温度不一致，产生系统误差；应待示数稳定后记录，并搅拌使水温均匀。',
      '公式近似与元件容差：B 值在宽温区内并非严格常数，R₂₅ 和 B 也有一定公差；由两点求 B 时温度间隔太小或读数不准会放大误差，应取相距较远的两点并换算为开尔文。',
      '电路与读数误差：实际电流表、电压表内阻不为零/无穷大，定值电阻 R₀ 有公差，导线与接触电阻在高温低阻区占比增大；本仿真取理想电表与准确 R₀=10 kΩ。',
      '温度换算错误：公式中 T 必须用开尔文，若直接代入摄氏温度会得到错误结果（如 t=0 时 1/T 无意义、1/298.15 对应的是 25 °C 而非 0 °C）。'
    ],
    notes: [
      '本仿真取 R₂₅=10 kΩ、B=3500 K、T=t+273.15 K，t 可在 0–100 °C 调节；电源电压 U 可在 3.0–12.0 V 调节；定值电阻 R₀=10 kΩ 固定，电表理想、忽略自热效应与热滞后。',
      'NTC 表示负温度系数：温度升高，阻值减小；指数中 B(1/T−1/298.15) 在 t>25 °C 时为负，故 R<10 kΩ。不要把 298.15 K 误当作 0 °C；0 °C 对应 273.15 K。',
      '电路中 I=U/(R_T+R₀)（U 用 V、R 用 kΩ 时 I 为 mA），U_T=I·R_T；R₀ 既把阻值变化转换为电流/电压信号，又起限流、减小自热的作用。讨论温度特性时应保持 U 不变，讨论电路转换时可固定 t 改变 U。'
    ],
    thinking: [
      { q: 'NTC 热敏电阻的阻值公式中为什么必须用热力学温度 T 而不能用摄氏温度 t？', a: '公式 R=R₂₅·exp[B(1/T−1/298.15)] 中的 1/T 项来自半导体热激发载流子统计，必须用开尔文；T=t+273.15。1/298.15 对应 t=25 °C，此时指数为 0、R=R₂₅。若把 t 直接代入，t=0 时 1/t 无意义，且 t=25 时 1/25≠1/298.15，结果完全错误。' },
      { q: '温度从 25 °C 升高到 50 °C，热敏电阻阻值变为多少？电路中电流和热敏电阻两端电压如何变化？', a: 'T=323.15 K，R=R₂₅·exp[3500×(1/323.15−1/298.15)]≈4.03 kΩ，明显小于 10 kΩ。若 U、R₀ 不变，总电阻 R_T+R₀ 减小，电流 I=U/(R_T+R₀) 增大；热敏电阻两端电压 U_T=U·R_T/(R_T+R₀) 随 R_T 减小而减小（R₀=10 kΩ、U=6 V 时，U_T 约由 3.00 V 降至 1.73 V）。' },
      { q: '若实验测得 t=20 °C 时 R≈12.2 kΩ、t=80 °C 时 R≈1.61 kΩ，如何求 B？结果约是多少？', a: 'T₁=293.15 K、T₂=353.15 K，B=ln(R₁/R₂)/(1/T₁−1/T₂)≈ln(12.2/1.61)/(1/293.15−1/353.15)≈2.025/0.0005795≈3.49×10³ K，与给定 B=3500 K 接近；实际测量中两温度点的读数、热平衡与 B 随温度变化都会影响结果，应取多组数据作 ln R–1/T 图线求斜率。' }
    ],
    mount: function (root, api) {
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="NTC热敏电阻与定值电阻串联的测温电路及电阻随温度变化的R-t图像">',
        '      <rect x="0" y="0" width="640" height="300" rx="10" fill="#f7fcff"></rect>',
        '      <text x="24" y="26" font-size="12" font-weight="800" fill="#0e5a86">NTC 热敏电阻温度特性实验</text>',
        '      <g data-t15-circuit></g>',
        '      <g data-t15-graph></g>',
        '    </svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t15-t">温度 t（摄氏温度）</label><span class="lab-control-value" data-t15-val="t">25 °C</span></div>',
        '        <input type="range" class="lab-slider" id="t15-t" data-lab-control="t" min="0" max="100" step="1" value="25">',
        '      </div>',
        '      <div class="lab-control">',
        '        <div class="lab-control-head"><label for="t15-U">电源电压 U</label><span class="lab-control-value" data-t15-val="U">6.0 V</span></div>',
        '        <input type="range" class="lab-slider" id="t15-U" data-lab-control="U" min="3" max="12" step="0.5" value="6">',
        '      </div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>热敏电阻 R_T</small><b data-lab-output="R">10.000</b><span>kΩ</span></div>',
        '      <div class="lab-readout"><small>热力学温度 T</small><b data-lab-output="T">298.15</b><span>K</span></div>',
        '      <div class="lab-readout"><small>电路电流 I</small><b data-lab-output="I">0.300</b><span>mA</span></div>',
        '      <div class="lab-readout"><small>热敏电阻电压 U_T</small><b data-lab-output="UT">3.000</b><span>V</span></div>',
        '    </div>',
        '    <p class="lab-note">R_T=R₂₅·exp[B(1/T−1/298.15)]，R₂₅=10 kΩ、B=3500 K，T=t+273.15 K（T 用开尔文、t 用摄氏度）；串联定值电阻 R₀=10 kΩ，I=U/(R_T+R₀)，U_T=I·R_T。忽略自热效应与热滞后，电表理想；t 升高时 R_T 减小、I 增大、U_T 减小。</p>',
        '  </div>',
        '</div>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap">',
        '  <table class="lab-data-table">',
        '    <thead><tr><th>t / °C</th><th>T / K</th><th>U / V</th><th>R_T / kΩ</th><th>I / mA</th><th>U_T / V</th></tr></thead>',
        '    <tbody data-lab-records></tbody>',
        '  </table>',
        '</div>'
      ].join('\n');

      var q = function (sel) { return root.querySelector(sel); };
      var circuit = q('[data-t15-circuit]');
      var graph = q('[data-t15-graph]');
      var tbody = q('[data-lab-records]');
      var hint = q('[data-lab-record-hint]');
      var outR = q('[data-lab-output="R"]');
      var outT = q('[data-lab-output="T"]');
      var outI = q('[data-lab-output="I"]');
      var outUT = q('[data-lab-output="UT"]');
      var valT = q('[data-t15-val="t"]');
      var valU = q('[data-t15-val="U"]');

      var R0_KOHM = 10;

      function ntcR(tC) {
        var T = tC + 273.15;
        return R25_KOHM * Math.exp(B_NTC * (1 / T - 1 / T25_K));
      }

      function read() {
        var tC = parseFloat(q('[data-lab-control="t"]').value);
        var U = parseFloat(q('[data-lab-control="U"]').value);
        var T = tC + 273.15;
        var R = ntcR(tC);
        var I = U / (R + R0_KOHM);
        return { tC: tC, U: U, T: T, R: R, I: I, UT: I * R };
      }

      function circuitSvg(d) {
        var s = [];
        // 导线
        s.push('<path d="M40,76 H62 M100,76 H118 M145,76 H164 M204,76 H256 M256,76 V134 M256,162 V226 M40,76 V226 M40,226 H96 M110,226 H256" fill="none" stroke="#10344a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>');
        // 开关 S（闭合）
        s.push('<line x1="62" y1="76" x2="100" y2="76" stroke="#0e5a86" stroke-width="2.8" stroke-linecap="round"></line>');
        s.push('<circle cx="62" cy="76" r="2.8" fill="#10344a"></circle><circle cx="100" cy="76" r="2.8" fill="#10344a"></circle>');
        s.push('<text x="81" y="62" text-anchor="middle" font-size="10" font-weight="700" fill="#527185">S（闭合）</text>');
        // 电流表 A
        s.push('<circle cx="132" cy="76" r="13" fill="#ffffff" stroke="#0e5a86" stroke-width="2.2"></circle>');
        s.push('<text x="132" y="80.5" text-anchor="middle" font-size="13" font-weight="800" fill="#0e5a86">A</text>');
        s.push('<text x="132" y="48" text-anchor="middle" font-size="10.2" font-weight="700" fill="#b06a12">I = ' + api.fmt(d.I, 3) + ' mA</text>');
        // 电流方向箭头
        s.push('<line x1="214" y1="60" x2="238" y2="60" stroke="#d68a1f" stroke-width="2" stroke-linecap="round"></line>');
        s.push('<polygon points="238,55.5 247,60 238,64.5" fill="#d68a1f"></polygon>');
        s.push('<text x="228" y="52" text-anchor="middle" font-size="9.6" font-weight="700" fill="#b06a12">I</text>');
        // NTC 热敏电阻
        s.push('<rect x="164" y="66" width="40" height="20" rx="3" fill="#ffffff" stroke="#0e5a86" stroke-width="2.2"></rect>');
        s.push('<polyline points="159,92 169,92 195,70" fill="none" stroke="#c5443d" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"></polyline>');
        s.push('<text x="184" y="104" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e5a86">R_T = ' + api.fmt(d.R, 3) + ' kΩ</text>');
        s.push('<text x="184" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#168f7a">U_T = ' + api.fmt(d.UT, 3) + ' V</text>');
        s.push('<text x="184" y="132" text-anchor="middle" font-size="9" fill="#6b8496">NTC 热敏电阻（t = ' + api.fmt(d.tC, 0) + ' °C）</text>');
        // 定值电阻 R₀
        s.push('<rect x="246" y="134" width="20" height="28" rx="3" fill="#ffffff" stroke="#0e5a86" stroke-width="2.2"></rect>');
        s.push('<text x="276" y="147" font-size="10.4" font-weight="700" fill="#0e5a86">R₀ = 10 kΩ</text>');
        s.push('<text x="276" y="161" font-size="9" fill="#6b8496">定值电阻</text>');
        // 电源 U
        s.push('<line x1="96" y1="212" x2="96" y2="240" stroke="#0e5a86" stroke-width="2.4" stroke-linecap="round"></line>');
        s.push('<line x1="110" y1="218" x2="110" y2="234" stroke="#0e5a86" stroke-width="4.6" stroke-linecap="round"></line>');
        s.push('<text x="103" y="262" text-anchor="middle" font-size="10.6" font-weight="700" fill="#0e5a86">U = ' + api.fmt(d.U, 1) + ' V</text>');
        s.push('<text x="103" y="277" text-anchor="middle" font-size="9" fill="#6b8496">电源电压（可调）</text>');
        return s.join('');
      }

      function graphSvg(d) {
        var ox = 360, oy = 240, gw = 240, gh = 180;
        var tMax = 100, Rmax = 30;
        var xt = function (t) { return ox + gw * t / tMax; };
        var yR = function (R) { return oy - gh * R / Rmax; };
        var s = [];
        s.push('<text x="480" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0e5a86">NTC 热敏电阻 R–t 图线</text>');
        s.push('<text x="612" y="42" text-anchor="end" font-size="10" font-weight="700" fill="#0e5a86">R = R₂₅·exp[B(1/T − 1/298.15)]</text>');
        s.push('<text x="612" y="56" text-anchor="end" font-size="9.2" fill="#527185">R₂₅=10 kΩ，B=3500 K，T=t+273.15 K</text>');
        // 网格与刻度
        var tt, rr;
        for (tt = 20; tt <= 100; tt += 20) {
          s.push('<line x1="' + xt(tt) + '" y1="' + (oy - gh) + '" x2="' + xt(tt) + '" y2="' + oy + '" stroke="#d7e8f3" stroke-width="1"></line>');
        }
        for (rr = 10; rr <= 30; rr += 10) {
          s.push('<line x1="' + ox + '" y1="' + yR(rr) + '" x2="' + (ox + gw) + '" y2="' + yR(rr) + '" stroke="#d7e8f3" stroke-width="1"></line>');
          s.push('<text x="' + (ox - 7) + '" y="' + (yR(rr) + 3.3) + '" text-anchor="end" font-size="9.5" fill="#527185">' + rr + '</text>');
        }
        for (tt = 0; tt <= 100; tt += 20) {
          s.push('<text x="' + xt(tt) + '" y="' + (oy + 15) + '" text-anchor="middle" font-size="9.5" fill="#527185">' + tt + '</text>');
        }
        // 坐标轴
        s.push('<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + gw + 10) + '" y2="' + oy + '" stroke="#527185" stroke-width="1.6"></line>');
        s.push('<polygon points="' + (ox + gw + 10) + ',' + (oy - 4) + ' ' + (ox + gw + 18) + ',' + oy + ' ' + (ox + gw + 10) + ',' + (oy + 4) + '" fill="#527185"></polygon>');
        s.push('<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="' + (oy - gh - 10) + '" stroke="#527185" stroke-width="1.6"></line>');
        s.push('<polygon points="' + (ox - 4) + ',' + (oy - gh - 10) + ' ' + ox + ',' + (oy - gh - 18) + ' ' + (ox + 4) + ',' + (oy - gh - 10) + '" fill="#527185"></polygon>');
        s.push('<text x="' + (ox - 10) + '" y="' + (oy - gh - 11) + '" text-anchor="end" font-size="9.8" font-weight="700" fill="#527185">R / kΩ</text>');
        s.push('<text x="' + (ox + gw + 10) + '" y="' + (oy + 30) + '" text-anchor="end" font-size="9.8" font-weight="700" fill="#527185">t / °C</text>');
        // R–t 曲线及填充
        var pts = [], t, R;
        for (t = 0; t <= 100; t++) {
          R = ntcR(t);
          pts.push(xt(t).toFixed(1) + ',' + yR(R).toFixed(1));
        }
        s.push('<path d="M360,240 L' + pts.join(' L') + ' L600,240 Z" fill="rgba(31,139,196,0.08)" stroke="none"></path>');
        s.push('<polyline points="' + pts.join(' ') + '" fill="none" stroke="#1f8bc4" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"></polyline>');
        // 参考点 R₂₅
        s.push('<circle cx="420" cy="180" r="8" fill="none" stroke="#168f7a" stroke-width="1.4" stroke-dasharray="3 2"></circle>');
        s.push('<text x="432" y="164" font-size="9.4" font-weight="700" fill="#168f7a" paint-order="stroke" stroke="#f7fcff" stroke-width="3">R₂₅=10 kΩ（t=25 °C）</text>');
        // 当前工作点
        var px = xt(d.tC), py = yR(d.R);
        s.push('<line x1="' + ox + '" y1="' + py + '" x2="' + px + '" y2="' + py + '" stroke="#d68a1f" stroke-width="1.1" stroke-dasharray="3 3"></line>');
        s.push('<line x1="' + px + '" y1="' + oy + '" x2="' + px + '" y2="' + py + '" stroke="#d68a1f" stroke-width="1.1" stroke-dasharray="3 3"></line>');
        s.push('<circle cx="' + px + '" cy="' + py + '" r="5.6" fill="#ffb347" stroke="#ffffff" stroke-width="1.8"></circle>');
        var lx = px + (px > 475 ? -9 : 9);
        var ly = py > 200 ? py - 10 : py + 17;
        s.push('<text x="' + lx + '" y="' + ly + '" text-anchor="' + (px > 475 ? 'end' : 'start') + '" font-size="10" font-weight="700" fill="#b06a12" paint-order="stroke" stroke="#f7fcff" stroke-width="3">R = ' + api.fmt(d.R, 2) + ' kΩ</text>');
        return s.join('');
      }

      function render() {
        var d = read();
        valT.textContent = api.fmt(d.tC, 0) + ' °C';
        valU.textContent = api.fmt(d.U, 1) + ' V';
        outR.textContent = api.fmt(d.R, 3);
        outT.textContent = api.fmt(d.T, 2);
        outI.textContent = api.fmt(d.I, 3);
        outUT.textContent = api.fmt(d.UT, 3);
        circuit.innerHTML = circuitSvg(d);
        graph.innerHTML = graphSvg(d);
      }

      var ranges = root.querySelectorAll('input[type="range"]');
      for (var i = 0; i < ranges.length; i++) ranges[i].addEventListener('input', render);

      function updateHint() { hint.textContent = '已记录 ' + tbody.children.length + ' 组'; }

      q('[data-lab-action="record"]').addEventListener('click', function () {
        var d = read();
        tbody.insertAdjacentHTML('beforeend',
          '<tr><td>' + api.fmt(d.tC, 0) + '</td><td>' + api.fmt(d.T, 2) + '</td><td>' + api.fmt(d.U, 1) + '</td><td>' + api.fmt(d.R, 3) + '</td><td>' + api.fmt(d.I, 3) + '</td><td>' + api.fmt(d.UT, 3) + '</td></tr>');
        updateHint();
      });
      q('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        updateHint();
      });

      render();
      updateHint();
    }

  });

})();

(function () {
  'use strict';

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  // 轻量 SVG 箭头（线段 + 实心箭头），供各实验图示复用
  function arrowSvg(x1, y1, x2, y2, color, width, head) {
    var w = width || 2;
    var h = head || 8;
    var dx = x2 - x1, dy = y2 - y1;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var ux = dx / len, uy = dy / len;
    var bx = x2 - ux * h, by = y2 - uy * h;
    var px = -uy * h * 0.55, py = ux * h * 0.55;
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) +
      '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"/>' +
      '<polygon points="' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' ' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' ' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + '" fill="' + color + '"/>';
  }

  // 垂直纸面向里的磁场符号 ⊗
  function otimesSvg(x, y, r, color, opacity) {
    var o = (opacity == null) ? 1 : opacity;
    var d = r * 0.62;
    return '<g opacity="' + o + '">' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="1.4"/>' +
      '<line x1="' + (x - d).toFixed(1) + '" y1="' + (y - d).toFixed(1) + '" x2="' + (x + d).toFixed(1) + '" y2="' + (y + d).toFixed(1) + '" stroke="' + color + '" stroke-width="1.4"/>' +
      '<line x1="' + (x + d).toFixed(1) + '" y1="' + (y - d).toFixed(1) + '" x2="' + (x - d).toFixed(1) + '" y2="' + (y + d).toFixed(1) + '" stroke="' + color + '" stroke-width="1.4"/>' +
      '</g>';
  }

  // 三位有效数字，保留末尾的 0（如 6.00、0.300、0.000500）
  function sig3(x) {
    if (!isFinite(x)) return '—';
    if (Math.abs(x) < 1e-12) return '0.00';
    return Number(x).toPrecision(3);
  }

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T16-lab',
    topicId: 'T16',
    title: '探究安培力的大小与方向',
    type: '教材实验',
    tagline: '用可调电源、磁铁与导体棒，探究 F = BIL sinθ 的大小规律，并用左手定则判断安培力方向。',
    aim: '通过控制电流 I、磁感应强度 B、导线有效长度 L 以及电流与磁场的夹角 θ，测量并比较安培力的大小，归纳 F = BIL sinθ 的规律，并用左手定则判断安培力的方向。',
    equipment: [
      '低压直流电源与滑动变阻器',
      '蹄形磁铁（或可调电磁铁，提供较强匀强磁场）',
      '长度可选的直导体棒与导线',
      '电流表、开关',
      '量角器与细线（悬挂导体棒并指示角度）',
      '弹簧测力计或力传感器'
    ],
    principle: '通电导线在磁场中受到的力叫安培力。当导线方向与磁感应强度 B 的方向垂直时，安培力最大，F_max = BIL；当二者夹角为 θ 时，可将 B 分解为平行于导线和垂直于导线的两个分量，只有垂直于导线的分量产生安培力，因此 F = BIL sinθ。\n\n安培力的方向由左手定则判断：伸开左手，让磁感线穿入掌心，四指指向电流方向，大拇指所指的方向就是安培力的方向。安培力同时垂直于电流方向和磁场方向。\n\n本仿真取磁场 B 水平向右、电流在纸面内与 B 成 θ 角（0°≤θ≤180°），则安培力垂直于纸面：当 0°<θ<180° 时方向垂直纸面向里（记为 ⊗）；θ = 0° 或 180° 时电流与磁场平行，F = 0。仿真为理想模型：磁场匀强、导线直且全段处于磁场中，不计导线自重与地磁场。',
    steps: [
      '按电路图连接电源、滑动变阻器、开关、电流表和导体棒，检查无误后闭合开关。',
      '保持导体棒长度 L 与磁场 B 不变，改变电流 I，记录不同 I 对应的安培力 F，观察 F 与 I 的关系。',
      '保持 I、L 不变，换用不同磁铁或改变励磁电流以改变 B，记录 F，比较 F 与 B 是否成正比。',
      '保持 I、B 不变，改变导体棒在磁场中的有效长度 L，记录 F，比较 F 与 L 的关系。',
      '把导体棒绕悬挂点转至不同角度 θ，记录 F，研究 F 随 θ 的变化；再用左手定则判断受力方向并与实验现象对照。',
      '整理数据，计算 F/(BIL) 并与 sinθ 比较，归纳结论；实验结束后断开开关。'
    ],
    dataProcessing: '记录 I、B、L、θ 与安培力 F，先分别作 F–I、F–B、F–L 图像，若均为过原点的直线，说明 F 与 I、B、L 成正比；再作 F–sinθ 图像，其斜率应近似等于 BIL；最后比较 F/(BIL) 与 sinθ 是否在误差范围内相等，从而验证 F = BIL sinθ。',
    conclusion: '在匀强磁场中，通电直导线与磁场方向垂直时 F = BIL；夹角为 θ 时 F = BIL sinθ，方向由左手定则确定且垂直于 I 与 B 决定的平面；当电流与磁场平行时安培力为零。',
    errors: [
      '导体棒中电流产生的磁场会使局部磁场畸变，磁感应强度 B 难以视为严格均匀。',
      '悬挂导体棒时受重力、细线拉力影响，若未调零或未保持导体棒水平，安培力的测量存在偏差。',
      '电流较大时导体棒发热，电阻变化导致电流读数漂移；角度 θ 的测量也存在读数误差。'
    ],
    notes: [
      '通电前检查电路，滑动变阻器调到最大阻值；电流不宜过大，防止导体棒发热或电源过载，实验后及时断开开关。',
      '蹄形磁铁磁性较强，不要靠近手机、手表等易受磁化物品；用左手定则时注意磁感线穿入掌心、四指指向电流方向。'
    ],
    thinking: [
      { q: '一根长 0.20 m 的直导线通有 2.0 A 电流，放在 B = 0.50 T 的匀强磁场中，导线与磁场方向成 30° 角，安培力多大？', a: 'F = BIL sinθ = 0.50 × 2.0 × 0.20 × sin30° = 0.10 N。' },
      { q: '若导线电流方向与磁场方向平行或反平行，安培力为多少？', a: 'θ = 0° 或 180° 时 sinθ = 0，F = 0，导线不受安培力。' },
      { q: '安培力的方向能否与电流方向相同？为什么？', a: '不能。由左手定则，安培力垂直于电流方向，也垂直于磁场方向，即垂直于 I 与 B 所决定的平面。' }
    ],
    mount: function (root, api) {
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="匀强磁场中通电直导线受安培力示意图"></svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t16-i">电流 I</label><span class="lab-control-value" data-lab-value="I">2.00 A</span></div><input type="range" class="lab-slider" id="t16-i" data-lab-control="I" min="0.5" max="5" step="0.1" value="2"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t16-b">磁感应强度 B</label><span class="lab-control-value" data-lab-value="B">0.50 T</span></div><input type="range" class="lab-slider" id="t16-b" data-lab-control="B" min="0.10" max="1.00" step="0.01" value="0.50"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t16-l">导线有效长度 L</label><span class="lab-control-value" data-lab-value="L">0.20 m</span></div><input type="range" class="lab-slider" id="t16-l" data-lab-control="L" min="0.05" max="0.50" step="0.01" value="0.20"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t16-theta">电流与 B 的夹角 θ</label><span class="lab-control-value" data-lab-value="theta">90°</span></div><input type="range" class="lab-slider" id="t16-theta" data-lab-control="theta" min="0" max="180" step="5" value="90"></div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>安培力 F</small><b data-lab-output="F">0.200</b><span>N</span></div>',
        '      <div class="lab-readout"><small>最大安培力 BIL</small><b data-lab-output="Fmax">0.200</b><span>N</span></div>',
        '      <div class="lab-readout"><small>安培力方向</small><b data-lab-output="dir">垂直纸面向里</b><span>⊗ 向里</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<p class="lab-note">说明：取磁场水平向右、电流在纸面内与 B 成 θ 角；0°&lt;θ&lt;180° 时安培力垂直纸面向里（⊗），θ=0° 或 180° 时 F=0。本仿真为匀强磁场理想模型，不计导线自重与地磁场。</p>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap"><table class="lab-data-table"><thead><tr><th>I / A</th><th>B / T</th><th>L / m</th><th>θ / °</th><th>F / N</th><th>方向</th></tr></thead><tbody data-lab-records></tbody></table></div>'
      ].join('\n');

      var els = {
        I: root.querySelector('[data-lab-control="I"]'),
        B: root.querySelector('[data-lab-control="B"]'),
        L: root.querySelector('[data-lab-control="L"]'),
        theta: root.querySelector('[data-lab-control="theta"]')
      };
      var cur = { I: 2, B: 0.5, L: 0.2, theta: 90, F: 0.2 };
      var tbody = root.querySelector('[data-lab-records]');
      var hint = root.querySelector('[data-lab-record-hint]');

      function read() {
        return {
          I: parseFloat(els.I.value),
          B: parseFloat(els.B.value),
          L: parseFloat(els.L.value),
          theta: parseFloat(els.theta.value)
        };
      }
      function setOut(name, text) {
        var el = root.querySelector('[data-lab-output="' + name + '"]');
        if (el) el.textContent = text;
      }
      function setVal(name, text) {
        var el = root.querySelector('[data-lab-value="' + name + '"]');
        if (el) el.textContent = text;
      }
      function countRows() { return tbody.querySelectorAll('tr').length; }

      function render() {
        var p = read();
        var rad = p.theta * Math.PI / 180;
        var sin = Math.sin(rad);
        var Fmax = p.B * p.I * p.L;
        var F = Fmax * sin;
        var zero = Math.abs(sin) < 1e-6;
        var dir = zero ? '无安培力' : '垂直纸面向里';

        var ox = 300, oy = 200;
        var rodLen = 78 + ((p.L - 0.05) / 0.45) * 62;
        var ex = ox + rodLen * Math.cos(rad);
        var ey = oy - rodLen * Math.sin(rad);
        var mx = ox + rodLen * 0.5 * Math.cos(rad);
        var my = oy - rodLen * 0.5 * Math.sin(rad);

        // 磁场线（水平向右）
        var field = '';
        var ys = [70, 100, 130, 160, 190, 220];
        for (var i = 0; i < ys.length; i++) {
          field += arrowSvg(88, ys[i], 540, ys[i], '#1f8bc4', 1.5, 7);
        }

        // θ 角圆弧与标注
        var arcR = 36;
        var ax = ox + arcR * Math.cos(rad), ay = oy - arcR * Math.sin(rad);
        var arc = '';
        if (p.theta > 0.5) {
          arc = '<path d="M ' + (ox + arcR) + ' ' + oy + ' A ' + arcR + ' ' + arcR + ' 0 0 0 ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + '" fill="none" stroke="#d68a1f" stroke-width="2"/>';
        }
        var half = rad / 2;
        var lx = ox + 52 * Math.cos(half), ly = oy - 52 * Math.sin(half) + 4;

        // 电流箭头沿导体棒
        var c1x = ox + rodLen * 0.14 * Math.cos(rad), c1y = oy - rodLen * 0.14 * Math.sin(rad);
        var c2x = ox + rodLen * 0.86 * Math.cos(rad), c2y = oy - rodLen * 0.86 * Math.sin(rad);
        var curArrow = arrowSvg(c1x, c1y, c2x, c2y, '#c5443d', 3.2, 10);
        var ilx = ex + 17 * Math.cos(rad), ily = ey - 17 * Math.sin(rad) + 5;

        // 安培力垂直纸面向里（⊗）画在导体棒中点
        var force = '';
        if (!zero) {
          force = '<g>' +
            '<circle cx="' + mx.toFixed(1) + '" cy="' + my.toFixed(1) + '" r="15" fill="#ffffff" stroke="#c5443d" stroke-width="2.2"/>' +
            '<line x1="' + (mx - 8.5).toFixed(1) + '" y1="' + (my - 8.5).toFixed(1) + '" x2="' + (mx + 8.5).toFixed(1) + '" y2="' + (my + 8.5).toFixed(1) + '" stroke="#c5443d" stroke-width="2.2"/>' +
            '<line x1="' + (mx + 8.5).toFixed(1) + '" y1="' + (my - 8.5).toFixed(1) + '" x2="' + (mx - 8.5).toFixed(1) + '" y2="' + (my + 8.5).toFixed(1) + '" stroke="#c5443d" stroke-width="2.2"/>' +
            '<text x="' + (mx + 21).toFixed(1) + '" y="' + (my - 12).toFixed(1) + '" font-size="15" font-weight="700" fill="#c5443d">F</text>' +
            '</g>';
        }

        var bottom = zero
          ? 'F = BIL sinθ = 0 N：电流方向与磁场平行，导体棒不受安培力'
          : 'F = BIL sinθ = ' + api.fmt(F, 3) + ' N，方向垂直纸面向里（⊗）';
        var svg = [
          '<defs><radialGradient id="t16-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#f4fbff"/><stop offset="100%" stop-color="#eaf5fb"/></radialGradient></defs>',
          '<rect x="0" y="0" width="640" height="300" fill="#ffffff"/>',
          '<rect x="70" y="44" width="500" height="194" rx="14" fill="url(#t16-glow)" stroke="#d7e8f3"/>',
          '<text x="20" y="24" font-size="12.5" fill="#10344a">磁场 B 水平向右（→），θ 为电流 I 与 B 的夹角</text>',
          '<g opacity="0.62">' + field + '</g>',
          '<text x="548" y="76" font-size="16" font-weight="700" fill="#1f8bc4">B</text>',
          arc,
          '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#d68a1f">θ</text>',
          '<line x1="' + ox + '" y1="' + oy + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="#0e5a86" stroke-width="6.5" stroke-linecap="round"/>',
          curArrow,
          '<circle cx="' + ox + '" cy="' + oy + '" r="5" fill="#10344a"/>',
          '<text x="' + (ox - 16) + '" y="' + (oy + 19) + '" font-size="12" fill="#10344a">O</text>',
          '<text x="' + ilx.toFixed(1) + '" y="' + ily.toFixed(1) + '" text-anchor="middle" font-size="16" font-weight="700" fill="#c5443d">I</text>',
          force,
          '<text x="320" y="268" text-anchor="middle" font-size="13" font-weight="700" fill="#10344a">' + bottom + '</text>',
          '<text x="320" y="288" text-anchor="middle" font-size="11.5" fill="#5b7b8e">左手定则：磁感线穿入掌心，四指指向电流 I，拇指指向安培力 F</text>'
        ].join('');
        var svgEl = root.querySelector('[data-lab-visual]');
        if (svgEl) svgEl.innerHTML = svg;

        setOut('F', api.fmt(F, 3));
        setOut('Fmax', api.fmt(Fmax, 3));
        setOut('dir', dir);
        setVal('I', api.fmt(p.I, 2) + ' A');
        setVal('B', api.fmt(p.B, 2) + ' T');
        setVal('L', api.fmt(p.L, 2) + ' m');
        setVal('theta', p.theta.toFixed(0) + '°');
        cur = { I: p.I, B: p.B, L: p.L, theta: p.theta, F: F };
      }

      var inputs = root.querySelectorAll('[data-lab-control]');
      for (var i = 0; i < inputs.length; i++) {
        inputs[i].addEventListener('input', render);
        inputs[i].addEventListener('change', render);
      }

      root.querySelector('[data-lab-action="record"]').addEventListener('click', function () {
        var row = tbody.insertRow(-1);
        var cells = [
          api.fmt(cur.I, 2),
          api.fmt(cur.B, 2),
          api.fmt(cur.L, 2),
          cur.theta.toFixed(0),
          api.fmt(cur.F, 3),
          Math.abs(Math.sin(cur.theta * Math.PI / 180)) < 1e-6 ? '无（I ∥ B）' : '向里（⊗）'
        ];
        for (var j = 0; j < cells.length; j++) row.insertCell(-1).textContent = cells[j];
        if (hint) hint.textContent = '已记录 ' + countRows() + ' 组';
      });

      root.querySelector('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        if (hint) hint.textContent = '已记录 0 组';
      });

      render();
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T17-lab',
    topicId: 'T17',
    title: '探究带电粒子在匀强磁场中的圆周运动',
    type: '虚拟仿真',
    tagline: '以质子为例，改变速度 v 与磁感应强度 B，探究回旋半径 r = mv/(qB) 与周期 T = 2πm/(qB)。',
    aim: '通过改变质子射入匀强磁场的速度 v 和磁感应强度 B，观察并比较轨迹半径、周期与频率的变化，验证 r = mv/(qB) 与 T = 2πm/(qB)。',
    equipment: [
      '虚拟仿真实验平台（M4-T17 模块）',
      '质子源与加速电场',
      '可调匀强磁场（亥姆霍兹线圈模型）',
      '真空圆形轨道室与轨迹显示装置',
      '刻度尺与轨迹半径测量模块',
      '计时与频率测量模块'
    ],
    principle: '带电粒子以速度 v 垂直射入匀强磁场时，洛伦兹力 F = qvB 始终与速度垂直，只改变速度方向、不改变速度大小，粒子做匀速圆周运动。洛伦兹力提供向心力：qvB = mv²/r，解得半径 r = mv/(qB)。\n\n周期 T = 2πr/v = 2πm/(qB)，频率 f = 1/T = qB/(2πm)。周期只与比荷 q/m 和磁感应强度 B 有关，与速度 v、轨道半径 r 无关，这一规律是回旋加速器工作的基础。\n\n本仿真对象为质子，取 q/m ≈ 9.58×10⁷ C/kg；磁场方向垂直纸面向里（⊗）。质子以水平向右的速度从圆轨迹最低点射入时，由左手定则，洛伦兹力向上，轨迹为逆时针方向的圆。仿真忽略相对论效应、重力和粒子间相互作用；r 以 cm 显示，动画时间已放慢，并非真实时间尺度。',
    steps: [
      '在仿真平台选择质子（q/m ≈ 9.58×10⁷ C/kg），设定磁场垂直纸面向里，观察入射方向与轨迹弯曲方向。',
      '保持磁感应强度 B = 0.50 T 不变，依次增大速度 v（0.50×10⁶ m/s 至 2.00×10⁶ m/s），记录半径 r。',
      '保持 v = 1.50×10⁶ m/s 不变，依次改变 B（0.20 T 至 1.00 T），记录半径 r、周期 T 与频率 f。',
      '由 r = mv/(qB) 计算各组的理论半径，与仿真读数比较，并作 r–v 与 r–1/B 图像。',
      '观察周期 T 随 B 的变化，分析 T 与 v、r 是否有关；点击“记录当前数据”保存多组数据。',
      '整理数据并得出结论，思考回旋加速器中粒子回旋周期与交变电场频率的关系。'
    ],
    dataProcessing: '将每组 v、B 与仿真读数 r、T、f 记入表格，用 r = mv/(qB) = v/[(q/m)B] 计算理论值并与读数比较；作 r–v 图像应为过原点直线，其斜率为 1/[(q/m)B]；作 r–1/B 图像也应为过原点直线；再计算 T = 2π/[(q/m)B] 与 f = 1/T，验证 T 只由 B 和比荷决定，与 v 无关。',
    conclusion: '带正电粒子垂直射入匀强磁场时做匀速圆周运动，半径 r = mv/(qB)，周期 T = 2πm/(qB)，频率 f = qB/(2πm)；增大 v 时半径按比例增大而周期不变，增大 B 时半径与周期均减小，周期与速度、半径无关。',
    errors: [
      '若粒子速度不严格垂直于磁场，运动会分解为垂直磁场平面的圆周运动与沿磁场方向的匀速直线运动，轨迹变为螺旋线，半径公式不再直接适用。',
      '实际粒子能量较高时需考虑相对论效应，质量随速度增大，r 与 T 的经典公式会产生偏差；仿真未计入该效应。',
      '磁场边界效应与粒子源初速度的分散会使轨迹并非理想圆，半径读数存在误差。'
    ],
    notes: [
      '粒子必须垂直磁场方向射入才能得到完整圆周；若磁场方向改变，轨迹旋转方向由左手定则重新判断。',
      '仿真中 q/m 取 9.58×10⁷ C/kg、B 垂直纸面向里；轨迹动画的时间尺度被放大，仅用于观察运动方向与周期随 B 的定性变化。'
    ],
    thinking: [
      { q: '同一匀强磁场中，速度变为原来的 2 倍，质子的轨道半径和周期各如何变化？', a: '由 r = mv/(qB)，半径变为原来的 2 倍；由 T = 2πm/(qB)，周期与速度无关，保持不变。' },
      { q: '若将质子换成 α 粒子（电荷量 2e、质量约为质子 4 倍，q/m 约为质子的 1/2），在同一磁场中周期如何变化？', a: 'T = 2πm/(qB) = 2π/[(q/m)B]，α 粒子的 q/m 约为质子的一半，故周期约为质子的 2 倍。' },
      { q: '回旋加速器为什么要用周期不变的交流电场加速粒子？', a: '粒子在磁场中做圆周运动的周期 T = 2πm/(qB) 与速度无关，只要交变电场周期等于粒子回旋周期，就能保证粒子每次经过缝隙时都被加速。' }
    ],
    mount: function (root, api) {
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="质子在匀强磁场中做匀速圆周运动示意图"></svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t17-v">入射速度 v</label><span class="lab-control-value" data-lab-value="v">1.50×10⁶ m/s</span></div><input type="range" class="lab-slider" id="t17-v" data-lab-control="v" min="0.5" max="2.0" step="0.05" value="1.5"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t17-b">磁感应强度 B</label><span class="lab-control-value" data-lab-value="B">0.50 T</span></div><input type="range" class="lab-slider" id="t17-b" data-lab-control="B" min="0.20" max="1.00" step="0.01" value="0.50"></div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>轨道半径 r = mv/(qB)</small><b data-lab-output="r">3.13</b><span>cm</span></div>',
        '      <div class="lab-readout"><small>周期 T = 2πm/(qB)</small><b data-lab-output="T">131.2</b><span>ns</span></div>',
        '      <div class="lab-readout"><small>频率 f = 1/T</small><b data-lab-output="f">7.62</b><span>MHz</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<p class="lab-note">说明：取质子 q/m ≈ 9.58×10⁷ C/kg，磁场垂直纸面向里（⊗），质子从轨迹最低点水平向右射入。r = mv/(qB) = v/[(q/m)B]，T = 2πm/(qB)，f = 1/T。图中半径为放大示意，粒子动画已放慢，不是真实时间尺度。</p>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap"><table class="lab-data-table"><thead><tr><th>v /(10⁶ m/s)</th><th>B / T</th><th>r / cm</th><th>T / ns</th><th>f / MHz</th></tr></thead><tbody data-lab-records></tbody></table></div>'
      ].join('\n');

      var els = {
        v: root.querySelector('[data-lab-control="v"]'),
        B: root.querySelector('[data-lab-control="B"]')
      };
      var cur = { v: 1.5, B: 0.5, r: 0, T: 0, f: 0 };
      var tbody = root.querySelector('[data-lab-records]');
      var hint = root.querySelector('[data-lab-record-hint]');
      var QM = 9.58e7; // 质子比荷 q/m，单位 C/kg
      var CX = 320, CY = 150;
      var view = { omega: 0.00157, Rpx: 45 };
      var phase = 0.9;
      var reduced = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();

      function read() {
        return { v: parseFloat(els.v.value), B: parseFloat(els.B.value) };
      }
      function setOut(name, text) {
        var el = root.querySelector('[data-lab-output="' + name + '"]');
        if (el) el.textContent = text;
      }
      function setVal(name, text) {
        var el = root.querySelector('[data-lab-value="' + name + '"]');
        if (el) el.textContent = text;
      }
      function countRows() { return tbody.querySelectorAll('tr').length; }

      function placeParticle(phi) {
        var g = root.querySelector('[data-lab-particle]');
        if (!g) return;
        var px = CX + view.Rpx * Math.sin(phi);
        var py = CY + view.Rpx * Math.cos(phi);
        g.setAttribute('transform', 'translate(' + px.toFixed(2) + ' ' + py.toFixed(2) + ') rotate(' + (-phi * 180 / Math.PI).toFixed(2) + ')');
      }

      function render() {
        var p = read();
        var v = p.v * 1e6;
        var r = v / (QM * p.B);           // m
        var rcm = r * 100;
        var T = 2 * Math.PI / (QM * p.B); // s
        var f = 1 / T;
        var Rpx = 18 + 8.6 * rcm;         // 图示半径（放大示意）
        view.Rpx = Rpx;
        view.omega = (2 * Math.PI) / ((2.0 / p.B) * 1000); // 屏幕周期 = 2.0/B 秒

        var symbols = '';
        for (var gx = 120; gx <= 540; gx += 70) {
          for (var gy = 70; gy <= 235; gy += 55) {
            symbols += otimesSvg(gx, gy, 6.5, '#8fc3e0', 0.8);
          }
        }
        var px0 = CX + Rpx * Math.sin(phase);
        var py0 = CY + Rpx * Math.cos(phase);
        var particle = '<g data-lab-particle transform="translate(' + px0.toFixed(2) + ' ' + py0.toFixed(2) + ') rotate(' + (-phase * 180 / Math.PI).toFixed(2) + ')">' +
          '<circle r="8" fill="#c5443d" stroke="#ffffff" stroke-width="1.6"/>' +
          '<text x="0" y="3.8" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">+</text>' +
          '<line x1="10" y1="0" x2="26" y2="0" stroke="#d68a1f" stroke-width="2.4" stroke-linecap="round"/>' +
          '<polygon points="32,0 25,-4.5 25,4.5" fill="#d68a1f"/>' +
          '</g>';

        var svg = [
          '<rect x="0" y="0" width="640" height="300" fill="#ffffff"/>',
          '<rect x="70" y="34" width="500" height="232" rx="14" fill="#f4fbff" stroke="#d7e8f3"/>',
          symbols,
          '<text x="84" y="22" font-size="12.5" font-weight="700" fill="#1f8bc4">B = ' + api.fmt(p.B, 2) + ' T，垂直纸面向里（⊗）</text>',
          '<text x="556" y="22" text-anchor="end" font-size="12" fill="#5b7b8e">质子 q/m ≈ 9.58×10⁷ C/kg</text>',
          '<circle cx="' + CX + '" cy="' + CY + '" r="' + Rpx.toFixed(1) + '" fill="rgba(22,143,122,0.06)" stroke="#168f7a" stroke-width="2.2" stroke-dasharray="7 5"/>',
          '<line x1="' + CX + '" y1="' + CY + '" x2="' + CX + '" y2="' + (CY + Rpx).toFixed(1) + '" stroke="#0e5a86" stroke-width="1.8" stroke-dasharray="5 4"/>',
          '<circle cx="' + CX + '" cy="' + CY + '" r="3.2" fill="#10344a"/>',
          '<text x="' + (CX + 8) + '" y="' + (CY - 7) + '" font-size="12" fill="#10344a">O</text>',
          '<text x="' + (CX + Rpx + 12).toFixed(1) + '" y="' + (CY + 13) + '" font-size="12" font-weight="700" fill="#0e5a86">r = ' + api.fmt(rcm, 2) + ' cm</text>',
          arrowSvg(CX - 48, CY + Rpx, CX - 10, CY + Rpx, '#d68a1f', 2.4, 9),
          '<text x="' + (CX - 56) + '" y="' + (CY + Rpx + 4).toFixed(1) + '" text-anchor="end" font-size="13" font-weight="700" fill="#d68a1f">v</text>',
          particle,
          '<text x="320" y="288" text-anchor="middle" font-size="11.5" fill="#5b7b8e">洛伦兹力提供向心力 qvB = mv²/r；图中半径为放大示意，动画已放慢</text>'
        ].join('');
        var svgEl = root.querySelector('[data-lab-visual]');
        if (svgEl) svgEl.innerHTML = svg;

        setOut('r', api.fmt(rcm, 2));
        setOut('T', api.fmt(T * 1e9, 1));
        setOut('f', api.fmt(f / 1e6, 2));
        setVal('v', api.fmt(p.v, 2) + '×10⁶ m/s');
        setVal('B', api.fmt(p.B, 2) + ' T');
        cur = { v: p.v, B: p.B, r: rcm, T: T * 1e9, f: f / 1e6 };
      }

      var inputs = root.querySelectorAll('[data-lab-control]');
      for (var i = 0; i < inputs.length; i++) {
        inputs[i].addEventListener('input', render);
        inputs[i].addEventListener('change', render);
      }

      root.querySelector('[data-lab-action="record"]').addEventListener('click', function () {
        var row = tbody.insertRow(-1);
        var cells = [
          api.fmt(cur.v, 2),
          api.fmt(cur.B, 2),
          api.fmt(cur.r, 2),
          api.fmt(cur.T, 1),
          api.fmt(cur.f, 2)
        ];
        for (var j = 0; j < cells.length; j++) row.insertCell(-1).textContent = cells[j];
        if (hint) hint.textContent = '已记录 ' + countRows() + ' 组';
      });

      root.querySelector('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        if (hint) hint.textContent = '已记录 0 组';
      });

      render();

      if (!reduced) {
        var last = null;
        api.raf(function (ms) {
          if (last === null) last = ms;
          var dt = Math.min(80, ms - last);
          last = ms;
          phase = (phase + view.omega * dt) % (Math.PI * 2);
          placeParticle(phase);
        });
      }
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T18-lab',
    topicId: 'T18',
    title: '探究速度选择器的工作条件',
    type: '虚拟仿真',
    tagline: '在正交的匀强电场与匀强磁场中，探究粒子沿直线通过的平衡条件 v₀ = E/B 与偏转方向。',
    aim: '通过调节电场强度 E、磁感应强度 B 与粒子入射速度 v，观察粒子是否沿直线通过以及偏转方向，归纳速度选择器的工作条件 v = v₀ = E/B。',
    equipment: [
      '虚拟仿真实验平台（M4-T18 速度选择器模块）',
      '平行板电容器（产生匀强电场 E）',
      '匀强磁场装置（B 垂直纸面向里）',
      '可调粒子源（正电荷或负电荷）',
      '荧光屏与轨迹显示装置',
      '可调高压电源与励磁电源'
    ],
    principle: '速度选择器由互相垂直的匀强电场 E 和匀强磁场 B 组成，带电粒子沿垂直于 E、B 的方向射入。以正电荷为例，设电场方向竖直向下、磁场方向垂直纸面向里，粒子从左向右射入：电场力 F_E = qE 竖直向下；由左手定则，洛伦兹力 F_B = qvB 竖直向上。\n\n当 qvB = qE，即 v = v₀ = E/B 时，两力等大反向，粒子所受合力为零，沿直线匀速通过。若 v > v₀，洛伦兹力大于电场力，正电荷向上偏转；若 v < v₀，电场力大于洛伦兹力，正电荷向下偏转。负电荷受力方向相反，但平衡条件仍为 v₀ = E/B，与电荷量、质量及电性无关。\n\n本仿真取 E 竖直向下、B 垂直纸面向里，忽略重力与边界效应。轨迹为放大示意图：粒子在 v ≠ v₀ 时实际做摆线运动，本图只定性显示初始偏转方向与相对大小，不作为定量轨迹。',
    steps: [
      '调节电场强度 E = 1000 V/m、磁感应强度 B = 0.50 T，先计算平衡速度 v₀ = E/B 并填入表格。',
      '把粒子入射速度设为 v = 2.0×10³ m/s，观察轨迹是否沿中线直线通过，记录判断结果。',
      '保持 E、B 不变，把 v 调大（如 3.0×10³ m/s）和调小（如 1.0×10³ m/s），观察并记录偏转方向。',
      '保持 v、E 不变改变 B，或保持 v、B 不变改变 E，使 v₀ 偏离 v，观察偏转方向如何随 v 与 v₀ 的大小关系改变。',
      '将粒子切换为负电荷，重复上述操作，比较正、负电荷偏转方向的差异以及平衡条件是否改变。',
      '汇总数据，比较 v 与 v₀ 的大小与偏转方向的关系，归纳速度选择器的工作条件。'
    ],
    dataProcessing: '记录每组电荷电性、E、B、v，计算 v₀ = E/B，并与 v 比较：若 |v − v₀| 很小（相对偏差不超过 0.5%），判为沿直线通过；若 v > v₀，正电荷向上偏转、负电荷向下偏转；若 v < v₀，偏转方向相反。以 v₀ 为横轴、v 为纵轴作图，沿直线通过的点应落在 v = v₀ 的直线上，从而归纳平衡条件。',
    conclusion: '在正交匀强电场与匀强磁场中，带电粒子沿垂直于 E、B 的方向射入时，只有速度满足 v = v₀ = E/B 才能沿直线通过；速度偏大时洛伦兹力占优，速度偏小时电场力占优，偏转方向还取决于电荷电性，而平衡速度与电性、质量无关。',
    errors: [
      '若粒子入射速度方向不严格垂直于 E 和 B，电场力与洛伦兹力不在同一直线上，粒子不能沿直线通过，实际选择器对入射角有要求。',
      '真实粒子速度存在一定分布，且电场、磁场边缘并非理想突变，只有速度在很小范围内的粒子能近似沿直线通过，存在选择宽度。',
      '高速粒子需考虑相对论效应，若重力不可忽略，平衡条件会发生修正；本仿真忽略重力与相对论效应。'
    ],
    notes: [
      '速度选择器只选择速度大小和方向，不区分粒子的电荷量、质量与电性；改变粒子电性时，偏转方向相反，但平衡速度不变。',
      '仿真轨迹为放大示意图；实际 v ≠ v₀ 时粒子在交叉场中做摆线运动，图中仅表示初始偏转方向，不作为定量轨迹。'
    ],
    thinking: [
      { q: '速度选择器中 E = 1.0×10³ V/m，B = 0.50 T，能沿直线通过的粒子速度是多少？', a: 'v₀ = E/B = 1.0×10³/0.50 = 2.0×10³ m/s。' },
      { q: '换用电荷量相同但质量更大的粒子，以同样的速度 v₀ 射入，能否沿直线通过？', a: '能。平衡条件 qvB = qE 即 v = E/B，与质量、电荷量均无关，只要速度大小和方向合适即可沿直线通过。' },
      { q: '若粒子速度大于 v₀，负电荷将向哪个方向偏转？', a: '负电荷所受电场力向上、洛伦兹力向下；v > v₀ 时洛伦兹力大于电场力，故负电荷向下偏转。' }
    ],
    mount: function (root, api) {
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="速度选择器中带电粒子轨迹示意图"></svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t18-e">电场强度 E</label><span class="lab-control-value" data-lab-value="E">1000 V/m</span></div><input type="range" class="lab-slider" id="t18-e" data-lab-control="E" min="200" max="2000" step="50" value="1000"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t18-b">磁感应强度 B</label><span class="lab-control-value" data-lab-value="B">0.50 T</span></div><input type="range" class="lab-slider" id="t18-b" data-lab-control="B" min="0.20" max="1.00" step="0.05" value="0.50"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t18-v">入射速度 v</label><span class="lab-control-value" data-lab-value="v">2.00×10³ m/s</span></div><input type="range" class="lab-slider" id="t18-v" data-lab-control="v" min="0.5" max="10.0" step="0.1" value="2.0"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t18-charge">粒子电性</label><span class="lab-control-value" data-lab-value="charge">正电荷</span></div><select class="lab-select" id="t18-charge" data-lab-control="charge"><option value="1" selected>正电荷</option><option value="-1">负电荷</option></select></div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>平衡速度 v₀ = E/B</small><b data-lab-output="v0">2.00×10³</b><span>m/s</span></div>',
        '      <div class="lab-readout"><small>沿直线通过</small><b data-lab-output="pass">是</b><span>条件 v = E/B</span></div>',
        '      <div class="lab-readout"><small>偏转方向</small><b data-lab-output="bend">不偏转</b><span>（示意）</span></div>',
        '      <div class="lab-readout"><small>受力关系</small><b data-lab-output="force">二力平衡</b><span>F_B 与 F_E</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<p class="lab-note">说明：取 E 竖直向下、B 垂直纸面向里（⊗），粒子从左侧水平射入。v₀ = E/B；v &gt; v₀ 时洛伦兹力占优，v &lt; v₀ 时电场力占优；正、负电荷偏转方向相反。轨迹为放大示意图（实际 v ≠ v₀ 时为摆线），仿真忽略重力与边界效应。</p>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap"><table class="lab-data-table"><thead><tr><th>电荷</th><th>E /(V/m)</th><th>B / T</th><th>v /(10³ m/s)</th><th>v₀ /(m/s)</th><th>现象</th></tr></thead><tbody data-lab-records></tbody></table></div>'
      ].join('\n');

      var els = {
        E: root.querySelector('[data-lab-control="E"]'),
        B: root.querySelector('[data-lab-control="B"]'),
        v: root.querySelector('[data-lab-control="v"]'),
        charge: root.querySelector('[data-lab-control="charge"]')
      };
      var cur = { charge: 1, E: 1000, B: 0.5, v: 2.0, v0: 2000, statusWord: '沿直线通过', forceRel: '二力平衡' };
      var tbody = root.querySelector('[data-lab-records]');
      var hint = root.querySelector('[data-lab-record-hint]');
      var view = { H: 0, n: 0, deflect: false, straight: true };
      var phase = 0.3;
      var reduced = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();

      function read() {
        return {
          E: parseFloat(els.E.value),
          B: parseFloat(els.B.value),
          v: parseFloat(els.v.value),
          charge: parseFloat(els.charge.value)
        };
      }
      function setOut(name, text) {
        var el = root.querySelector('[data-lab-output="' + name + '"]');
        if (el) el.textContent = text;
      }
      function setVal(name, text) {
        var el = root.querySelector('[data-lab-value="' + name + '"]');
        if (el) el.textContent = text;
      }
      function countRows() { return tbody.querySelectorAll('tr').length; }

      function trajPoint(tau) {
        var x = 86 + 482 * tau;
        var y = 150;
        if (view.deflect) {
          y = 150 - view.H * (1 - Math.cos(2 * Math.PI * view.n * tau)) / 2;
        }
        return { x: x, y: y };
      }
      function placeParticle(tau) {
        var g = root.querySelector('[data-lab-particle]');
        if (!g) return;
        var pt = trajPoint(tau);
        g.setAttribute('transform', 'translate(' + pt.x.toFixed(2) + ' ' + pt.y.toFixed(2) + ')');
      }

      function render() {
        var p = read();
        var v = p.v * 1000;
        var v0 = p.E / p.B;
        var rel = (v - v0) / v0;
        var straight = Math.abs(v - v0) <= 0.005 * v0;
        var sigma = p.charge;
        var k = straight ? 0 : sigma * rel;
        k = clamp(k, -3, 3);
        var ak = Math.abs(k);
        var H = 0, n = 0;
        if (ak > 1e-9) {
          var Hmag = 62 * Math.sqrt(Math.min(1, ak / 3));
          H = k < 0 ? -Hmag : Hmag;
          n = 482 * ak / (Math.PI * Hmag);
        }
        view.H = H;
        view.n = n;
        view.deflect = ak > 1e-9;
        view.straight = straight;

        var bend = straight ? '不偏转' : (k > 0 ? '向上偏转' : '向下偏转');
        var pass = straight ? '是' : '否';
        var forceRel = straight ? '二力平衡' : (v > v0 ? '洛伦兹力占优' : '电场力占优');
        var statusWord = straight ? '沿直线通过' : bend;
        var relation = straight ? 'v = v₀' : (v > v0 ? 'v > v₀' : 'v < v₀');

        // 轨迹
        var path = '';
        if (!view.deflect) {
          path = '<line x1="86" y1="150" x2="568" y2="150" stroke="#168f7a" stroke-width="2.8" stroke-linecap="round"/>' +
            '<polygon points="570,150 559,145 559,155" fill="#168f7a"/>';
        } else {
          var pts = [];
          for (var s = 0; s <= 180; s++) {
            var pt = trajPoint(s / 180);
            pts.push(pt.x.toFixed(1) + ',' + pt.y.toFixed(1));
          }
          var endPt = trajPoint(1);
          path = '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#c5443d" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>' +
            '<circle cx="' + endPt.x.toFixed(1) + '" cy="' + endPt.y.toFixed(1) + '" r="3.4" fill="#c5443d"/>';
        }

        var ptx = trajPoint(phase);
        var pColor = sigma > 0 ? '#c5443d' : '#0e5a86';
        var pSign = sigma > 0 ? '+' : '−';
        var particle = '<g data-lab-particle transform="translate(' + ptx.x.toFixed(2) + ' ' + ptx.y.toFixed(2) + ')">' +
          '<circle r="8" fill="' + pColor + '" stroke="#ffffff" stroke-width="1.6"/>' +
          '<text x="0" y="4" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">' + pSign + '</text>' +
          '</g>';

        // 匀强电场箭头（上、下两排，竖直向下）
        var eArrows = '';
        var exs = [120, 200, 280, 360, 440, 520];
        for (var i = 0; i < exs.length; i++) {
          eArrows += arrowSvg(exs[i], 48, exs[i], 82, '#d68a1f', 1.8, 7);
          eArrows += arrowSvg(exs[i], 218, exs[i], 252, '#d68a1f', 1.8, 7);
        }
        // 匀强磁场符号 ⊗
        var bSymbols = '';
        var bxs = [140, 220, 300, 380, 460, 540];
        var bys = [118, 182];
        for (var a = 0; a < bxs.length; a++) {
          for (var b = 0; b < bys.length; b++) {
            bSymbols += otimesSvg(bxs[a], bys[b], 6.5, '#8fc3e0', 0.85);
          }
        }

        var status = '运动状态：' + statusWord + '（' + relation + '，v₀ = ' + api.fmt(v0 / 1000, 2) + '×10³ m/s）';
        var svg = [
          '<rect x="0" y="0" width="640" height="300" fill="#ffffff"/>',
          '<rect x="84" y="34" width="492" height="232" fill="#f4fbff"/>',
          '<text x="88" y="18" font-size="12.5" font-weight="700" fill="#10344a">E 竖直向下 ↓　　B 垂直纸面向里 ⊗</text>',
          '<text x="572" y="18" text-anchor="end" font-size="12.5" font-weight="700" fill="' + pColor + '">粒子：' + (sigma > 0 ? '正电荷' : '负电荷') + '</text>',
          '<line x1="84" y1="32" x2="576" y2="32" stroke="#d68a1f" stroke-width="5" stroke-linecap="round"/>',
          '<line x1="84" y1="268" x2="576" y2="268" stroke="#d68a1f" stroke-width="5" stroke-linecap="round"/>',
          '<text x="70" y="37" font-size="15" font-weight="700" fill="#d68a1f">+</text>',
          '<text x="70" y="274" font-size="17" font-weight="700" fill="#d68a1f">−</text>',
          '<g opacity="0.72">' + eArrows + '</g>',
          bSymbols,
          arrowSvg(26, 150, 80, 150, '#10344a', 2.4, 9),
          '<text x="48" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#10344a">v</text>',
          path,
          particle,
          '<text x="320" y="288" text-anchor="middle" font-size="12.5" font-weight="700" fill="#10344a">' + status + '</text>'
        ].join('');
        var svgEl = root.querySelector('[data-lab-visual]');
        if (svgEl) svgEl.innerHTML = svg;

        setOut('v0', api.fmt(v0 / 1000, 2) + '×10³');
        setOut('pass', pass);
        setOut('bend', bend);
        setOut('force', forceRel);
        setVal('E', p.E.toFixed(0) + ' V/m');
        setVal('B', api.fmt(p.B, 2) + ' T');
        setVal('v', api.fmt(p.v, 2) + '×10³ m/s');
        setVal('charge', sigma > 0 ? '正电荷' : '负电荷');
        cur = { charge: sigma, E: p.E, B: p.B, v: p.v, v0: v0, statusWord: statusWord, forceRel: forceRel };
      }

      var inputs = root.querySelectorAll('[data-lab-control]');
      for (var i = 0; i < inputs.length; i++) {
        inputs[i].addEventListener('input', render);
        inputs[i].addEventListener('change', render);
      }

      root.querySelector('[data-lab-action="record"]').addEventListener('click', function () {
        var row = tbody.insertRow(-1);
        var cells = [
          cur.charge > 0 ? '正电荷' : '负电荷',
          cur.E.toFixed(0),
          api.fmt(cur.B, 2),
          api.fmt(cur.v, 2),
          api.fmt(cur.v0, 0),
          cur.statusWord
        ];
        for (var j = 0; j < cells.length; j++) row.insertCell(-1).textContent = cells[j];
        if (hint) hint.textContent = '已记录 ' + countRows() + ' 组';
      });

      root.querySelector('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        if (hint) hint.textContent = '已记录 0 组';
      });

      render();

      if (!reduced) {
        var last = null;
        api.raf(function (ms) {
          if (last === null) last = ms;
          var dt = Math.min(80, ms - last);
          last = ms;
          phase = (phase + dt / 2800) % 1;
          placeParticle(phase);
        });
      }
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T19-lab',
    topicId: 'T19',
    title: '探究感应电流产生的条件与法拉第电磁感应定律',
    type: '教材实验',
    tagline: '改变线圈匝数、磁通量变化率、面积与电阻，探究感应电流产生的条件及 E = N·A·ΔB/Δt。',
    aim: '通过改变线圈匝数 N、磁感应强度变化率 ΔB/Δt 与线圈面积 A，探究感应电动势与磁通量变化率的关系，并用楞次定律判断感应电流的方向。',
    equipment: [
      '可调匀强磁场装置（电磁铁与励磁电源）',
      '多匝线圈（匝数 N、截面积 A 可选）',
      '灵敏电流计（或电流传感器）',
      '定值电阻箱（改变回路总电阻 R）',
      '开关与导线',
      '数据记录表或仿真平台'
    ],
    principle: '当穿过闭合回路的磁通量发生变化时，回路中产生感应电动势；若回路闭合，就有感应电流，这就是电磁感应现象。法拉第电磁感应定律：E = N·ΔΦ/Δt。当磁场方向与线圈平面垂直时，Φ = BA；若面积 A 不变而磁感应强度均匀变化，则 E = N·A·ΔB/Δt。\n\n闭合回路中的感应电流 I = E/R（R 为回路总电阻）。感应电流的方向由楞次定律判断：感应电流的磁场总要阻碍引起感应电流的磁通量的变化。本仿真取磁场垂直纸面向里（⊗）：当磁场增强时，磁通量增加，感应电流的磁场垂直纸面向外，电流为逆时针方向；当磁场减弱时，磁通量减少，感应电流的磁场垂直纸面向里，电流为顺时针方向；若 ΔB/Δt = 0，磁通量不变，不产生感应电流。\n\n仿真为理想模型：磁场均匀、线圈面积全部处于磁场中，忽略线圈自感与导线电阻；取 ΔΦ/Δt = A·ΔB/Δt，E = N·A·ΔB/Δt，R 为回路总电阻。',
    steps: [
      '按图连接多匝线圈、灵敏电流计与电阻箱，组成闭合回路，检查电流表指针是否指零。',
      '保持 N、A、R 不变，把 ΔB/Δt 从 0 逐渐增大到 2.00 T/s，观察电流表指针偏转与读数变化，记录 E 和 I。',
      '保持 ΔB/Δt = 0，观察电流表指针是否偏转，验证磁通量不变时无感应电流。',
      '保持 ΔB/Δt、A、R 不变，改变线圈匝数 N，记录 E，比较 E 与 N 的关系。',
      '保持其他量不变，改变线圈面积 A 或电阻 R，分别记录 E 与 I，比较 E 与 A、I 与 R 的关系。',
      '切换磁场“增强/减弱”，结合楞次定律判断并检验感应电流方向，整理数据归纳结论。'
    ],
    dataProcessing: '记录 N、ΔB/Δt、A、R 及相应的 E、I 与电流方向。先验证 E/(N·A·ΔB/Δt) 是否约为 1；再分别作 E–N、E–ΔB/Δt、E–A 图像，若均为过原点直线，说明 E 与 N、ΔB/Δt、A 成正比；作 I–E 图像，斜率应为 1/R，检验 I = E/R；最后比较不同磁场变化下的电流方向并归纳楞次定律。',
    conclusion: '穿过闭合回路的磁通量发生变化是产生感应电流的条件；在磁场垂直线圈平面且面积不变时，感应电动势 E = N·A·ΔB/Δt，感应电流 I = E/R；感应电流的方向总是阻碍磁通量的变化：磁通量增加时感应电流的磁场与原磁场反向，减小时同向。',
    errors: [
      '磁场边缘不均匀或线圈未完全处于磁场中，有效面积小于线圈面积，使 E 的测量值偏小。',
      '磁场变化率难以严格均匀，且线圈存在自感，电流表读数会滞后或波动；若导线与电表内阻未准确计入 R，I 的计算会有偏差。',
      '改变匝数或面积时回路总电阻也会略有变化，若未控制 R 不变，会影响电流的比较。'
    ],
    notes: [
      '进行定性探究时，应使磁通量变化足够缓慢或使用灵敏电流计；本仿真中 ΔB/Δt = 0 时 E = 0、I = 0，表示磁通量不变。',
      '用楞次定律判断方向时，应先明确原磁场方向及磁通量是增加还是减少，再确定感应电流磁场方向，最后用安培定则判断电流方向。'
    ],
    thinking: [
      { q: 'N = 50 匝、A = 0.020 m² 的线圈放在垂直纸面向里的磁场中，磁感应强度以 0.50 T/s 均匀增加，感应电动势多大？', a: 'E = N·A·ΔB/Δt = 50 × 0.020 × 0.50 = 0.50 V；若 R = 2.0 Ω，则 I = 0.25 A，由楞次定律电流为逆时针方向。' },
      { q: '若磁感应强度保持不变，线圈在磁场中匀速平动（始终完全在磁场内），能否产生感应电流？', a: '不能。穿过线圈的磁通量不变，ΔΦ/Δt = 0，E = 0，无感应电流。' },
      { q: '保持 ΔB/Δt 不变，把回路电阻 R 增大一倍，感应电动势和感应电流如何变化？', a: '感应电动势 E 由磁场变化率和线圈参数决定，与 R 无关，保持不变；电流 I = E/R 变为原来的一半。' }
    ],
    mount: function (root, api) {
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="线圈与电流表探究电磁感应现象示意图"></svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t19-n">线圈匝数 N</label><span class="lab-control-value" data-lab-value="N">50 匝</span></div><input type="range" class="lab-slider" id="t19-n" data-lab-control="N" min="10" max="100" step="5" value="50"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t19-dbdt">磁通量变化率 ΔB/Δt</label><span class="lab-control-value" data-lab-value="dBdt">0.50 T/s</span></div><input type="range" class="lab-slider" id="t19-dbdt" data-lab-control="dBdt" min="0" max="2.00" step="0.05" value="0.50"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t19-a">线圈面积 A</label><span class="lab-control-value" data-lab-value="A">0.020 m²</span></div><input type="range" class="lab-slider" id="t19-a" data-lab-control="A" min="0.005" max="0.050" step="0.001" value="0.020"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t19-r">回路电阻 R</label><span class="lab-control-value" data-lab-value="R">2.0 Ω</span></div><input type="range" class="lab-slider" id="t19-r" data-lab-control="R" min="0.5" max="10.0" step="0.1" value="2.0"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t19-dir">磁场变化（⊗ 向里）</label><span class="lab-control-value" data-lab-value="dirMode">增强</span></div><select class="lab-select" id="t19-dir" data-lab-control="dir"><option value="1" selected>磁场增强</option><option value="-1">磁场减弱</option></select></div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>感应电动势 E</small><b data-lab-output="E">0.500</b><span>V</span></div>',
        '      <div class="lab-readout"><small>感应电流 I</small><b data-lab-output="I">0.250</b><span>A</span></div>',
        '      <div class="lab-readout"><small>磁通量变化率 ΔΦ/Δt</small><b data-lab-output="dPhi">0.0100</b><span>Wb/s</span></div>',
        '      <div class="lab-readout"><small>感应电流方向</small><b data-lab-output="dir">逆时针</b><span>（楞次定律）</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<p class="lab-note">说明：磁场垂直纸面向里（⊗）；用“增强/减弱”选择磁场变化方向，用 |ΔB/Δt| 控制变化快慢。E = N·A·ΔB/Δt，I = E/R，ΔΦ/Δt = A·ΔB/Δt；ΔB/Δt = 0 时磁通量不变，无感应电流。约定：逆时针电流使电流表指针向右偏转，指针偏转角随电流增大而增大。仿真忽略自感与导线电阻。</p>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap"><table class="lab-data-table"><thead><tr><th>N / 匝</th><th>ΔB/Δt /(T/s)</th><th>A / m²</th><th>R / Ω</th><th>E / V</th><th>I / A</th><th>磁场变化</th><th>电流方向</th></tr></thead><tbody data-lab-records></tbody></table></div>'
      ].join('\n');

      var els = {
        N: root.querySelector('[data-lab-control="N"]'),
        dBdt: root.querySelector('[data-lab-control="dBdt"]'),
        A: root.querySelector('[data-lab-control="A"]'),
        R: root.querySelector('[data-lab-control="R"]'),
        dir: root.querySelector('[data-lab-control="dir"]')
      };
      var cur = { N: 50, dBdt: 0.5, A: 0.02, R: 2, E: 0.5, I: 0.25, modeText: '增强', dirText: '逆时针' };
      var tbody = root.querySelector('[data-lab-records]');
      var hint = root.querySelector('[data-lab-record-hint]');
      var view = { target: 0 };
      var needleAngle = 0;
      var reduced = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();

      function read() {
        return {
          N: parseFloat(els.N.value),
          dBdt: parseFloat(els.dBdt.value),
          A: parseFloat(els.A.value),
          R: parseFloat(els.R.value),
          dir: parseFloat(els.dir.value)
        };
      }
      function setOut(name, text) {
        var el = root.querySelector('[data-lab-output="' + name + '"]');
        if (el) el.textContent = text;
      }
      function setVal(name, text) {
        var el = root.querySelector('[data-lab-value="' + name + '"]');
        if (el) el.textContent = text;
      }
      function countRows() { return tbody.querySelectorAll('tr').length; }

      function render() {
        var p = read();
        var mode = p.dir;
        var E = p.N * p.A * p.dBdt;
        var dPhi = p.A * p.dBdt;
        var I = E / p.R;
        var noCurrent = p.dBdt <= 1e-9;
        var dirText = noCurrent ? '无感应电流' : (mode > 0 ? '逆时针' : '顺时针');
        var dirSign = noCurrent ? 0 : (mode > 0 ? 1 : -1);
        view.target = dirSign * 40 * (1 - Math.exp(-I / 0.25));
        if (reduced) needleAngle = view.target;

        // 多匝线圈：用嵌套椭圆弧表示匝数，N 越大可见匝数越多
        var cx = 220, cy = 150, gap = 32 * Math.PI / 180;
        var rings = 2 + Math.round(p.N / 20);
        var arcs = '';
        for (var r = 0; r < rings; r++) {
          var rx = 104 - r * 8;
          var ry = 64 - r * 4.6;
          var ux = cx + rx * Math.cos(gap);
          var uy = cy - ry * Math.sin(gap);
          var lx = cx + rx * Math.cos(gap);
          var ly = cy + ry * Math.sin(gap);
          arcs += '<path d="M ' + ux.toFixed(1) + ' ' + uy.toFixed(1) + ' A ' + rx + ' ' + ry + ' 0 1 0 ' + lx.toFixed(1) + ' ' + ly.toFixed(1) + '" fill="none" stroke="#b5651d" stroke-width="2.6" stroke-linecap="round"/>';
        }
        var leadX = cx + 104 * Math.cos(gap);
        var leadUy = cy - 64 * Math.sin(gap);
        var leadLy = cy + 64 * Math.sin(gap);

        // 感应电流方向箭头（沿外圈：上、左、下三处）
        var arrows = '';
        if (dirSign !== 0) {
          var ac = '#c5443d';
          if (dirSign > 0) {
            arrows += arrowSvg(234, 86, 208, 86, ac, 2.6, 9);
            arrows += arrowSvg(116, 134, 116, 162, ac, 2.6, 9);
            arrows += arrowSvg(206, 214, 232, 214, ac, 2.6, 9);
          } else {
            arrows += arrowSvg(206, 86, 232, 86, ac, 2.6, 9);
            arrows += arrowSvg(116, 162, 116, 134, ac, 2.6, 9);
            arrows += arrowSvg(234, 214, 208, 214, ac, 2.6, 9);
          }
        }

        // 线圈内的磁场符号
        var field = '';
        var fpos = [[200, 130], [240, 130], [220, 150], [200, 170], [240, 170]];
        for (var f = 0; f < fpos.length; f++) {
          field += otimesSvg(fpos[f][0], fpos[f][1], 6, '#8fc3e0', 0.9);
        }

        // 电流表刻度
        var ticks = '';
        var angs = [-40, -20, 0, 20, 40];
        for (var t = 0; t < angs.length; t++) {
          var ang = angs[t] * Math.PI / 180;
          ticks += '<line x1="' + (506 + 29 * Math.sin(ang)).toFixed(1) + '" y1="' + (150 - 29 * Math.cos(ang)).toFixed(1) +
            '" x2="' + (506 + 33.5 * Math.sin(ang)).toFixed(1) + '" y2="' + (150 - 33.5 * Math.cos(ang)).toFixed(1) +
            '" stroke="#5b7b8e" stroke-width="1.5"/>';
        }
        var needle = '<line data-lab-needle x1="506" y1="158" x2="506" y2="126" stroke="#c5443d" stroke-width="2.6" stroke-linecap="round" transform="rotate(' + needleAngle.toFixed(2) + ' 506 158)"/>';

        var statusText = noCurrent
          ? '磁场不变：ΔB/Δt = 0，无感应电流'
          : (mode > 0 ? '磁场增强：B 增大，感应电流逆时针' : '磁场减弱：B 减小，感应电流顺时针');
        var svg = [
          '<rect x="0" y="0" width="640" height="300" fill="#ffffff"/>',
          '<text x="24" y="24" font-size="12.5" fill="#10344a">磁场垂直线圈平面向里（⊗），大小随时间变化</text>',
          '<text x="572" y="42" text-anchor="end" font-size="12.5" font-weight="700" fill="' + (noCurrent ? '#5b7b8e' : '#c5443d') + '">' + statusText + '</text>',
          '<circle cx="220" cy="150" r="112" fill="rgba(22,143,122,0.045)"/>',
          field,
          arcs,
          arrows,
          '<path d="M ' + leadX.toFixed(1) + ' ' + leadUy.toFixed(1) + ' H 506" fill="none" stroke="#0e5a86" stroke-width="2.4" stroke-linecap="round"/>',
          '<path d="M ' + leadX.toFixed(1) + ' ' + leadLy.toFixed(1) + ' H 506" fill="none" stroke="#0e5a86" stroke-width="2.4" stroke-linecap="round"/>',
          '<rect x="394" y="175.9" width="32" height="16" rx="3" fill="#ffffff" stroke="#0e5a86" stroke-width="2.2"/>',
          '<text x="410" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0e5a86">R = ' + api.fmt(p.R, 1) + ' Ω</text>',
          '<circle cx="506" cy="150" r="34" fill="#ffffff" stroke="#0e5a86" stroke-width="2.6"/>',
          ticks,
          needle,
          '<circle cx="506" cy="158" r="3.6" fill="#10344a"/>',
          '<text x="506" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0e5a86">A</text>',
          '<text x="506" y="210" text-anchor="middle" font-size="11.5" fill="#10344a">电流表</text>',
          '<text x="220" y="242" text-anchor="middle" font-size="11.5" fill="#10344a">线圈：N = ' + p.N.toFixed(0) + ' 匝，A = ' + p.A.toFixed(3) + ' m²</text>',
          '<text x="320" y="282" text-anchor="middle" font-size="12.5" font-weight="700" fill="#10344a">E = ' + sig3(E) + ' V，I = ' + sig3(I) + ' A，ΔΦ/Δt = ' + sig3(dPhi) + ' Wb/s</text>'
        ].join('');
        var svgEl = root.querySelector('[data-lab-visual]');
        if (svgEl) svgEl.innerHTML = svg;

        setOut('E', sig3(E));
        setOut('I', sig3(I));
        setOut('dPhi', sig3(dPhi));
        setOut('dir', dirText);
        setVal('N', p.N.toFixed(0) + ' 匝');
        setVal('dBdt', api.fmt(p.dBdt, 2) + ' T/s');
        setVal('A', p.A.toFixed(3) + ' m²');
        setVal('R', api.fmt(p.R, 1) + ' Ω');
        setVal('dirMode', mode > 0 ? '增强' : '减弱');
        cur = { N: p.N, dBdt: p.dBdt, A: p.A, R: p.R, E: E, I: I, modeText: mode > 0 ? '增强' : '减弱', dirText: dirText };
      }

      var inputs = root.querySelectorAll('[data-lab-control]');
      for (var i = 0; i < inputs.length; i++) {
        inputs[i].addEventListener('input', render);
        inputs[i].addEventListener('change', render);
      }

      root.querySelector('[data-lab-action="record"]').addEventListener('click', function () {
        var row = tbody.insertRow(-1);
        var cells = [
          cur.N.toFixed(0),
          api.fmt(cur.dBdt, 2),
          cur.A.toFixed(3),
          api.fmt(cur.R, 1),
          sig3(cur.E),
          sig3(cur.I),
          cur.modeText,
          cur.dirText
        ];
        for (var j = 0; j < cells.length; j++) row.insertCell(-1).textContent = cells[j];
        if (hint) hint.textContent = '已记录 ' + countRows() + ' 组';
      });

      root.querySelector('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        if (hint) hint.textContent = '已记录 0 组';
      });

      render();

      if (!reduced) {
        api.raf(function () {
          var diff = view.target - needleAngle;
          if (Math.abs(diff) > 0.05) {
            needleAngle += diff * 0.16;
            var needle = root.querySelector('[data-lab-needle]');
            if (needle) needle.setAttribute('transform', 'rotate(' + needleAngle.toFixed(2) + ' 506 158)');
          }
        });
      }
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T20-lab',
    topicId: 'T20',
    title: '探究导体棒切割磁感线时的能量转化',
    type: '模型探究',
    tagline: '改变磁感应强度、导体棒长度、运动速度与电阻，探究感应电动势及机械能与电能的转化关系。',
    aim: '通过改变 B、L、v、R，观察感应电动势、感应电流、安培力与功率的变化，理解导体棒匀速切割磁感线时机械能转化为电能的规律，验证 P机 = P电。',
    equipment: [
      '虚拟仿真实验平台（M4-T20 导体棒切割磁感线模块）',
      '水平平行光滑导轨（间距 L 可调）',
      '导体棒（长度 L，电阻不计）',
      '定值电阻 R（可调）',
      '匀强磁场装置（B 垂直导轨平面向里）',
      '电压表、电流表与数据记录表'
    ],
    principle: '导体棒垂直放置在光滑平行导轨上，与电阻 R 组成闭合回路，导轨平面内有垂直纸面向里的匀强磁场 B。当导体棒以速度 v 垂直切割磁感线时，产生的感应电动势 E = BLv。回路中的感应电流 I = E/R = BLv/R。\n\n由左手定则，导体棒受到的安培力方向与运动方向相反（向左），大小 F安 = BIL = B²L²v/R。要使导体棒匀速运动，需施加与安培力等大反向的外力 F外 = F安。外力做功的功率（机械功率）P机 = F外·v = F安·v = B²L²v²/R；回路的电功率 P电 = E²/R = B²L²v²/R。理想情况下 P机 = P电，即外力克服安培力所做的机械功全部转化为电能，再通过电阻以焦耳热的形式释放。\n\n本仿真忽略导轨与导体棒的电阻、摩擦及空气阻力，回路总电阻为 R，磁场均匀且导体棒始终垂直导轨。',
    steps: [
      '调节 B = 0.50 T、L = 0.50 m、v = 2.0 m/s、R = 1.0 Ω，观察导体棒运动方向与感应电流方向，读出 E、I、F安、P电、P机。',
      '保持 L、v、R 不变，改变磁感应强度 B，记录 E、I、F安、P电，比较它们与 B 的关系。',
      '保持 B、v、R 不变，改变导体棒长度 L，记录数据，比较 E 与 L 的关系。',
      '保持 B、L、R 不变，改变导体棒速度 v，记录数据，比较 E、I、F安、P电 与 v 的关系。',
      '保持 B、L、v 不变，改变电阻 R，记录数据，观察 E 是否改变以及 I、P电 的变化。',
      '比较每组数据的 P机 与 P电，结合能的转化与守恒归纳导体棒切割磁感线时的能量转化关系。'
    ],
    dataProcessing: '根据记录的数据检验 E = BLv、I = E/R、F安 = B²L²v/R、P电 = E²/R、P机 = F安·v 是否成立。分别作 E–B、E–L、E–v 图像，若均为过原点直线，说明 E 与 B、L、v 成正比；比较每一组 P机 与 P电，若二者相等，说明机械功率全部转化为电功率。',
    conclusion: '导体棒垂直切割磁感线时产生感应电动势 E = BLv，感应电流 I = BLv/R，受到的安培力阻碍相对运动，大小 F安 = B²L²v/R；为维持匀速运动，外力做功的功率 P机 = F安·v 等于回路消耗的电功率 P电 = E²/R = B²L²v²/R，机械能全部转化为电能。',
    errors: [
      '导体棒与导轨存在电阻或接触电阻，回路总电阻大于 R，使电流和电功率的测量值偏小，且部分电能转化为接触处内能。',
      '导体棒速度不稳定或磁场边缘不均匀，会使 E 与 F安 波动；若导轨不水平或存在摩擦，外力还需克服摩擦做功，P机 将大于 P电。',
      '运动过程中导体棒切割磁感线产生安培力阻碍运动，若没有外力维持，速度会减小，不能直接套用匀速公式。'
    ],
    notes: [
      '安培力的方向可用左手定则判断：磁感线穿入手心，四指指向电流方向，拇指所指即安培力方向；本模型中安培力总是阻碍导体棒的相对运动。',
      '能量转化具有方向性：外力克服安培力做功，把机械能转化为电能；若撤去外力，导体棒动能减少并转化为电能，最终停止。'
    ],
    thinking: [
      { q: 'B = 0.50 T、L = 0.50 m、v = 2.0 m/s、R = 1.0 Ω 时，感应电动势和安培力各多大？', a: 'E = BLv = 0.50 × 0.50 × 2.0 = 0.500 V；I = E/R = 0.500 A；F安 = BIL = 0.50 × 0.500 × 0.50 = 0.125 N。' },
      { q: '保持 B、L、v 不变，把 R 增大为原来的 2 倍，E、I、F安、P电 如何变化？', a: 'E = BLv 不变；I = E/R 减半；F安 = BIL 减半；P电 = E²/R 减半。' },
      { q: '若导体棒匀速运动的速度增大为原来的 2 倍，维持匀速运动所需外力的功率变为原来的几倍？', a: 'E ∝ v，I ∝ v，F安 = BIL ∝ v，故 P机 = F安·v ∝ v²，变为原来的 4 倍。' }
    ],
    mount: function (root, api) {
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="导体棒在匀强磁场中沿导轨切割磁感线示意图"></svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t20-b">磁感应强度 B</label><span class="lab-control-value" data-lab-value="B">0.50 T</span></div><input type="range" class="lab-slider" id="t20-b" data-lab-control="B" min="0.10" max="1.00" step="0.05" value="0.50"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t20-l">导体棒长度 L</label><span class="lab-control-value" data-lab-value="L">0.50 m</span></div><input type="range" class="lab-slider" id="t20-l" data-lab-control="L" min="0.20" max="1.00" step="0.05" value="0.50"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t20-v">导体棒速度 v</label><span class="lab-control-value" data-lab-value="v">2.0 m/s</span></div><input type="range" class="lab-slider" id="t20-v" data-lab-control="v" min="0.5" max="5.0" step="0.1" value="2.0"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t20-r">回路电阻 R</label><span class="lab-control-value" data-lab-value="R">1.0 Ω</span></div><input type="range" class="lab-slider" id="t20-r" data-lab-control="R" min="0.5" max="5.0" step="0.1" value="1.0"></div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>感应电动势 E = BLv</small><b data-lab-output="E">0.500</b><span>V</span></div>',
        '      <div class="lab-readout"><small>感应电流 I = E/R</small><b data-lab-output="I">0.500</b><span>A</span></div>',
        '      <div class="lab-readout"><small>安培力 F安 = B²L²v/R</small><b data-lab-output="F">0.125</b><span>N</span></div>',
        '      <div class="lab-readout"><small>电功率 P电 = E²/R</small><b data-lab-output="Pe">0.250</b><span>W</span></div>',
        '      <div class="lab-readout"><small>机械功率 P机 = F安·v</small><b data-lab-output="Pm">0.250</b><span>W</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<p class="lab-note">说明：导轨光滑且电阻不计，导体棒电阻不计，回路总电阻为 R；磁场垂直纸面向里（⊗），棒以速度 v 向右匀速运动。E = BLv，I = E/R，F安 = BIL = B²L²v/R，P电 = E²/R = I²R，P机 = F安·v。理想情况下 P机 = P电，机械能全部转化为电能；图中绿色箭头与运动光点表示感应电流方向（屏面逆时针）。</p>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap"><table class="lab-data-table"><thead><tr><th>B / T</th><th>L / m</th><th>v /(m/s)</th><th>R / Ω</th><th>E / V</th><th>I / A</th><th>F安 / N</th><th>P电 / W</th></tr></thead><tbody data-lab-records></tbody></table></div>'
      ].join('\n');

      var els = {
        B: root.querySelector('[data-lab-control="B"]'),
        L: root.querySelector('[data-lab-control="L"]'),
        v: root.querySelector('[data-lab-control="v"]'),
        R: root.querySelector('[data-lab-control="R"]')
      };
      var cur = { B: 0.5, L: 0.5, v: 2, R: 1, E: 0.5, I: 0.5, F: 0.125, Pe: 0.25 };
      var tbody = root.querySelector('[data-lab-records]');
      var hint = root.querySelector('[data-lab-record-hint]');
      var view = { xRod: 360, loopTotal: 720 };
      var phase = 0.12;
      var reduced = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();

      function read() {
        return {
          B: parseFloat(els.B.value),
          L: parseFloat(els.L.value),
          v: parseFloat(els.v.value),
          R: parseFloat(els.R.value)
        };
      }
      function setOut(name, text) {
        var el = root.querySelector('[data-lab-output="' + name + '"]');
        if (el) el.textContent = text;
      }
      function setVal(name, text) {
        var el = root.querySelector('[data-lab-value="' + name + '"]');
        if (el) el.textContent = text;
      }
      function countRows() { return tbody.querySelectorAll('tr').length; }

      // 电流回路：沿导体棒向上 → 上导轨向左 → 经电阻向下 → 下导轨向右（屏面逆时针）
      function dotPoint(s) {
        var xr = view.xRod;
        var topLen = xr - 100;
        var d = s * view.loopTotal;
        if (d < 100) return { x: xr, y: 220 - d };
        d -= 100;
        if (d < topLen) return { x: xr - d, y: 120 };
        d -= topLen;
        if (d < 100) return { x: 100, y: 120 + d };
        d -= 100;
        return { x: 100 + d, y: 220 };
      }
      function updateDots() {
        var g = root.querySelector('[data-lab-dots]');
        if (!g) return;
        var s = '';
        for (var k = 0; k < 10; k++) {
          var pt = dotPoint((phase + k / 10) % 1);
          s += '<circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="3.4" fill="#168f7a"/>';
        }
        g.innerHTML = s;
      }

      function render() {
        var p = read();
        var E = p.B * p.L * p.v;
        var I = E / p.R;
        var F = p.B * p.B * p.L * p.L * p.v / p.R;
        var Pe = E * E / p.R;
        var Pm = F * p.v;
        var xRod = 320 + (p.v - 0.5) / 4.5 * 120;
        view.xRod = xRod;
        view.loopTotal = 2 * (xRod - 100) + 200;

        var field = '';
        var fxs = [240, 290, 340, 390, 440, 490];
        var fys = [146, 194];
        for (var a = 0; a < fxs.length; a++) {
          for (var b = 0; b < fys.length; b++) {
            field += otimesSvg(fxs[a], fys[b], 6.5, '#8fc3e0', 0.85);
          }
        }

        var svg = [
          '<rect x="0" y="0" width="640" height="300" fill="#ffffff"/>',
          '<text x="24" y="24" font-size="12.5" font-weight="700" fill="#10344a">B 垂直纸面向里（⊗），导体棒向右运动</text>',
          '<text x="616" y="24" text-anchor="end" font-size="12.5" font-weight="700" fill="#10344a">P机 = P电 = ' + sig3(Pe) + ' W</text>',
          '<rect x="200" y="88" width="350" height="160" fill="#f4fbff" stroke="#d7e8f3" stroke-width="1.5"/>',
          field,
          '<line x1="100" y1="120" x2="550" y2="120" stroke="#5b7b8e" stroke-width="4" stroke-linecap="round"/>',
          '<line x1="100" y1="220" x2="550" y2="220" stroke="#5b7b8e" stroke-width="4" stroke-linecap="round"/>',
          '<line x1="100" y1="120" x2="100" y2="152" stroke="#5b7b8e" stroke-width="4" stroke-linecap="round"/>',
          '<line x1="100" y1="188" x2="100" y2="220" stroke="#5b7b8e" stroke-width="4" stroke-linecap="round"/>',
          '<line x1="' + xRod.toFixed(1) + '" y1="102" x2="' + xRod.toFixed(1) + '" y2="238" stroke="#c5443d" stroke-width="9" stroke-linecap="round"/>',
          '<g data-lab-dots></g>',
          '<rect x="88" y="152" width="24" height="36" rx="3" fill="#ffffff" stroke="#0e5a86" stroke-width="2.4"/>',
          arrowSvg(312, 120, 284, 120, '#168f7a', 2.8, 9),
          arrowSvg(288, 220, 316, 220, '#168f7a', 2.8, 9),
          arrowSvg(xRod - 12, 178, xRod - 12, 152, '#168f7a', 2.8, 9),
          '<text x="' + (xRod - 22).toFixed(1) + '" y="171" text-anchor="end" font-size="12" font-weight="700" fill="#168f7a">I</text>',
          arrowSvg(xRod, 70, xRod + 56, 70, '#d68a1f', 2.8, 9),
          '<text x="' + (xRod + 28).toFixed(1) + '" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#d68a1f">v</text>',
          '<text x="100" y="256" text-anchor="middle" font-size="12" font-weight="700" fill="#0e5a86">R = ' + api.fmt(p.R, 1) + ' Ω</text>',
          '<text x="' + xRod.toFixed(1) + '" y="256" text-anchor="middle" font-size="12" font-weight="700" fill="#c5443d">L = ' + api.fmt(p.L, 2) + ' m</text>',
          '<text x="320" y="284" text-anchor="middle" font-size="12.5" font-weight="700" fill="#10344a">E = BLv = ' + sig3(E) + ' V，I = E/R = ' + sig3(I) + ' A，F安 = B²L²v/R = ' + sig3(F) + ' N，P电 = E²/R = ' + sig3(Pe) + ' W</text>'
        ].join('');
        var svgEl = root.querySelector('[data-lab-visual]');
        if (svgEl) svgEl.innerHTML = svg;
        updateDots();

        setOut('E', sig3(E));
        setOut('I', sig3(I));
        setOut('F', sig3(F));
        setOut('Pe', sig3(Pe));
        setOut('Pm', sig3(Pm));
        setVal('B', api.fmt(p.B, 2) + ' T');
        setVal('L', api.fmt(p.L, 2) + ' m');
        setVal('v', api.fmt(p.v, 1) + ' m/s');
        setVal('R', api.fmt(p.R, 1) + ' Ω');
        cur = { B: p.B, L: p.L, v: p.v, R: p.R, E: E, I: I, F: F, Pe: Pe };
      }

      var inputs = root.querySelectorAll('[data-lab-control]');
      for (var i = 0; i < inputs.length; i++) {
        inputs[i].addEventListener('input', render);
        inputs[i].addEventListener('change', render);
      }

      root.querySelector('[data-lab-action="record"]').addEventListener('click', function () {
        var row = tbody.insertRow(-1);
        var cells = [
          api.fmt(cur.B, 2),
          api.fmt(cur.L, 2),
          api.fmt(cur.v, 1),
          api.fmt(cur.R, 1),
          sig3(cur.E),
          sig3(cur.I),
          sig3(cur.F),
          sig3(cur.Pe)
        ];
        for (var j = 0; j < cells.length; j++) row.insertCell(-1).textContent = cells[j];
        if (hint) hint.textContent = '已记录 ' + countRows() + ' 组';
      });

      root.querySelector('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        if (hint) hint.textContent = '已记录 0 组';
      });

      render();

      if (!reduced) {
        var last = null;
        api.raf(function (ms) {
          if (last === null) last = ms;
          var dt = Math.min(80, ms - last);
          last = ms;
          phase = (phase + dt / 2200) % 1;
          updateDots();
        });
      }
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T21-lab',
    topicId: 'T21',
    title: '探究变压器电压与匝数的关系',
    type: '教材实验',
    tagline: '改变原、副线圈匝数、输入电压与负载电阻，探究理想变压器的电压比、电流比与功率关系。',
    aim: '通过改变原线圈匝数 n₁、副线圈匝数 n₂、原线圈电压 U₁ 和负载电阻 R，探究理想变压器副线圈电压与匝数的关系，理解电压比、电流比及输入功率与输出功率的关系。',
    equipment: [
      '可拆卸变压器实验装置（闭合铁芯，原、副线圈可换）',
      '多抽头原线圈与副线圈（匝数可读）',
      '低压交流电源（0～24 V 可调）',
      '交流电压表（或数字电压表）',
      '交流电流表与定值电阻箱（负载 R）',
      '导线与数据记录表'
    ],
    principle: '理想变压器铁芯闭合、无漏磁，且不计铁芯与线圈的损耗。原线圈接入交流电压 U₁，在铁芯中产生交变磁通，使副线圈两端产生交流电压 U₂。由法拉第电磁感应定律，每匝线圈的电压相同，因此 U₁/U₂ = n₁/n₂，即 U₂ = (n₂/n₁)U₁。\n\n副线圈接负载电阻 R，副线圈电流 I₂ = U₂/R。理想变压器输入功率等于输出功率，即 U₁I₁ = U₂I₂，因此 I₁ = (n₂/n₁)I₂，P = U₁I₁ = U₂I₂。\n\n当 n₂ < n₁ 时 U₂ < U₁，为降压变压器；当 n₂ > n₁ 时 U₂ > U₁，为升压变压器；当 n₂ = n₁ 时 U₂ = U₁，为等压隔离变压器。本仿真只研究电压、电流与匝数的有效值关系，不涉及相位与频率变化，取输入电压 U₁ 为有效值。',
    steps: [
      '按图连接原线圈、副线圈、交流电源与负载电阻，记录 n₁ = 400 匝、n₂ = 200 匝、U₁ = 12 V、R = 20 Ω，读出 U₂、I₂、I₁ 与 P。',
      '保持 n₁、n₂、U₁ 不变，改变负载电阻 R，观察 U₂ 是否变化，记录 I₂、I₁、P 的变化。',
      '保持 n₁、U₁、R 不变，改变副线圈匝数 n₂，记录 U₂、I₂、I₁、P，比较 U₂ 与 n₂ 的关系。',
      '保持 n₂、U₁、R 不变，改变原线圈匝数 n₁，记录数据，比较 U₂ 与 n₁ 的关系。',
      '比较 U₁/U₂ 与 n₁/n₂、I₁/I₂ 与 n₂/n₁，验证理想变压器的电压比与电流比关系。',
      '计算每一组 U₁I₁ 与 U₂I₂，比较输入功率与输出功率，并结合 n₂ 与 n₁ 的大小判断变压器类型。'
    ],
    dataProcessing: '记录 n₁、n₂、U₁、R、U₂、I₂、I₁、P。分别计算 U₁/U₂ 与 n₁/n₂、I₁/I₂ 与 n₂/n₁，若二者近似相等，说明电压比等于匝数比、电流比等于匝数反比；计算 U₁I₁ 与 U₂I₂，若二者近似相等，说明理想变压器输入功率等于输出功率。作 U₂–n₂ 图像（n₁、U₁ 不变），应为过原点的直线，斜率 U₁/n₁；再作 U₂–U₁ 图像（n₁、n₂ 不变），应为过原点的直线。',
    conclusion: '理想变压器的副线圈电压 U₂ = (n₂/n₁)U₁，电压比等于匝数比 U₁/U₂ = n₁/n₂；副线圈电流 I₂ = U₂/R，原线圈电流 I₁ = (n₂/n₁)I₂，电流比等于匝数的反比；输入功率等于输出功率，P = U₁I₁ = U₂I₂。n₂ < n₁ 时为降压变压器，n₂ > n₁ 时为升压变压器，n₂ = n₁ 时为等压隔离变压器。',
    errors: [
      '实际变压器存在漏磁、铁芯涡流与线圈电阻损耗，输出功率小于输入功率，实测电压比、电流比会偏离匝数比。',
      '若铁芯未闭合或交流电频率过低，磁通泄漏明显；若匝数读取有误或电表未校准，也会带来系统误差。',
      '实际线圈电阻会分压，使 U₂ 随负载电流增大而略有下降；理想模型忽略该效应，因此本仿真 U₂ 与 R 无关。'
    ],
    notes: [
      '变压器只能改变交流电压，不能改变恒定直流电压；本实验使用低压交流电源，注意安全，不要触碰裸露接线柱。',
      '原线圈匝数多、导线较细，副线圈匝数少、导线较粗；升压变压器中副线圈电流较小，可由 P = UI 与匝数比共同判断。'
    ],
    thinking: [
      { q: 'n₁ = 400 匝、n₂ = 200 匝，原线圈接 12 V 交流电压，副线圈电压是多少？', a: 'U₂ = (n₂/n₁)U₁ = (200/400) × 12 = 6.00 V，该变压器为降压变压器。' },
      { q: '在上一问中若负载电阻 R = 20 Ω，原、副线圈电流各是多少？输入功率多大？', a: 'I₂ = U₂/R = 6.00/20 = 0.300 A；I₁ = (n₂/n₁)I₂ = 0.5 × 0.300 = 0.150 A；P = U₁I₁ = 12 × 0.150 = 1.80 W = U₂I₂。' },
      { q: '保持 U₁、n₁、R 不变，把副线圈匝数 n₂ 增大为原来的 2 倍，U₂、I₂、I₁、P 各如何变化？', a: 'U₂ = (n₂/n₁)U₁ 变为原来的 2 倍；I₂ = U₂/R 变为 2 倍；I₁ = (n₂/n₁)I₂ 变为 4 倍；P = U₁I₁ 变为 4 倍。' }
    ],
    mount: function (root, api) {
      root.innerHTML = [
        '<div class="lab-sim-grid">',
        '  <div class="lab-stage">',
        '    <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="理想变压器铁芯、原副线圈与负载电阻示意图"></svg>',
        '  </div>',
        '  <div class="lab-panel">',
        '    <div class="lab-controls">',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t21-n1">原线圈匝数 n₁</label><span class="lab-control-value" data-lab-value="n1">400 匝</span></div><input type="range" class="lab-slider" id="t21-n1" data-lab-control="n1" min="200" max="1000" step="50" value="400"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t21-n2">副线圈匝数 n₂</label><span class="lab-control-value" data-lab-value="n2">200 匝</span></div><input type="range" class="lab-slider" id="t21-n2" data-lab-control="n2" min="100" max="600" step="50" value="200"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t21-u1">原线圈电压 U₁</label><span class="lab-control-value" data-lab-value="u1">12 V</span></div><input type="range" class="lab-slider" id="t21-u1" data-lab-control="u1" min="5" max="24" step="1" value="12"></div>',
        '      <div class="lab-control"><div class="lab-control-head"><label for="t21-r">负载电阻 R</label><span class="lab-control-value" data-lab-value="r">20 Ω</span></div><input type="range" class="lab-slider" id="t21-r" data-lab-control="r" min="10" max="100" step="5" value="20"></div>',
        '    </div>',
        '    <div class="lab-readouts">',
        '      <div class="lab-readout"><small>副线圈电压 U₂</small><b data-lab-output="U2">6.00</b><span>V</span></div>',
        '      <div class="lab-readout"><small>副线圈电流 I₂</small><b data-lab-output="I2">0.300</b><span>A</span></div>',
        '      <div class="lab-readout"><small>原线圈电流 I₁</small><b data-lab-output="I1">0.150</b><span>A</span></div>',
        '      <div class="lab-readout"><small>输入功率 P = U₁I₁</small><b data-lab-output="P">1.80</b><span>W</span></div>',
        '      <div class="lab-readout"><small>变压器类型</small><b data-lab-output="type">降压</b><span data-lab-value="typeSpan">n₂ &lt; n₁</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<p class="lab-note">说明：理想变压器无漏磁、无铁芯与线圈损耗，原、副线圈电压比等于匝数比：U₁/U₂ = n₁/n₂，即 U₂ = (n₂/n₁)U₁；I₂ = U₂/R，I₁ = (n₂/n₁)I₂；输入功率等于输出功率，P = U₁I₁ = U₂I₂。本仿真用交变铁芯磁通示意能量传递，不涉及相位与频率。</p>',
        '<div class="lab-record-bar">',
        '  <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>',
        '  <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>',
        '  <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>',
        '</div>',
        '<div class="lab-table-wrap"><table class="lab-data-table"><thead><tr><th>n₁ / 匝</th><th>n₂ / 匝</th><th>U₁ / V</th><th>R / Ω</th><th>U₂ / V</th><th>I₂ / A</th><th>I₁ / A</th><th>P / W</th></tr></thead><tbody data-lab-records></tbody></table></div>'
      ].join('\n');

      var els = {
        n1: root.querySelector('[data-lab-control="n1"]'),
        n2: root.querySelector('[data-lab-control="n2"]'),
        u1: root.querySelector('[data-lab-control="u1"]'),
        r: root.querySelector('[data-lab-control="r"]')
      };
      var cur = { n1: 400, n2: 200, u1: 12, r: 20, U2: 6, I2: 0.3, I1: 0.15, P: 1.8, typeText: '降压' };
      var tbody = root.querySelector('[data-lab-records]');
      var hint = root.querySelector('[data-lab-record-hint]');
      var phase = 0.05;
      var reduced = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();

      function read() {
        return {
          n1: parseFloat(els.n1.value),
          n2: parseFloat(els.n2.value),
          u1: parseFloat(els.u1.value),
          r: parseFloat(els.r.value)
        };
      }
      function setOut(name, text) {
        var el = root.querySelector('[data-lab-output="' + name + '"]');
        if (el) el.textContent = text;
      }
      function setVal(name, text) {
        var el = root.querySelector('[data-lab-value="' + name + '"]');
        if (el) el.textContent = text;
      }
      function countRows() { return tbody.querySelectorAll('tr').length; }

      // 铁芯中心线：左 272.5、右 367.5、上 75、下 225（周长 490）
      function fluxPoint(s) {
        var d = s * 490;
        if (d < 95) return { x: 272.5 + d, y: 75 };
        d -= 95;
        if (d < 150) return { x: 367.5, y: 75 + d };
        d -= 150;
        if (d < 95) return { x: 367.5 - d, y: 225 };
        d -= 95;
        return { x: 272.5, y: 225 - d };
      }
      function updateFlux() {
        var g = root.querySelector('[data-lab-flux]');
        if (!g) return;
        var s = '';
        for (var k = 0; k < 14; k++) {
          var pt = fluxPoint((phase + k / 14) % 1);
          s += '<circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="3.1" fill="#1f8bc4" opacity="0.9"/>';
        }
        g.innerHTML = s;
      }
      function coilArcs(baseX, ctrlX, turns, color) {
        var out = '';
        var yTop = 78, yBot = 222;
        var h = (yBot - yTop) / turns;
        for (var k = 0; k < turns; k++) {
          var ya = yTop + k * h;
          var yb = ya + h;
          var mid = (ya + yb) / 2;
          out += '<path d="M ' + baseX + ' ' + ya.toFixed(1) + ' Q ' + ctrlX + ' ' + mid.toFixed(1) + ' ' + baseX + ' ' + yb.toFixed(1) + '" fill="none" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/>';
        }
        return out;
      }

      function render() {
        var p = read();
        var ratio = p.n2 / p.n1;
        var U2 = ratio * p.u1;
        var I2 = U2 / p.r;
        var I1 = ratio * I2;
        var P = p.u1 * I1;
        var typeText, typeSpan, statusText;
        if (Math.abs(ratio - 1) < 1e-9) {
          typeText = '等压隔离';
          typeSpan = 'n₂ = n₁';
          statusText = '等压隔离：U₂ = U₁';
        } else if (ratio < 1) {
          typeText = '降压';
          typeSpan = 'n₂ < n₁';
          statusText = '降压变压器：U₂ < U₁';
        } else {
          typeText = '升压';
          typeSpan = 'n₂ > n₁';
          statusText = '升压变压器：U₂ > U₁';
        }

        var turns1 = 4 + Math.round((p.n1 - 200) / 100);
        var turns2 = 3 + Math.round((p.n2 - 100) / 100);

        var svg = [
          '<rect x="0" y="0" width="640" height="300" fill="#ffffff"/>',
          '<text x="24" y="24" font-size="12.5" font-weight="700" fill="#10344a">探究变压器电压与匝数的关系：U₂ = (n₂/n₁)U₁</text>',
          '<text x="616" y="24" text-anchor="end" font-size="12.5" font-weight="700" fill="#c5443d">' + statusText + '</text>',
          // 闭合铁芯
          '<path d="M 255 55 H 385 V 245 H 255 Z M 290 95 V 205 H 350 V 95 Z" fill="#dbe7ef" fill-rule="evenodd" stroke="#5b7b8e" stroke-width="2.2" stroke-linejoin="round"/>',
          '<g data-lab-flux></g>',
          '<text x="320" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="#5b7b8e">闭合铁芯</text>',
          '<text x="320" y="164" text-anchor="middle" font-size="10.5" fill="#1f8bc4">交变磁通</text>',
          // 原线圈
          coilArcs(251, 225, turns1, '#0e5a86'),
          // 副线圈
          coilArcs(389, 415, turns2, '#168f7a'),
          // 原边导线与交流电源
          '<path d="M 150 120 V 78 H 251" fill="none" stroke="#0e5a86" stroke-width="2.4" stroke-linecap="round"/>',
          '<path d="M 150 180 V 222 H 251" fill="none" stroke="#0e5a86" stroke-width="2.4" stroke-linecap="round"/>',
          '<circle cx="150" cy="150" r="30" fill="#ffffff" stroke="#0e5a86" stroke-width="2.6"/>',
          '<path d="M 132 150 Q 141 132 150 150 T 168 150" fill="none" stroke="#c5443d" stroke-width="2.6" stroke-linecap="round"/>',
          '<text x="106" y="154" text-anchor="end" font-size="11.5" fill="#5b7b8e">交流电源</text>',
          '<text x="150" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#0e5a86">U₁ = ' + p.u1.toFixed(0) + ' V</text>',
          // 副边导线与负载电阻
          '<path d="M 389 78 H 480 V 128" fill="none" stroke="#168f7a" stroke-width="2.4" stroke-linecap="round"/>',
          '<path d="M 480 172 V 222 H 389" fill="none" stroke="#168f7a" stroke-width="2.4" stroke-linecap="round"/>',
          '<rect x="468" y="128" width="24" height="44" rx="3" fill="#ffffff" stroke="#0e5a86" stroke-width="2.4"/>',
          '<text x="432" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#168f7a">U₂ = ' + api.fmt(U2, 2) + ' V</text>',
          '<text x="510" y="146" font-size="12" font-weight="700" fill="#0e5a86">R = ' + p.r.toFixed(0) + ' Ω</text>',
          '<text x="510" y="164" font-size="11" fill="#5b7b8e">负载电阻</text>',
          // 线圈标注与功率
          '<text x="198" y="264" text-anchor="middle" font-size="11.5" fill="#0e5a86">原线圈 n₁ = ' + p.n1.toFixed(0) + ' 匝</text>',
          '<text x="442" y="264" text-anchor="middle" font-size="11.5" fill="#168f7a">副线圈 n₂ = ' + p.n2.toFixed(0) + ' 匝</text>',
          '<text x="320" y="286" text-anchor="middle" font-size="12.5" font-weight="700" fill="#10344a">P = U₁I₁ = U₂I₂ = ' + sig3(P) + ' W（理想变压器）</text>'
        ].join('');
        var svgEl = root.querySelector('[data-lab-visual]');
        if (svgEl) svgEl.innerHTML = svg;
        updateFlux();

        setOut('U2', api.fmt(U2, 2));
        setOut('I2', sig3(I2));
        setOut('I1', sig3(I1));
        setOut('P', sig3(P));
        setOut('type', typeText);
        setVal('typeSpan', typeSpan);
        setVal('n1', p.n1.toFixed(0) + ' 匝');
        setVal('n2', p.n2.toFixed(0) + ' 匝');
        setVal('u1', p.u1.toFixed(0) + ' V');
        setVal('r', p.r.toFixed(0) + ' Ω');
        cur = { n1: p.n1, n2: p.n2, u1: p.u1, r: p.r, U2: U2, I2: I2, I1: I1, P: P, typeText: typeText };
      }

      var inputs = root.querySelectorAll('[data-lab-control]');
      for (var i = 0; i < inputs.length; i++) {
        inputs[i].addEventListener('input', render);
        inputs[i].addEventListener('change', render);
      }

      root.querySelector('[data-lab-action="record"]').addEventListener('click', function () {
        var row = tbody.insertRow(-1);
        var cells = [
          cur.n1.toFixed(0),
          cur.n2.toFixed(0),
          cur.u1.toFixed(0),
          cur.r.toFixed(0),
          api.fmt(cur.U2, 2),
          sig3(cur.I2),
          sig3(cur.I1),
          sig3(cur.P)
        ];
        for (var j = 0; j < cells.length; j++) row.insertCell(-1).textContent = cells[j];
        if (hint) hint.textContent = '已记录 ' + countRows() + ' 组';
      });

      root.querySelector('[data-lab-action="clear"]').addEventListener('click', function () {
        tbody.innerHTML = '';
        if (hint) hint.textContent = '已记录 0 组';
      });

      render();

      if (!reduced) {
        var last = null;
        api.raf(function (ms) {
          if (last === null) last = ms;
          var dt = Math.min(80, ms - last);
          last = ms;
          phase = (phase + dt / 1800) % 1;
          updateFlux();
        });
      }
    }
  });
})();

(function () {
  'use strict';

  // 坐标保留两位小数，避免 SVG 路径过长
  function r2(n) {
    return String(Math.round(n * 100) / 100);
  }

  // 水平弹簧（锯齿线）路径：从 x0 到 x1，轴线高度 y
  function springPath(x0, x1, y) {
    var len = Math.max(8, x1 - x0);
    var lead = Math.min(10, Math.max(3, len * 0.12));
    var coils = Math.max(3, Math.round(len / 22));
    var amp = Math.min(10, Math.max(4, len / (coils * 1.8)));
    var xa = x0 + lead;
    var xb = x1 - lead;
    var d = 'M ' + r2(x0) + ' ' + r2(y) + ' L ' + r2(xa) + ' ' + r2(y);
    var seg = (xb - xa) / (coils * 2);
    for (var i = 1; i < coils * 2; i++) {
      d += ' L ' + r2(xa + seg * i) + ' ' + r2(i % 2 ? y - amp : y + amp);
    }
    d += ' L ' + r2(xb) + ' ' + r2(y) + ' L ' + r2(x1) + ' ' + r2(y);
    return d;
  }

  // 可见光波长（nm）→ 近似 RGB 颜色，用于双缝干涉条纹
  function waveColor(nm) {
    var r = 0, g = 0, b = 0;
    if (nm < 440) { r = -(nm - 440) / 60; b = 1; }
    else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
    else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
    else { r = 1; }
    var f = 1;
    if (nm < 420) f = 0.3 + 0.7 * (nm - 380) / 40;
    else if (nm > 700) f = 0.3 + 0.7 * (750 - nm) / 50;
    function c(t) {
      t = Math.max(0, Math.min(1, t));
      t = Math.pow(t * f, 0.8);
      return Math.round(255 * t);
    }
    return 'rgb(' + c(r) + ',' + c(g) + ',' + c(b) + ')';
  }

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push(
    {
      id: 'T22-lab',
      topicId: 'T22',
      title: '探究恒力作用下的冲量与动量变化',
      type: '模型探究',
      tagline: '在光滑水平面上用恒力拉小车，比较冲量 Ft 与动量变化 mΔv 的大小关系。',
      aim: '通过改变恒力 F、作用时间 t 和小车质量 m，计算恒力对小车做的冲量 I = Ft 与小车动量的变化 Δp = mΔv，比较二者是否相等，从而探究并验证动量定理。',
      equipment: ['光滑水平面（或气垫导轨）', '带力传感器的小车', '钩码与定滑轮（提供恒力）', '天平（测小车质量）', '速度传感器或光电门', '刻度尺与秒表'],
      principle: '动量定理：物体在一个过程中所受合外力的冲量，等于它在这个过程中的动量变化，即 I = FΔt = Δp = mv′ − mv₀。冲量是力对时间的累积效应，是矢量，方向与恒力的方向相同；动量也是矢量，方向与速度方向相同。\n\n本实验让质量 m 的小车在光滑水平面上由静止开始，受沿运动方向的恒力 F 作用时间 t。由牛顿第二定律，加速度 a = F/m，末速度 v = at = Ft/m，于是动量变化 Δp = mv − 0 = Ft = I。改变 F、t、m 进行多组测量，比较 I 与 Δp 是否相等；在 F–t 图像中，图线与时间轴所围的面积就表示冲量。',
      steps: [
        '用天平测出小车（含传感器和配重）的总质量 m 并记录，把小车放在光滑水平面上，调节牵引细线与运动方向平行。',
        '让小车由静止开始，在恒定拉力 F 作用下运动，同时用计时装置记录拉力持续作用的时间 t。',
        '用速度传感器或光电门测出作用结束时的速度 v，记录对应的 F、t、m、v，并重复测量取平均值。',
        '保持 m、t 不变，改变拉力 F 的大小，重复实验，计算并比较冲量 Ft 与动量变化 mv。',
        '保持 F、t 不变，在小车上加配重改变质量 m，重复实验，检验 I = Δp 是否普遍成立。',
        '在 F–t 坐标系中画出恒力图线，求图线与时间轴围成的矩形面积，并与 Δp 比较。'
      ],
      dataProcessing: '设计表格，逐组记录 F、t、m 和末速度 v。计算冲量 I = Ft、速度变化 Δv = v（初速度为 0）和动量变化 Δp = mΔv，并求相对偏差 |I − Δp|/Δp × 100%。在 F–t 图像中，恒力对应一条水平线段，图线与时间轴所围的矩形面积等于 Ft，即冲量；比较各组 I 与 Δp，若在误差允许范围内相等，就验证了动量定理。',
      conclusion: '在光滑水平面上，物体由静止开始受恒力作用时，合外力的冲量等于物体动量的变化，即 I = Ft = Δp = mΔv，冲量与动量变化的方向都和恒力方向相同。对变力作用的过程，冲量等于 F–t 图线与时间轴所围的面积，动量定理同样成立。',
      errors: ['摩擦力没有完全补偿或细线与运动方向不平行，使合外力不等于拉力 F，测得的速度偏小。', '小车质量未包含力传感器、挡光片和配重，或质量、时间的测量存在偶然误差。', '测速位置与计时终点不重合，导致末速度 v 对应的实际受力时间与记录的 t 不一致。'],
      notes: ['实验前应调节水平面或气垫导轨，使小车不受拉力时能近似匀速运动；释放小车时拉力应迅速稳定在设定值。', '计算时各物理量统一使用国际单位；冲量的单位 N·s 与动量的单位 kg·m/s 等价。本仿真取初速度 v₀ = 0，忽略摩擦与空气阻力，F 为沿运动方向的恒力。'],
      thinking: [
        { q: '若恒力 F 的方向与物体运动方向相反，动量定理应如何书写？', a: '规定初速度方向为正方向，则 F 为负值，冲量 I = Ft 为负，动量变化 Δp = mv′ − mv₀ 也为负，表示动量减少；动量定理仍是矢量式 I = Δp，冲量与动量变化的方向都与力相同。' },
        { q: '若 F–t 图像是一条随时间均匀增大的斜线，如何求这段时间内的冲量？', a: '冲量等于 F–t 图线与时间轴所围的面积。若 F 从 0 均匀增大到 Fₘ，在时间 t 内图线围成三角形，面积 I = ½Fₘt，它仍等于物体动量的变化。' }
      ],
      mount: function (root, api) {
        'use strict';
        var reduce = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();
        root.innerHTML = `
          <div class="lab-sim-grid">
            <div class="lab-stage">
              <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="恒力作用下小车的受力运动示意与 F–t 图像">
                <defs>
                  <marker id="t22-arrow-red" viewBox="0 0 10 10" refX="8.2" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto">
                    <path d="M0,0 L10,5 L0,10 Z" fill="#c5443d"></path>
                  </marker>
                  <marker id="t22-arrow-teal" viewBox="0 0 10 10" refX="8.2" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto">
                    <path d="M0,0 L10,5 L0,10 Z" fill="#168f7a"></path>
                  </marker>
                </defs>
                <text x="28" y="24" font-size="13" font-weight="700" fill="#10344a">恒力作用下的运动（示意）</text>
                <text x="612" y="24" text-anchor="end" font-size="12" font-weight="600" fill="#0e5a86" data-t22-tlabel>t = 0.00 s / 2.00 s</text>
                <text x="28" y="44" font-size="11.5" fill="#5b768a" data-t22-alabel>a = F/m = 4.00 m/s² · m = 1.00 kg</text>
                <line x1="50" y1="136" x2="600" y2="136" stroke="#9fb7c7" stroke-width="2.4" stroke-linecap="round"></line>
                <g stroke="#cfe2ee" stroke-width="1.6" stroke-linecap="round">
                  <line x1="96" y1="142" x2="88" y2="150"></line>
                  <line x1="140" y1="142" x2="132" y2="150"></line>
                  <line x1="184" y1="142" x2="176" y2="150"></line>
                  <line x1="228" y1="142" x2="220" y2="150"></line>
                  <line x1="272" y1="142" x2="264" y2="150"></line>
                  <line x1="316" y1="142" x2="308" y2="150"></line>
                  <line x1="360" y1="142" x2="352" y2="150"></line>
                  <line x1="404" y1="142" x2="396" y2="150"></line>
                  <line x1="448" y1="142" x2="440" y2="150"></line>
                  <line x1="492" y1="142" x2="484" y2="150"></line>
                  <line x1="536" y1="142" x2="528" y2="150"></line>
                  <line x1="580" y1="142" x2="572" y2="150"></line>
                </g>
                <g data-t22-block>
                  <rect x="0" y="102" width="44" height="34" rx="6" fill="#d68a1f" stroke="#9c6210" stroke-width="1.8"></rect>
                  <text x="22" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">m</text>
                </g>
                <text x="28" y="158" font-size="11" fill="#5b768a">光滑水平面 · 初速度 v₀ = 0</text>
                <line data-t22-farrow x1="126" y1="119" x2="146" y2="119" stroke="#c5443d" stroke-width="2.8" stroke-linecap="round" marker-end="url(#t22-arrow-red)"></line>
                <text x="164" y="90" text-anchor="end" font-size="12" font-weight="700" fill="#c5443d" data-t22-flabel>F = 4.0 N</text>
                <line data-t22-varrow x1="104" y1="76" x2="112" y2="76" stroke="#168f7a" stroke-width="2.6" stroke-linecap="round" marker-end="url(#t22-arrow-teal)"></line>
                <text x="104" y="64" text-anchor="start" font-size="12" font-weight="700" fill="#168f7a" data-t22-vlabel>v = 0.00 m/s</text>
                <line x1="28" y1="168" x2="612" y2="168" stroke="#d7e8f3" stroke-width="1.2"></line>
                <text x="28" y="186" font-size="12.5" font-weight="700" fill="#10344a">F–t 图像（F/N，t/s；阴影面积 = 冲量 I）</text>
                <text x="612" y="186" text-anchor="end" font-size="12" font-weight="600" fill="#b06d12" data-t22-arealabel>I = F·t = 8.00 N·s</text>
                <g stroke="#e3eff7" stroke-width="1">
                  <line x1="76" y1="192" x2="560" y2="192"></line>
                  <line x1="76" y1="222.4" x2="560" y2="222.4"></line>
                  <line x1="76" y1="237.6" x2="560" y2="237.6"></line>
                  <line x1="76" y1="252.8" x2="560" y2="252.8"></line>
                  <line x1="172" y1="192" x2="172" y2="268"></line>
                  <line x1="268" y1="192" x2="268" y2="268"></line>
                  <line x1="364" y1="192" x2="364" y2="268"></line>
                  <line x1="460" y1="192" x2="460" y2="268"></line>
                  <line x1="556" y1="192" x2="556" y2="268"></line>
                </g>
                <line x1="76" y1="192" x2="76" y2="268" stroke="#7fa3bb" stroke-width="1.4"></line>
                <line x1="76" y1="268" x2="560" y2="268" stroke="#7fa3bb" stroke-width="1.4"></line>
                <g font-size="10.5" fill="#5b768a" text-anchor="end">
                  <text x="70" y="272">0</text>
                  <text x="70" y="256.8">2</text>
                  <text x="70" y="241.6">4</text>
                  <text x="70" y="226.4">6</text>
                  <text x="70" y="211.2">8</text>
                  <text x="70" y="196">10</text>
                </g>
                <g font-size="10.5" fill="#5b768a" text-anchor="middle">
                  <text x="76" y="283">0</text>
                  <text x="172" y="283">1</text>
                  <text x="268" y="283">2</text>
                  <text x="364" y="283">3</text>
                  <text x="460" y="283">4</text>
                  <text x="556" y="283">5</text>
                </g>
                <rect data-t22-area x="76" y="237.6" width="192" height="30.4" fill="#d68a1f" fill-opacity="0.24" stroke="#d68a1f" stroke-width="1.6"></rect>
                <line data-t22-nowline x1="76" y1="268" x2="76" y2="268" stroke="#0e5a86" stroke-width="1.2" stroke-dasharray="4 4" opacity="0"></line>
                <circle data-t22-nowdot cx="76" cy="268" r="3.6" fill="#0e5a86"></circle>
              </svg>
            </div>
            <div class="lab-panel">
              <div class="lab-controls">
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t22-F">恒力 F</label><span class="lab-control-value" data-t22-show="F">4.0 N</span></div>
                  <input type="range" class="lab-slider" id="t22-F" data-lab-control="F" min="0.5" max="10" step="0.1" value="4">
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t22-t">作用时间 t</label><span class="lab-control-value" data-t22-show="t">2.00 s</span></div>
                  <input type="range" class="lab-slider" id="t22-t" data-lab-control="t" min="0.5" max="5" step="0.1" value="2">
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t22-m">小车质量 m</label><span class="lab-control-value" data-t22-show="m">1.00 kg</span></div>
                  <input type="range" class="lab-slider" id="t22-m" data-lab-control="m" min="0.2" max="5" step="0.1" value="1">
                </div>
              </div>
              <div class="lab-readouts">
                <div class="lab-readout"><small>冲量 I = Ft</small><b data-lab-output="I">8.00</b><span>N·s</span></div>
                <div class="lab-readout"><small>动量变化 Δp</small><b data-lab-output="dp">8.00</b><span>kg·m/s</span></div>
                <div class="lab-readout"><small>速度变化 Δv</small><b data-lab-output="dv">8.00</b><span>m/s</span></div>
                <div class="lab-readout"><small>加速度 a</small><b data-lab-output="a">4.00</b><span>m/s²</span></div>
                <div class="lab-readout"><small>位移 x = ½at²</small><b data-lab-output="x">8.00</b><span>m</span></div>
              </div>
            </div>
          </div>
          <div class="lab-note">模型条件：小车（连同传感器）视为质点，在光滑水平面上由静止开始受沿运动方向的恒力 F 作用，不计摩擦与空气阻力。冲量与动量变化都是矢量，方向与 F 相同；1 N·s = 1 kg·m/s。动画只作运动示意，时间按真实比例播放。</div>
          <div class="lab-record-bar">
            <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
            <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
            <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>
          </div>
          <div class="lab-table-wrap">
            <table class="lab-data-table">
              <thead><tr><th>恒力 F/N</th><th>时间 t/s</th><th>质量 m/kg</th><th>冲量 I/(N·s)</th><th>Δv/(m/s)</th><th>Δp/(kg·m/s)</th></tr></thead>
              <tbody data-lab-records></tbody>
            </table>
          </div>
        `;

        var q = function (sel) { return root.querySelector(sel); };
        var qa = function (sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
        var ctrl = {};
        qa('[data-lab-control]').forEach(function (el) { ctrl[el.getAttribute('data-lab-control')] = el; });
        var show = {};
        qa('[data-t22-show]').forEach(function (el) { show[el.getAttribute('data-t22-show')] = el; });
        var out = {};
        qa('[data-lab-output]').forEach(function (el) { out[el.getAttribute('data-lab-output')] = el; });
        var tbody = q('[data-lab-records]');
        var hint = q('[data-lab-record-hint]');
        var rows = 0;
        var cF = ctrl.F, cT = ctrl.t, cM = ctrl.m;
        var cur = { F: 4, t: 2, m: 1, I: 8, dv: 8, dp: 8, a: 4, x: 8 };
        var anim = { t0: null };
        var DUR = 2600, PAUSE = 800;

        function calc() {
          var F = parseFloat(cF.value), tt = parseFloat(cT.value), mm = parseFloat(cM.value);
          if (!isFinite(F) || F <= 0) F = 4;
          if (!isFinite(tt) || tt <= 0) tt = 2;
          if (!isFinite(mm) || mm <= 0) mm = 1;
          var a = F / mm;
          return { F: F, t: tt, m: mm, a: a, I: F * tt, dv: a * tt, dp: mm * a * tt, x: 0.5 * a * tt * tt };
        }

        function drawMotion(p) {
          p = Math.max(0, Math.min(1, p));
          var F = cur.F, tt = cur.t, a = cur.a, m = cur.m;
          var tp = p * tt;
          var vNow = a * tp;
          var left = 82 + 424 * p * p;
          var Lf = 20 + F * 4.6;
          var Lv = 8 + 62 * p;
          q('[data-t22-block]').setAttribute('transform', 'translate(' + r2(left) + ',0)');
          var fArrow = q('[data-t22-farrow]');
          fArrow.setAttribute('x1', r2(left + 44));
          fArrow.setAttribute('x2', r2(left + 44 + Lf));
          fArrow.setAttribute('y1', '119');
          fArrow.setAttribute('y2', '119');
          var fLabel = q('[data-t22-flabel]');
          fLabel.setAttribute('x', r2(left + 44 + Lf));
          fLabel.setAttribute('y', '90');
          fLabel.textContent = 'F = ' + api.fmt(F, 1) + ' N';
          var vArrow = q('[data-t22-varrow]');
          vArrow.setAttribute('x1', r2(left + 22));
          vArrow.setAttribute('x2', r2(left + 22 + Lv));
          vArrow.setAttribute('y1', '76');
          vArrow.setAttribute('y2', '76');
          vArrow.setAttribute('opacity', p < 0.02 ? '0' : '1');
          var vLabel = q('[data-t22-vlabel]');
          vLabel.setAttribute('x', r2(left + 22));
          vLabel.setAttribute('y', '64');
          vLabel.textContent = 'v = ' + api.fmt(vNow, 2) + ' m/s';
          q('[data-t22-tlabel]').textContent = 't = ' + api.fmt(tp, 2) + ' s / ' + api.fmt(tt, 2) + ' s';
          q('[data-t22-alabel]').textContent = 'a = F/m = ' + api.fmt(a, 2) + ' m/s² · m = ' + api.fmt(m, 2) + ' kg';
          var cxNow = 76 + p * tt * 96;
          var cyNow = 268 - F * 7.6;
          var nl = q('[data-t22-nowline]');
          nl.setAttribute('x1', r2(cxNow));
          nl.setAttribute('x2', r2(cxNow));
          nl.setAttribute('y1', '268');
          nl.setAttribute('y2', r2(cyNow));
          nl.setAttribute('opacity', p > 0.01 ? '1' : '0');
          var nd = q('[data-t22-nowdot]');
          nd.setAttribute('cx', r2(cxNow));
          nd.setAttribute('cy', r2(cyNow));
        }

        function sync() {
          cur = calc();
          show.F.textContent = api.fmt(cur.F, 1) + ' N';
          show.t.textContent = api.fmt(cur.t, 2) + ' s';
          show.m.textContent = api.fmt(cur.m, 2) + ' kg';
          out.I.textContent = api.fmt(cur.I, 2);
          out.dp.textContent = api.fmt(cur.dp, 2);
          out.dv.textContent = api.fmt(cur.dv, 2);
          out.a.textContent = api.fmt(cur.a, 2);
          out.x.textContent = api.fmt(cur.x, 2);
          var area = q('[data-t22-area]');
          area.setAttribute('y', r2(268 - cur.F * 7.6));
          area.setAttribute('height', r2(cur.F * 7.6));
          area.setAttribute('width', r2(cur.t * 96));
          q('[data-t22-arealabel]').textContent = 'I = F·t = ' + api.fmt(cur.I, 2) + ' N·s';
          anim.t0 = null;
          drawMotion(reduce ? 1 : 0);
        }

        function tick(ms) {
          if (anim.t0 === null) anim.t0 = ms;
          var ph = (ms - anim.t0) % (DUR + PAUSE);
          var p = ph / DUR;
          if (p > 1) p = 1;
          drawMotion(p);
        }

        qa('input[type="range"]').forEach(function (el) { el.addEventListener('input', sync); });
        q('[data-lab-action="record"]').addEventListener('click', function () {
          var c = calc();
          var cells = [api.fmt(c.F, 1), api.fmt(c.t, 2), api.fmt(c.m, 2), api.fmt(c.I, 2), api.fmt(c.dv, 2), api.fmt(c.dp, 2)];
          tbody.insertAdjacentHTML('beforeend', '<tr><td>' + cells.join('</td><td>') + '</td></tr>');
          rows += 1;
          hint.textContent = '已记录 ' + rows + ' 组';
        });
        q('[data-lab-action="clear"]').addEventListener('click', function () {
          tbody.innerHTML = '';
          rows = 0;
          hint.textContent = '已记录 0 组';
        });

        sync();
        if (!reduce) api.raf(tick);
      }
    },

    {
      id: 'T23-lab',
      topicId: 'T23',
      title: '探究一维碰撞中的动量守恒与能量变化',
      type: '教材实验',
      tagline: '在气垫导轨上让滑块发生一维碰撞，比较碰前、碰后系统的总动量和总动能。',
      aim: '在气垫导轨上研究两个滑块的一维碰撞，测量碰撞前后的速度，比较系统碰撞前后的总动量与总动能，探究动量守恒的条件以及弹性碰撞、非弹性碰撞和完全非弹性碰撞中能量变化的特点。',
      equipment: ['气垫导轨及气源', '光电门计时器（两个）', '滑块（带挡光片）及配重', '天平', '弹性碰撞架、尼龙搭扣或橡皮泥', '刻度尺'],
      principle: '在气垫导轨上，滑块受到的摩擦阻力可以忽略，两滑块碰撞时系统所受合外力近似为零，因此系统动量守恒：m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′。若碰前 m₂ 静止（v₂ = 0），则 m₁v₁ = m₁v₁′ + m₂v₂′。\n\n引入恢复系数 e = (v₂′ − v₁′)/(v₁ − v₂)，它等于碰后分离速度与碰前接近速度之比，0 ≤ e ≤ 1。联立动量守恒式与恢复系数定义，可得 v₁′ = [(m₁ − e m₂)v₁]/(m₁ + m₂)，v₂′ = [(1 + e)m₁v₁]/(m₁ + m₂)。e = 1 时动能守恒，为弹性碰撞；e = 0 时两滑块碰后共速，为完全非弹性碰撞，动能损失最大；0 < e < 1 时为非弹性碰撞，动能有一部分转化为内能。',
      steps: [
        '调节气垫导轨水平：开启气源后轻推滑块，观察它能否近似匀速地通过两个光电门。',
        '用天平测出两滑块（含挡光片、碰撞架和配重）的质量 m₁、m₂，并记录。',
        '在导轨上安装两个光电门，把 m₂ 静止放在碰撞位置，让 m₁ 以某一初速度沿导轨撞向 m₂。',
        '由光电门测出碰前 m₁ 的速度 v₁ 以及碰后两滑块的速度 v₁′、v₂′，注意速度的方向。',
        '更换碰撞架（弹性、非弹性、完全非弹性），或在滑块上加配重改变质量，重复实验多组。',
        '计算碰前、碰后系统的总动量和总动能，比较并归纳一维碰撞的规律。'
      ],
      dataProcessing: '记录每组 m₁、m₂、v₁、v₁′、v₂′ 及碰撞类型。规定 m₁ 的初速度方向为正，计算碰前总动量 p = m₁v₁、碰后总动量 p′ = m₁v₁′ + m₂v₂′，比较 p 与 p′ 是否相等；计算碰前动能 Eₖ = ½m₁v₁²、碰后动能 Eₖ′ = ½m₁v₁′² + ½m₂v₂′²，求动能损失 ΔEₖ = Eₖ − Eₖ′，并计算恢复系数 e = (v₂′ − v₁′)/v₁，据此对碰撞分类。',
      conclusion: '在合外力为零（或可忽略）的条件下，一维碰撞过程中系统总动量守恒。碰撞前后总动能不一定守恒：e = 1 的弹性碰撞动能守恒；e < 1 的非弹性碰撞有动能损失；e = 0 的完全非弹性碰撞动能损失最大，碰后两滑块共速。',
      errors: ['气垫导轨未调水平或气流不稳定，滑块受到微小阻力，使系统总动量不完全守恒。', '滑块质量未包含挡光片、碰撞架和配重，导致质量测量值偏小。', '碰后速度方向判断错误，或挡光片宽度测量不准，使碰后速度的符号或大小出现偏差。'],
      notes: ['规定正方向后，碰后速度与正方向相反时应取负值代入；本仿真取 v₂ = 0，碰撞为对心一维碰撞，系统所受合外力为零。', '气垫导轨应先通气再放滑块；弹性碰撞架应轻推，避免滑块越过导轨末端或碰撞架损坏。'],
      thinking: [
        { q: '若 m₁ = m₂ 且发生弹性碰撞（e = 1），碰后两滑块的速度各是多少？', a: '由公式得 v₁′ = 0、v₂′ = v₁，即入射滑块停下，被碰滑块以相同的速度前进，两者交换速度。' },
        { q: '为什么完全非弹性碰撞的动能损失最大？', a: 'e = 0 时两滑块碰后共速，相对运动完全消失。在动量守恒的约束下，动能损失 ΔEₖ = ½·m₁m₂/(m₁ + m₂)·(1 − e²)v₁² 随 e 减小而增大，e = 0 时最大。' }
      ],
      mount: function (root, api) {
        'use strict';
        root.innerHTML = `
          <div class="lab-sim-grid">
            <div class="lab-stage">
              <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="气垫导轨上一维碰撞前后两滑块的速度和位置示意">
                <defs>
                  <marker id="t23-arrow-orange" viewBox="0 0 10 10" refX="8.2" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto">
                    <path d="M0,0 L10,5 L0,10 Z" fill="#c07a14"></path>
                  </marker>
                  <marker id="t23-arrow-blue" viewBox="0 0 10 10" refX="8.2" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto">
                    <path d="M0,0 L10,5 L0,10 Z" fill="#1f8bc4"></path>
                  </marker>
                </defs>
                <g data-t23-scene></g>
              </svg>
            </div>
            <div class="lab-panel">
              <div class="lab-controls">
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t23-m1">滑块 1 质量 m₁</label><span class="lab-control-value" data-t23-show="m1">0.40 kg</span></div>
                  <input type="range" class="lab-slider" id="t23-m1" data-lab-control="m1" min="0.10" max="2.00" step="0.05" value="0.40">
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t23-m2">滑块 2 质量 m₂</label><span class="lab-control-value" data-t23-show="m2">0.20 kg</span></div>
                  <input type="range" class="lab-slider" id="t23-m2" data-lab-control="m2" min="0.10" max="2.00" step="0.05" value="0.20">
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t23-v1">碰前 m₁ 速度 v₁</label><span class="lab-control-value" data-t23-show="v1">1.20 m/s</span></div>
                  <input type="range" class="lab-slider" id="t23-v1" data-lab-control="v1" min="0.20" max="3.00" step="0.10" value="1.20">
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t23-e">恢复系数 e（1 弹性，0 完全非弹性）</label><span class="lab-control-value" data-t23-show="e">0.60</span></div>
                  <input type="range" class="lab-slider" id="t23-e" data-lab-control="e" min="0" max="1" step="0.05" value="0.60">
                </div>
              </div>
              <div class="lab-readouts">
                <div class="lab-readout"><small>碰后 m₁ 速度 v₁′</small><b data-lab-output="v1p">0.56</b><span>m/s</span></div>
                <div class="lab-readout"><small>碰后 m₂ 速度 v₂′</small><b data-lab-output="v2p">1.28</b><span>m/s</span></div>
                <div class="lab-readout"><small>碰前总动量 p</small><b data-lab-output="pBefore">0.480</b><span>kg·m/s</span></div>
                <div class="lab-readout"><small>碰后总动量 p′</small><b data-lab-output="pAfter">0.480</b><span>kg·m/s</span></div>
                <div class="lab-readout"><small>动能损失 ΔEₖ</small><b data-lab-output="dEk">0.061</b><span>J</span></div>
                <div class="lab-readout" style="grid-column:span 2"><small>碰撞类型</small><b data-lab-output="type">非弹性碰撞</b><span>&nbsp;</span></div>
              </div>
            </div>
          </div>
          <div class="lab-note">仿真条件：气垫导轨近似无摩擦，碰撞为对心一维碰撞，碰前 m₂ 静止（v₂ = 0），系统所受合外力为零；取 m₁ 初速度方向为正方向。恢复系数 e 在 0～1 间调节：e = 1 为弹性碰撞（动能守恒），e = 0 为完全非弹性碰撞（碰后共速，动能损失最大）。</div>
          <div class="lab-record-bar">
            <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
            <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
            <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>
          </div>
          <div class="lab-table-wrap">
            <table class="lab-data-table">
              <thead><tr><th>m₁/kg</th><th>m₂/kg</th><th>v₁/(m/s)</th><th>e</th><th>v₁′/(m/s)</th><th>v₂′/(m/s)</th><th>p前/(kg·m/s)</th><th>p后/(kg·m/s)</th><th>ΔEₖ/J</th></tr></thead>
              <tbody data-lab-records></tbody>
            </table>
          </div>
        `;

        var q = function (sel) { return root.querySelector(sel); };
        var qa = function (sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
        var ctrl = {};
        qa('[data-lab-control]').forEach(function (el) { ctrl[el.getAttribute('data-lab-control')] = el; });
        var show = {};
        qa('[data-t23-show]').forEach(function (el) { show[el.getAttribute('data-t23-show')] = el; });
        var out = {};
        qa('[data-lab-output]').forEach(function (el) { out[el.getAttribute('data-lab-output')] = el; });
        var tbody = q('[data-lab-records]');
        var hint = q('[data-lab-record-hint]');
        var rows = 0;
        var cM1 = ctrl.m1, cM2 = ctrl.m2, cV = ctrl.v1, cE = ctrl.e;
        var cur = {};

        function calc() {
          var m1 = parseFloat(cM1.value), m2 = parseFloat(cM2.value), v1 = parseFloat(cV.value), e = parseFloat(cE.value);
          if (!isFinite(m1) || m1 <= 0) m1 = 0.4;
          if (!isFinite(m2) || m2 <= 0) m2 = 0.2;
          if (!isFinite(v1)) v1 = 1.2;
          if (!isFinite(e)) e = 0.6;
          e = Math.max(0, Math.min(1, e));
          var v1p = ((m1 - e * m2) * v1) / (m1 + m2);
          var v2p = ((1 + e) * m1 * v1) / (m1 + m2);
          var pBefore = m1 * v1;
          var pAfter = m1 * v1p + m2 * v2p;
          var ekBefore = 0.5 * m1 * v1 * v1;
          var ekAfter = 0.5 * m1 * v1p * v1p + 0.5 * m2 * v2p * v2p;
          var dEk = Math.max(0, ekBefore - ekAfter);
          var typeShort = '非弹性碰撞', typeLong = '非弹性碰撞（有动能损失）', typeColor = '#b06d12';
          if (e >= 0.9995) {
            typeShort = '弹性碰撞'; typeLong = '弹性碰撞（动能守恒）'; typeColor = '#168f7a';
          } else if (e <= 0.0005) {
            typeShort = '完全非弹性碰撞'; typeLong = '完全非弹性碰撞（碰后共速）'; typeColor = '#c5443d';
          }
          return { m1: m1, m2: m2, v1: v1, e: e, v1p: v1p, v2p: v2p, pBefore: pBefore, pAfter: pAfter, dEk: dEk, typeShort: typeShort, typeLong: typeLong, typeColor: typeColor };
        }

        function ball(cx, cy, r, fill, stroke, num) {
          return '<circle cx="' + r2(cx) + '" cy="' + r2(cy) + '" r="' + r2(r) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"></circle>' +
            '<text x="' + r2(cx) + '" y="' + r2(cy + 4.4) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">' + num + '</text>';
        }

        function vel(cx, cy, r, v, name, color, marker) {
          var arrowY = cy - r - 16;
          var labelY = arrowY - 8;
          var abs = Math.abs(v);
          var L = abs < 0.005 ? 0 : Math.min(112, 16 + 18 * abs);
          var s = '';
          if (L > 0) {
            var dir = v >= 0 ? 1 : -1;
            s += '<line x1="' + r2(cx) + '" y1="' + r2(arrowY) + '" x2="' + r2(cx + dir * L) + '" y2="' + r2(arrowY) + '" stroke="' + color + '" stroke-width="2.6" stroke-linecap="round" marker-end="url(#' + marker + ')"></line>';
          }
          var lx = L > 0 ? cx + (v >= 0 ? 1 : -1) * L / 2 : cx;
          var label = name + ' = ' + (abs < 0.005 ? '0' : api.fmt(v, 2) + ' m/s');
          s += '<text x="' + r2(lx) + '" y="' + r2(labelY) + '" text-anchor="middle" font-size="12" font-weight="600" fill="' + color + '">' + label + '</text>';
          return s;
        }

        function buildScene() {
          var r1 = 14 + 10 * (cur.m1 / 2);
          var r2b = 14 + 10 * (cur.m2 / 2);
          function row(trackY, header, rightText, rightColor, vA, vB, nameA, nameB) {
            var top = trackY - 4;
            var cyA = top - r1, cyB = top - r2b;
            var s = '';
            s += '<text x="28" y="' + r2(trackY - 96) + '" font-size="13.5" font-weight="700" fill="#10344a">' + header + '</text>';
            s += '<text x="612" y="' + r2(trackY - 96) + '" text-anchor="end" font-size="12" font-weight="600" fill="' + rightColor + '">' + rightText + '</text>';
            s += '<rect x="48" y="' + r2(top) + '" width="544" height="7" rx="3.5" fill="#cfe2ee" stroke="#8fb2c8" stroke-width="1.2"></rect>';
            s += '<text x="52" y="' + r2(trackY - 12) + '" font-size="10.5" fill="#7a93a6">气垫导轨</text>';
            s += ball(150, cyA, r1, '#e9a23b', '#b06d12', '1');
            s += ball(430, cyB, r2b, '#63b6df', '#1b6f9c', '2');
            s += vel(150, cyA, r1, vA, nameA, '#c07a14', 't23-arrow-orange');
            s += vel(430, cyB, r2b, vB, nameB, '#1f8bc4', 't23-arrow-blue');
            s += '<text x="150" y="' + r2(trackY + 17) + '" text-anchor="middle" font-size="11.5" fill="#10344a">m₁ = ' + api.fmt(cur.m1, 2) + ' kg</text>';
            s += '<text x="430" y="' + r2(trackY + 17) + '" text-anchor="middle" font-size="11.5" fill="#10344a">m₂ = ' + api.fmt(cur.m2, 2) + ' kg</text>';
            return s;
          }
          var s = '';
          s += row(122, '碰前（m₂ 静止，m₁ 向右运动）', '恢复系数 e = ' + api.fmt(cur.e, 2), '#0e5a86', cur.v1, 0, 'v₁', 'v₂');
          s += '<line x1="28" y1="154" x2="612" y2="154" stroke="#d7e8f3" stroke-width="1.2"></line>';
          s += row(274, '碰后（一维碰撞）', cur.typeLong, cur.typeColor, cur.v1p, cur.v2p, 'v₁′', 'v₂′');
          return s;
        }

        function sync() {
          cur = calc();
          show.m1.textContent = api.fmt(cur.m1, 2) + ' kg';
          show.m2.textContent = api.fmt(cur.m2, 2) + ' kg';
          show.v1.textContent = api.fmt(cur.v1, 2) + ' m/s';
          show.e.textContent = api.fmt(cur.e, 2);
          out.v1p.textContent = api.fmt(cur.v1p, 2);
          out.v2p.textContent = api.fmt(cur.v2p, 2);
          out.pBefore.textContent = api.fmt(cur.pBefore, 3);
          out.pAfter.textContent = api.fmt(cur.pAfter, 3);
          out.dEk.textContent = api.fmt(cur.dEk, 3);
          out.type.textContent = cur.typeShort;
          q('[data-t23-scene]').innerHTML = buildScene();
        }

        qa('input[type="range"]').forEach(function (el) { el.addEventListener('input', sync); });
        q('[data-lab-action="record"]').addEventListener('click', function () {
          var c = calc();
          var cells = [api.fmt(c.m1, 2), api.fmt(c.m2, 2), api.fmt(c.v1, 2), api.fmt(c.e, 2), api.fmt(c.v1p, 2), api.fmt(c.v2p, 2), api.fmt(c.pBefore, 3), api.fmt(c.pAfter, 3), api.fmt(c.dEk, 3)];
          tbody.insertAdjacentHTML('beforeend', '<tr><td>' + cells.join('</td><td>') + '</td></tr>');
          rows += 1;
          hint.textContent = '已记录 ' + rows + ' 组';
        });
        q('[data-lab-action="clear"]').addEventListener('click', function () {
          tbody.innerHTML = '';
          rows = 0;
          hint.textContent = '已记录 0 组';
        });

        sync();
      }
    },

    {
      id: 'T24-lab',
      topicId: 'T24',
      title: '探究弹簧振子的周期与质量、劲度系数的关系',
      type: '模型探究',
      tagline: '让弹簧振子在水平面上往复运动，测量周期并探究 T 与 m、k 的关系。',
      aim: '通过改变弹簧振子的质量 m、弹簧劲度系数 k 和振幅 A，测量或计算振动的周期与频率，探究周期 T 与 m、k 的定量关系，并验证弹簧振子的周期与振幅无关。',
      equipment: ['弹簧（劲度系数已知或可测）', '滑块（或小球）及配重', '气垫导轨或光滑水平面', '天平', '毫米刻度尺', '秒表（或光电计时器）'],
      principle: '弹簧振子由质量为 m 的振子和劲度系数为 k 的轻弹簧组成，在光滑水平面上做简谐运动。振子偏离平衡位置 x 时受到回复力 F = −kx，由牛顿第二定律得 a = −(k/m)x，即加速度与位移大小成正比、方向相反，因此振子做简谐运动。\n\n简谐运动的角频率 ω = √(k/m)，周期 T = 2π√(m/k)，频率 f = 1/T = (1/2π)√(k/m)。可见周期只由振子质量和弹簧劲度系数决定，与振幅无关。振子在平衡位置时速度最大，vₘ = ωA = A√(k/m)；系统的总机械能 E = ½kA² = ½mvₘ²，在动能与弹性势能之间相互转化。本仿真取弹簧质量、摩擦阻力均不计。',
      steps: [
        '用天平测出振子（滑块及配重）的质量 m，用刻度尺测出振幅 A，并记录。',
        '将弹簧一端固定，另一端连接振子，置于光滑水平面上，使弹簧轴线与运动方向一致。',
        '把振子从平衡位置拉开一段距离 A 后由静止释放，观察振子的往复运动及快慢。',
        '用秒表测量振子完成 30 次（或 50 次）全振动的时间 t，则周期 T = t/n，多次测量取平均值。',
        '保持 k 不变，在振子上加配重改变质量 m，重复测量并记录 T；保持 m 不变，换用不同劲度系数的弹簧重复实验。',
        '保持 m、k 不变，改变振幅 A 进行测量，比较周期是否变化。',
        '以 m 为横轴、T² 为纵轴作出 T²–m 图像，验证 T² 与 m 成正比、与 k 成反比。'
      ],
      dataProcessing: '逐组记录 m、k、A、周期 T 和频率 f。计算 f = 1/T、ω = 2π/T，并验证 T = 2π√(m/k)。作 T²–m 图像：若 k 一定，图线应为过原点的直线，斜率 s = 4π²/k；再作 T²–1/k 图像或比较不同 k 下的 T²·k 乘积，检验其是否等于 4π²m。由 E = ½kA² 计算总机械能，并观察 T 是否随振幅 A 改变。',
      conclusion: '弹簧振子的周期 T = 2π√(m/k)，与质量的平方根成正比、与劲度系数的平方根成反比；周期和频率由振子质量与弹簧劲度系数决定，与振幅无关。系统的总机械能 E = ½kA²，由劲度系数和振幅共同决定，振幅越大能量越大。',
      errors: ['弹簧质量不可忽略或振子受到摩擦阻力，使实际周期偏离理想公式 T = 2π√(m/k)。', '计次时少数了半个周期，或秒表启动、停止的时刻与振子到达端点不同步，引起周期测量误差。', '弹簧超出弹性限度或发生弯曲，使劲度系数发生变化，T 与 m、k 的关系不再准确。'],
      notes: ['振幅应控制在弹簧弹性限度以内，振动过程中弹簧始终沿水平直线，避免振子与导轨碰撞。', '本仿真取弹簧质量、阻力为零，重力与支持力平衡。竖直弹簧振子的平衡位置在弹簧伸长 mg/k 处，但周期公式仍为 T = 2π√(m/k)。动画按真实周期播放，x = A cos ωt，取 π = 3.1416。'],
      thinking: [
        { q: '把弹簧振子搬到月球上（重力加速度 g 变小），它的周期如何变化？', a: '水平弹簧振子的周期 T = 2π√(m/k)，只与 m、k 有关，与重力加速度无关；若为竖直弹簧振子，平衡位置会改变，但周期公式仍为 T = 2π√(m/k)，故周期不变。' },
        { q: '若振幅增大为原来的 2 倍，周期、最大速度和机械能各如何变化？', a: '周期与振幅无关，保持不变；最大速度 vₘ = ωA 变为原来的 2 倍；机械能 E = ½kA² 变为原来的 4 倍。' }
      ],
      mount: function (root, api) {
        'use strict';
        var reduce = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();
        root.innerHTML = `
          <div class="lab-sim-grid">
            <div class="lab-stage">
              <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="水平弹簧振子的简谐运动动画与 x–t 图像">
                <defs>
                  <marker id="t24-arrow" viewBox="0 0 10 10" refX="8.2" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto">
                    <path d="M0,0 L10,5 L0,10 Z" fill="#168f7a"></path>
                  </marker>
                </defs>
                <text x="28" y="24" font-size="12.5" font-weight="600" fill="#10344a" data-t24-info>T = 0.99 s · f = 1.01 Hz · E = 0.064 J</text>
                <text x="28" y="44" font-size="12" fill="#0e5a86" data-t24-live>t = 0.00 s · x = +8.0 cm · v = 0.00 m/s</text>
                <rect x="72" y="70" width="18" height="72" rx="2" fill="#c9dfec" stroke="#7fa3bb" stroke-width="1.5"></rect>
                <g stroke="#9fb7c7" stroke-width="1.3" stroke-linecap="round">
                  <line x1="75" y1="82" x2="88" y2="72"></line>
                  <line x1="75" y1="96" x2="88" y2="86"></line>
                  <line x1="75" y1="110" x2="88" y2="100"></line>
                  <line x1="75" y1="124" x2="88" y2="114"></line>
                  <line x1="75" y1="138" x2="88" y2="128"></line>
                </g>
                <line x1="90" y1="142" x2="612" y2="142" stroke="#9fb7c7" stroke-width="2.2" stroke-linecap="round"></line>
                <g stroke="#cfe2ee" stroke-width="1.5" stroke-linecap="round">
                  <line x1="104" y1="146" x2="96" y2="154"></line>
                  <line x1="132" y1="146" x2="124" y2="154"></line>
                  <line x1="160" y1="146" x2="152" y2="154"></line>
                  <line x1="188" y1="146" x2="180" y2="154"></line>
                  <line x1="216" y1="146" x2="208" y2="154"></line>
                  <line x1="244" y1="146" x2="236" y2="154"></line>
                  <line x1="272" y1="146" x2="264" y2="154"></line>
                  <line x1="300" y1="146" x2="292" y2="154"></line>
                  <line x1="328" y1="146" x2="320" y2="154"></line>
                  <line x1="356" y1="146" x2="348" y2="154"></line>
                  <line x1="384" y1="146" x2="376" y2="154"></line>
                  <line x1="412" y1="146" x2="404" y2="154"></line>
                  <line x1="440" y1="146" x2="432" y2="154"></line>
                  <line x1="468" y1="146" x2="460" y2="154"></line>
                  <line x1="496" y1="146" x2="488" y2="154"></line>
                  <line x1="524" y1="146" x2="516" y2="154"></line>
                  <line x1="552" y1="146" x2="544" y2="154"></line>
                  <line x1="580" y1="146" x2="572" y2="154"></line>
                  <line x1="608" y1="146" x2="600" y2="154"></line>
                </g>
                <line x1="350" y1="68" x2="350" y2="148" stroke="#8fb2c8" stroke-width="1.2" stroke-dasharray="5 5"></line>
                <text x="350" y="62" text-anchor="middle" font-size="10.5" fill="#5b768a">平衡位置 O</text>
                <path data-t24-spring d="" fill="none" stroke="#0e5a86" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"></path>
                <g data-t24-block>
                  <rect x="-35" y="100" width="70" height="40" rx="7" fill="#d68a1f" stroke="#9c6210" stroke-width="1.8"></rect>
                  <text x="0" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">m = 0.50 kg</text>
                </g>
                <line data-t24-varrow x1="350" y1="86" x2="350" y2="86" stroke="#168f7a" stroke-width="2.6" stroke-linecap="round" marker-end="url(#t24-arrow)" opacity="0"></line>
                <g data-t24-bracket></g>
                <text x="90" y="204" font-size="11.5" fill="#5b768a">x–t 图像（横轴 0 ~ 2T）</text>
                <line x1="90" y1="252" x2="574" y2="252" stroke="#9fb7c7" stroke-width="1.2"></line>
                <line x1="90" y1="212" x2="90" y2="288" stroke="#9fb7c7" stroke-width="1.2"></line>
                <line x1="330" y1="286" x2="330" y2="293" stroke="#9fb7c7" stroke-width="1.2"></line>
                <line x1="570" y1="286" x2="570" y2="293" stroke="#9fb7c7" stroke-width="1.2"></line>
                <path data-t24-curve d="" fill="none" stroke="#1f8bc4" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"></path>
                <text x="90" y="296" text-anchor="middle" font-size="10" fill="#5b768a">0</text>
                <text x="330" y="296" text-anchor="middle" font-size="10" fill="#5b768a">T</text>
                <text x="570" y="296" text-anchor="end" font-size="10" fill="#5b768a" data-t24-axis>2T = 1.99 s</text>
                <circle data-t24-dot cx="90" cy="252" r="4.2" fill="#c5443d"></circle>
              </svg>
            </div>
            <div class="lab-panel">
              <div class="lab-controls">
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t24-m">振子质量 m</label><span class="lab-control-value" data-t24-show="m">0.50 kg</span></div>
                  <input type="range" class="lab-slider" id="t24-m" data-lab-control="m" min="0.20" max="2.00" step="0.05" value="0.50">
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t24-k">劲度系数 k</label><span class="lab-control-value" data-t24-show="k">20 N/m</span></div>
                  <input type="range" class="lab-slider" id="t24-k" data-lab-control="k" min="5" max="50" step="1" value="20">
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t24-A">振幅 A</label><span class="lab-control-value" data-t24-show="A">8.0 cm</span></div>
                  <input type="range" class="lab-slider" id="t24-A" data-lab-control="A" min="0.02" max="0.15" step="0.01" value="0.08">
                </div>
              </div>
              <div class="lab-readouts">
                <div class="lab-readout"><small>周期 T = 2π√(m/k)</small><b data-lab-output="T">0.99</b><span>s</span></div>
                <div class="lab-readout"><small>频率 f = 1/T</small><b data-lab-output="f">1.01</b><span>Hz</span></div>
                <div class="lab-readout"><small>角频率 ω = √(k/m)</small><b data-lab-output="omega">6.32</b><span>rad/s</span></div>
                <div class="lab-readout"><small>总机械能 E = ½kA²</small><b data-lab-output="E">0.064</b><span>J</span></div>
                <div class="lab-readout"><small>最大速度 vₘ = ωA</small><b data-lab-output="vmax">0.51</b><span>m/s</span></div>
              </div>
            </div>
          </div>
          <div class="lab-note">模型条件：弹簧质量不计、摩擦阻力不计，振子在水平光滑面上做简谐运动，ω = √(k/m)，T = 2π√(m/k)。总机械能 E = ½kA² = ½mvₘ²，振幅越大能量越大，但周期与振幅无关。动画按真实周期播放，红色圆点表示 x–t 图像上的对应时刻。</div>
          <div class="lab-record-bar">
            <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
            <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
            <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>
          </div>
          <div class="lab-table-wrap">
            <table class="lab-data-table">
              <thead><tr><th>m/kg</th><th>k/(N/m)</th><th>A/cm</th><th>T/s</th><th>f/Hz</th><th>E/J</th><th>vₘ/(m/s)</th></tr></thead>
              <tbody data-lab-records></tbody>
            </table>
          </div>
        `;

        var q = function (sel) { return root.querySelector(sel); };
        var qa = function (sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
        var ctrl = {};
        qa('[data-lab-control]').forEach(function (el) { ctrl[el.getAttribute('data-lab-control')] = el; });
        var show = {};
        qa('[data-t24-show]').forEach(function (el) { show[el.getAttribute('data-t24-show')] = el; });
        var out = {};
        qa('[data-lab-output]').forEach(function (el) { out[el.getAttribute('data-lab-output')] = el; });
        var tbody = q('[data-lab-records]');
        var hint = q('[data-lab-record-hint]');
        var rows = 0;
        var cM = ctrl.m, cK = ctrl.k, cA = ctrl.A;
        var cur = { m: 0.5, k: 20, A: 0.08, T: 1, f: 1, omega: 6.32, E: 0.064, vmax: 0.51 };
        var anim = { t0: null };

        function calc() {
          var m = parseFloat(cM.value), k = parseFloat(cK.value), A = parseFloat(cA.value);
          if (!isFinite(m) || m <= 0) m = 0.5;
          if (!isFinite(k) || k <= 0) k = 20;
          if (!isFinite(A) || A <= 0) A = 0.08;
          var omega = Math.sqrt(k / m);
          var T = 2 * Math.PI * Math.sqrt(m / k);
          return { m: m, k: k, A: A, omega: omega, T: T, f: 1 / T, E: 0.5 * k * A * A, vmax: omega * A };
        }

        function draw(t) {
          var w = Math.sqrt(cur.k / cur.m);
          var A = cur.A;
          var x = A * Math.cos(w * t);
          var v = -A * w * Math.sin(w * t);
          var cx = 350 + x * 1100;
          q('[data-t24-block]').setAttribute('transform', 'translate(' + r2(cx) + ',0)');
          q('[data-t24-spring]').setAttribute('d', springPath(90, cx - 35, 120));
          var vpx = Math.max(-88, Math.min(88, v * 40));
          var va = q('[data-t24-varrow]');
          va.setAttribute('x1', r2(cx));
          va.setAttribute('x2', r2(cx + vpx));
          va.setAttribute('y1', '86');
          va.setAttribute('y2', '86');
          va.setAttribute('opacity', Math.abs(vpx) < 3 ? '0' : '1');
          var xs = (x >= 0 ? '+' : '') + api.fmt(x * 100, 1);
          q('[data-t24-live]').textContent = 't = ' + api.fmt(t, 2) + ' s · x = ' + xs + ' cm · v = ' + api.fmt(v, 2) + ' m/s';
          var ph = t % (2 * cur.T);
          var p = ph / cur.T;
          var dotx = 90 + 240 * p;
          var doty = 252 - 220 * A * Math.cos(2 * Math.PI * p);
          var dot = q('[data-t24-dot]');
          dot.setAttribute('cx', r2(dotx));
          dot.setAttribute('cy', r2(doty));
        }

        function sync() {
          cur = calc();
          show.m.textContent = api.fmt(cur.m, 2) + ' kg';
          show.k.textContent = api.fmt(cur.k, 1) + ' N/m';
          show.A.textContent = api.fmt(cur.A * 100, 1) + ' cm';
          out.T.textContent = api.fmt(cur.T, 2);
          out.f.textContent = api.fmt(cur.f, 2);
          out.omega.textContent = api.fmt(cur.omega, 2);
          out.E.textContent = api.fmt(cur.E, 3);
          out.vmax.textContent = api.fmt(cur.vmax, 2);
          q('[data-t24-info]').textContent = 'T = ' + api.fmt(cur.T, 2) + ' s · f = ' + api.fmt(cur.f, 2) + ' Hz · E = ' + api.fmt(cur.E, 3) + ' J';
          var Apx = cur.A * 1100;
          q('[data-t24-bracket]').innerHTML =
            '<line x1="' + r2(350 - Apx) + '" y1="166" x2="' + r2(350 + Apx) + '" y2="166" stroke="#0e5a86" stroke-width="1.3"></line>' +
            '<line x1="' + r2(350 - Apx) + '" y1="160" x2="' + r2(350 - Apx) + '" y2="172" stroke="#0e5a86" stroke-width="1.3"></line>' +
            '<line x1="' + r2(350 + Apx) + '" y1="160" x2="' + r2(350 + Apx) + '" y2="172" stroke="#0e5a86" stroke-width="1.3"></line>' +
            '<text x="350" y="184" text-anchor="middle" font-size="11.5" fill="#0e5a86">振幅 A = ' + api.fmt(cur.A * 100, 1) + ' cm</text>';
          var d = '';
          for (var i = 0; i <= 80; i++) {
            var p = i / 40;
            var px = 90 + 240 * p;
            var py = 252 - 220 * cur.A * Math.cos(2 * Math.PI * p);
            d += (i === 0 ? 'M ' : ' L ') + r2(px) + ' ' + r2(py);
          }
          q('[data-t24-curve]').setAttribute('d', d);
          q('[data-t24-axis]').textContent = '2T = ' + api.fmt(2 * cur.T, 2) + ' s';
          anim.t0 = null;
          draw(0);
        }

        function tick(ms) {
          if (anim.t0 === null) anim.t0 = ms;
          draw((ms - anim.t0) / 1000);
        }

        qa('input[type="range"]').forEach(function (el) { el.addEventListener('input', sync); });
        q('[data-lab-action="record"]').addEventListener('click', function () {
          var c = calc();
          var cells = [api.fmt(c.m, 2), api.fmt(c.k, 1), api.fmt(c.A * 100, 1), api.fmt(c.T, 2), api.fmt(c.f, 2), api.fmt(c.E, 3), api.fmt(c.vmax, 2)];
          tbody.insertAdjacentHTML('beforeend', '<tr><td>' + cells.join('</td><td>') + '</td></tr>');
          rows += 1;
          hint.textContent = '已记录 ' + rows + ' 组';
        });
        q('[data-lab-action="clear"]').addEventListener('click', function () {
          tbody.innerHTML = '';
          rows = 0;
          hint.textContent = '已记录 0 组';
        });

        sync();
        if (!reduce) api.raf(tick);
      }
    },

    {
      id: 'T25-lab',
      topicId: 'T25',
      title: '探究机械波的波速、波长与频率的关系',
      type: '虚拟仿真',
      tagline: '调节波源频率与介质波速，观察行波传播并测量波长、周期，探究 λ = v/f。',
      aim: '通过改变波源频率 f、由介质决定的波速 v 和振幅 A，观察绳波的传播过程，测量或计算波长 λ 与周期 T，探究机械波的波长、波速与频率之间的关系，理解 T = 1/f 与 λ = vT = v/f。',
      equipment: ['波源（频率可调的振动发生器）', '轻绳（或弹簧、水槽）', '频闪仪或高速摄像机', '毫米刻度尺', '秒表（或频率计）', '振幅调节装置'],
      principle: '机械波是振动在介质中的传播。波源每完成一次全振动，波沿传播方向前进一个波长，因此波速 v、波长 λ 与周期 T 满足 v = λ/T；又因频率 f = 1/T，故 v = λf，即 λ = v/f，T = 1/f。\n\n波速 v 由介质的性质决定（例如绳波的波速由绳的张力与线密度决定），波从一种介质进入另一种介质时频率 f 不变，波速和波长会改变。波源频率 f 由波源决定，与介质无关；周期 T = 1/f 既是波源振动的周期，也是介质中每个质点振动的周期。增大振幅 A 只增大波的能量和质点的振幅，不改变波速、频率和波长。在波形图上，相邻两个波峰（或波谷）之间的距离等于一个波长。',
      steps: [
        '固定轻绳的一端，另一端连接频率可调的振动源，使绳处于适当张紧状态。',
        '开启波源并设定频率 f，待波形稳定后，用刻度尺测出相邻波峰（或波谷）之间的距离，即波长 λ。',
        '保持波速（绳的张力与材质）不变，改变波源频率 f，分别测量对应的波长 λ 并记录。',
        '保持频率 f 不变，改变绳的张力或换用不同介质以改变波速 v，测量波长并记录。',
        '改变振幅 A，观察波长与频率是否变化，比较波形的振幅与能量。',
        '由 f 计算周期 T = 1/f，并比较 λf 与 v、λ 与 v/f 是否一致。'
      ],
      dataProcessing: '记录每组 f、v、A、λ，计算 T = 1/f 以及 λf 的乘积，并与波速 v 比较。以 f 为横轴、λ 为纵轴作图：波速一定时，图线是双曲线的一支，λ 与 f 成反比；以 1/f（即 T）为横轴、λ 为纵轴作图，图线为过原点的直线，斜率等于波速 v。改变波速 v 时，比较相同频率下的波长，验证 λ = vT = v/f。',
      conclusion: '机械波的波长 λ 等于波速 v 与周期 T 的乘积，也等于波速与频率 f 的比值，即 v = λ/T = λf，λ = v/f，T = 1/f。波速由介质决定，频率由波源决定；频率越高，波长越短。振幅只影响波的能量和质点振幅，不影响波速、频率和波长。',
      errors: ['用刻度尺测量相邻波峰间距时，波峰位置判断不准或波形尚未稳定，导致波长读数存在误差。', '绳的张力或介质不均匀，使波速发生变化，波长随位置改变，λf 不再等于设定的波速。', '波源实际频率与设定值不一致，或读数前未待波形稳定，导致 λf 与 v 出现偏差。'],
      notes: ['绳波应在弹性限度内传播，张力不宜过大；测量波长时可取多个波长求平均以减小偶然误差。', '本仿真为无衰减、无反射的行波模型：波沿 x 轴正方向以恒定波速 v 传播，绳长取 8.0 m，振幅 A 为质点在竖直方向偏离平衡位置的最大距离。动画按真实时间播放。'],
      thinking: [
        { q: '波从绳传入另一种介质时，频率、波速和波长如何变化？', a: '频率由波源决定，保持不变；波速由新介质决定，通常发生改变；由 λ = v/f 可知，波长随波速按比例改变。' },
        { q: '若波源频率变为原来的 2 倍，波速不变，波长如何变化？', a: '波速由介质决定，保持不变；由 λ = v/f 可知波长变为原来的 1/2，周期 T = 1/f 也变为原来的 1/2。' }
      ],
      mount: function (root, api) {
        'use strict';
        var reduce = typeof api.prefersReducedMotion === 'function' && api.prefersReducedMotion();
        root.innerHTML = `
          <div class="lab-sim-grid">
            <div class="lab-stage">
              <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="绳上机械波向右传播的行波动画">
                <defs>
                  <marker id="t25-arrow" viewBox="0 0 10 10" refX="8.2" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto">
                    <path d="M0,0 L10,5 L0,10 Z" fill="#0e5a86"></path>
                  </marker>
                </defs>
                <text x="28" y="26" font-size="12.5" font-weight="600" fill="#10344a" data-t25-info>f = 1.00 Hz · T = 1.00 s · v = 2.00 m/s · A = 6.0 cm</text>
                <text x="612" y="26" text-anchor="end" font-size="12.5" font-weight="700" fill="#168f7a" data-t25-lambda>λ = v/f = 2.00 m</text>
                <g data-t25-bracket></g>
                <line x1="52" y1="165" x2="608" y2="165" stroke="#c7dcea" stroke-width="1.2" stroke-dasharray="4 6"></line>
                <path data-t25-wave fill="none" stroke="#1f8bc4" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"></path>
                <circle data-t25-dot cx="330" cy="165" r="5" fill="#c5443d"></circle>
                <text data-t25-dotlabel x="341" y="169" font-size="12" font-weight="700" fill="#c5443d">P</text>
                <line x1="500" y1="274" x2="592" y2="274" stroke="#0e5a86" stroke-width="2.2" stroke-linecap="round" marker-end="url(#t25-arrow)"></line>
                <text x="492" y="278" text-anchor="end" font-size="11" fill="#0e5a86">波传播方向 v</text>
                <text x="52" y="292" font-size="11" fill="#5b768a">绳上质点 P 只在平衡位置附近上下振动，不随波迁移</text>
              </svg>
            </div>
            <div class="lab-panel">
              <div class="lab-controls">
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t25-f">波源频率 f</label><span class="lab-control-value" data-t25-show="f">1.00 Hz</span></div>
                  <input type="range" class="lab-slider" id="t25-f" data-lab-control="f" min="0.5" max="2.0" step="0.1" value="1.0">
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t25-v">波速 v（由介质决定）</label><span class="lab-control-value" data-t25-show="v">2.00 m/s</span></div>
                  <input type="range" class="lab-slider" id="t25-v" data-lab-control="v" min="1.0" max="4.0" step="0.2" value="2.0">
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t25-A">振幅 A</label><span class="lab-control-value" data-t25-show="A">6.0 cm</span></div>
                  <input type="range" class="lab-slider" id="t25-A" data-lab-control="A" min="2" max="10" step="0.5" value="6">
                </div>
              </div>
              <div class="lab-readouts">
                <div class="lab-readout"><small>波长 λ = v/f</small><b data-lab-output="lambda">2.00</b><span>m</span></div>
                <div class="lab-readout"><small>周期 T = 1/f</small><b data-lab-output="T">1.00</b><span>s</span></div>
                <div class="lab-readout"><small>波速 v</small><b data-lab-output="v">2.00</b><span>m/s</span></div>
                <div class="lab-readout"><small>校验 λ·f</small><b data-lab-output="lambdaF">2.00</b><span>m/s</span></div>
                <div class="lab-readout"><small>最大速度 vₘ = 2πfA</small><b data-lab-output="vmax">0.38</b><span>m/s</span></div>
              </div>
            </div>
          </div>
          <div class="lab-note">模型条件：波沿绳无衰减、无反射地向右传播，波速 v 由介质（绳的张力与线密度）决定，改变频率 f 时 v 不变。波长 λ 用绿色括号标出，表示波形上相邻两个同相位点之间的距离；绳长取 8.0 m，因此屏上可显示波长 0.5～8.0 m 的波形。改变振幅 A 只改变波形的上下幅度，不改变 λ、f 和 v，但质点振动的最大速度 vₘ = 2πfA 随振幅增大而增大。</div>
          <div class="lab-record-bar">
            <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
            <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
            <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>
          </div>
          <div class="lab-table-wrap">
            <table class="lab-data-table">
              <thead><tr><th>f/Hz</th><th>v/(m/s)</th><th>A/cm</th><th>λ/m</th><th>T/s</th><th>λf/(m/s)</th></tr></thead>
              <tbody data-lab-records></tbody>
            </table>
          </div>
        `;

        var q = function (sel) { return root.querySelector(sel); };
        var qa = function (sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
        var ctrl = {};
        qa('[data-lab-control]').forEach(function (el) { ctrl[el.getAttribute('data-lab-control')] = el; });
        var show = {};
        qa('[data-t25-show]').forEach(function (el) { show[el.getAttribute('data-t25-show')] = el; });
        var out = {};
        qa('[data-lab-output]').forEach(function (el) { out[el.getAttribute('data-lab-output')] = el; });
        var tbody = q('[data-lab-records]');
        var hint = q('[data-lab-record-hint]');
        var rows = 0;
        var cF = ctrl.f, cV = ctrl.v, cA = ctrl.A;
        var cur = { f: 1, v: 2, A: 6, T: 1, lam: 2, lambdaF: 2, vmax: 0.376991 };
        var anim = { t0: null };

        function calc() {
          var f = parseFloat(cF.value), v = parseFloat(cV.value), A = parseFloat(cA.value);
          if (!isFinite(f) || f <= 0) f = 1;
          if (!isFinite(v) || v <= 0) v = 2;
          if (!isFinite(A) || A <= 0) A = 6;
          var lam = v / f;
          return { f: f, v: v, A: A, T: 1 / f, lam: lam, lambdaF: lam * f, vmax: 2 * Math.PI * f * A / 100 };
        }

        function draw(t) {
          var amp = cur.A * 9;
          var Lpx = cur.lam * 67.5;
          var n = 120;
          var d = '';
          for (var i = 0; i <= n; i++) {
            var px = 60 + (540 * i) / n;
            var y = 165 - amp * Math.sin(2 * Math.PI * ((px - 60) / Lpx - cur.f * t));
            d += (i === 0 ? 'M ' : ' L ') + r2(px) + ' ' + r2(y);
          }
          q('[data-t25-wave]').setAttribute('d', d);
          var pd = (330 - 60) / Lpx - cur.f * t;
          var py = 165 - amp * Math.sin(2 * Math.PI * pd);
          var dot = q('[data-t25-dot]');
          dot.setAttribute('cx', '330');
          dot.setAttribute('cy', r2(py));
          var dl = q('[data-t25-dotlabel]');
          dl.setAttribute('x', '341');
          dl.setAttribute('y', r2(py + 4));
        }

        function sync() {
          cur = calc();
          show.f.textContent = api.fmt(cur.f, 2) + ' Hz';
          show.v.textContent = api.fmt(cur.v, 2) + ' m/s';
          show.A.textContent = api.fmt(cur.A, 1) + ' cm';
          out.lambda.textContent = api.fmt(cur.lam, 2);
          out.T.textContent = api.fmt(cur.T, 2);
          out.v.textContent = api.fmt(cur.v, 2);
          out.lambdaF.textContent = api.fmt(cur.lambdaF, 2);
          out.vmax.textContent = api.fmt(cur.vmax, 2);
          q('[data-t25-info]').textContent = 'f = ' + api.fmt(cur.f, 2) + ' Hz · T = ' + api.fmt(cur.T, 2) + ' s · v = ' + api.fmt(cur.v, 2) + ' m/s · A = ' + api.fmt(cur.A, 1) + ' cm';
          q('[data-t25-lambda]').textContent = 'λ = v/f = ' + api.fmt(cur.lam, 2) + ' m';
          var bx1 = 60 + cur.lam * 67.5;
          var mid = (60 + bx1) / 2;
          q('[data-t25-bracket]').innerHTML =
            '<line x1="60" y1="56" x2="' + r2(bx1) + '" y2="56" stroke="#168f7a" stroke-width="1.6"></line>' +
            '<line x1="60" y1="49" x2="60" y2="63" stroke="#168f7a" stroke-width="1.6"></line>' +
            '<line x1="' + r2(bx1) + '" y1="49" x2="' + r2(bx1) + '" y2="63" stroke="#168f7a" stroke-width="1.6"></line>' +
            '<text x="' + r2(mid) + '" y="43" text-anchor="middle" font-size="12" font-weight="600" fill="#168f7a">λ = ' + api.fmt(cur.lam, 2) + ' m</text>' +
            '<line x1="60" y1="63" x2="60" y2="264" stroke="#b7d3e3" stroke-width="1" stroke-dasharray="3 5"></line>' +
            '<line x1="' + r2(bx1) + '" y1="63" x2="' + r2(bx1) + '" y2="264" stroke="#b7d3e3" stroke-width="1" stroke-dasharray="3 5"></line>';
          anim.t0 = null;
          draw(0);
        }

        function tick(ms) {
          if (anim.t0 === null) anim.t0 = ms;
          draw((ms - anim.t0) / 1000);
        }

        qa('input[type="range"]').forEach(function (el) { el.addEventListener('input', sync); });
        q('[data-lab-action="record"]').addEventListener('click', function () {
          var c = calc();
          var cells = [api.fmt(c.f, 2), api.fmt(c.v, 2), api.fmt(c.A, 1), api.fmt(c.lam, 2), api.fmt(c.T, 2), api.fmt(c.lambdaF, 2)];
          tbody.insertAdjacentHTML('beforeend', '<tr><td>' + cells.join('</td><td>') + '</td></tr>');
          rows += 1;
          hint.textContent = '已记录 ' + rows + ' 组';
        });
        q('[data-lab-action="clear"]').addEventListener('click', function () {
          tbody.innerHTML = '';
          rows = 0;
          hint.textContent = '已记录 0 组';
        });

        sync();
        if (!reduce) api.raf(tick);
      }
    },

    {
      id: 'T26-lab',
      topicId: 'T26',
      title: '测量玻璃砖的折射率',
      type: '教材实验',
      tagline: '让光线斜射入玻璃砖，测量入射角与折射角，计算折射率并观察全反射。',
      aim: '通过插针法（或仿真光路）测量光从空气斜射入玻璃砖时的入射角 θ₁ 和折射角 θ₂，计算玻璃砖的折射率 n = sinθ₁/sinθ₂，验证折射定律；再改变入射角与光的传播方向，探究光从玻璃射向空气时的临界角 C 与全反射条件。',
      equipment: ['长方体玻璃砖（两对面平行）', '白纸、大头针若干', '量角器、毫米刻度尺、铅笔', '激光笔（或平行光源）', '软木板或泡沫板', '光具座（可选）'],
      principle: '光从空气斜射入玻璃砖时会发生折射，入射角 θ₁（空气中的光线与法线的夹角）与折射角 θ₂（玻璃中的光线与法线的夹角）满足折射定律：sinθ₁/sinθ₂ = n，n 为玻璃相对空气的折射率。\n\n折射率由介质本身及光的频率决定，玻璃对可见光的折射率约为 1.5。光从玻璃射向空气时，sinθ₂ = n·sinθ₁：当入射角 θ₁ 增大到临界角 C = arcsin(1/n) 时，折射角 θ₂ 恰好达到 90°，折射光线沿界面掠过；当 θ₁ ≥ C 时，折射光线消失，光全部反射回玻璃，这就是全反射。光从空气射向玻璃时 sinθ₂ = sinθ₁/n ≤ 1/n < 1 恒有解，不会发生全反射。',
      steps: [
        '在白纸上画出玻璃砖两条平行的界面位置，标出法线，记下玻璃砖的边界。',
        '在玻璃砖一侧（空气）插上两枚大头针 P₁、P₂，用直尺确定入射光线方向，找到入射点 O 并测出入射角 θ₁。',
        '从玻璃砖另一侧透过玻璃观察，插上 P₃、P₄，使 P₃ 挡住 P₁、P₂ 的像，P₄ 挡住 P₃ 及 P₁、P₂ 的像。',
        '移去玻璃砖和大头针，连接 P₃P₄ 与另一界面交于 O′，连接 OO′ 即为玻璃中的折射光线，量出折射角 θ₂。',
        '分别用量角器测出多组入射角 θ₁ 与对应的折射角 θ₂，并记录在表格中。',
        '计算各组 sinθ₁、sinθ₂ 及比值 sinθ₁/sinθ₂，求出玻璃砖的折射率 n 并分析比值是否恒定。',
        '改变入射角重复实验，再让光从玻璃射向空气，逐渐增大入射角，观察折射光线消失、发生全反射的现象。'
      ],
      dataProcessing: '逐组记录 θ₁、θ₂、n 和光路状态。计算 sinθ₁ 与 sinθ₂，求出比值 sinθ₁/sinθ₂，多次测量取平均值作为玻璃砖的折射率。以 sinθ₁ 为纵坐标、sinθ₂ 为横坐标作图，图线应为过原点的直线，其斜率等于折射率 n。由 n = 1/sinC 可求出临界角 C，并与全反射现象中观察到的临界角比较。注意入射角和折射角都必须从法线量起，且光从玻璃射向空气时 sinθ₁/sinθ₂ = 1/n。',
      conclusion: '光从空气斜射入玻璃时，入射角的正弦与折射角的正弦之比为常数，即 sinθ₁/sinθ₂ = n，测得玻璃砖的折射率约为 1.5（不同玻璃略有差异）。光从玻璃射向空气时，当入射角 θ₁ 大于或等于临界角 C = arcsin(1/n) 时发生全反射，折射光线消失，光全部反射回玻璃；而光从空气射向玻璃时不会发生全反射。',
      errors: ['插针时大头针没有竖直插稳或两针间距过小，使入射光线和折射光线方向的确定产生偏差。', '玻璃砖两界面不平行，或测量入射角、折射角时没有从法线量起，导致角度读数误差。', '玻璃砖未与所画界面严格对齐，或观察 P₃、P₄ 时眼睛斜视，使折射光路发生偏移。'],
      notes: ['入射角不宜过小（折射角太小，读数相对误差大），也不宜过大（反射光过强使折射像变暗），一般取 15°～75° 之间多测几组。', '本仿真中玻璃砖上、下两界面平行，光从空气射入玻璃后出射光线与入射光线平行；临界角 C = arcsin(1/n) 只对“玻璃 → 空气”方向有意义。拖动滑块或切换传播方向即可实时观察光路变化，无需动画播放。'],
      thinking: [
        { q: '为什么用插针法确定折射光路时，要求 P₃ 挡住 P₁、P₂ 的像，P₄ 挡住 P₃ 及 P₁、P₂ 的像？', a: '这样能保证 P₁、P₂、P₃、P₄ 位于同一条从玻璃射出的折射光线上，从而准确确定出射光线；连接入射点 O 与出射点 O′ 即得玻璃中的折射光线，进而测量折射角。' },
        { q: '某同学测得光从空气射入某玻璃时入射角为 45°，折射角为 30°，该玻璃的折射率和临界角各为多少？', a: 'n = sin45°/sin30° = (√2/2)/(1/2) = √2 ≈ 1.41；临界角 C = arcsin(1/n) = arcsin(1/√2) = 45°。若光从该玻璃射向空气，入射角为 45° 时恰好发生全反射。' }
      ],
      mount: function (root, api) {
        'use strict';
        root.innerHTML = `
          <div class="lab-sim-grid">
            <div class="lab-stage">
              <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="光通过玻璃砖的折射与全反射光路图">
                <defs>
                  <marker id="t26-arrow-in" viewBox="0 0 10 10" refX="8.2" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto">
                    <path d="M0,0 L10,5 L0,10 Z" fill="#0e5a86"></path>
                  </marker>
                  <marker id="t26-arrow-refr" viewBox="0 0 10 10" refX="8.2" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto">
                    <path d="M0,0 L10,5 L0,10 Z" fill="#168f7a"></path>
                  </marker>
                  <marker id="t26-arrow-refl" viewBox="0 0 10 10" refX="8.2" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto">
                    <path d="M0,0 L10,5 L0,10 Z" fill="#d68a1f"></path>
                  </marker>
                </defs>
                <g data-t26-scene></g>
              </svg>
            </div>
            <div class="lab-panel">
              <div class="lab-controls">
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t26-dir">光传播方向</label><span class="lab-control-value">空气 ⇄ 玻璃</span></div>
                  <select class="lab-select" id="t26-dir" data-lab-control="direction">
                    <option value="air-glass" selected>空气 → 玻璃</option>
                    <option value="glass-air">玻璃 → 空气</option>
                  </select>
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t26-theta1">入射角 θ₁（与法线夹角）</label><span class="lab-control-value" data-t26-show="theta1">45°</span></div>
                  <input type="range" class="lab-slider" id="t26-theta1" data-lab-control="theta1" min="5" max="85" step="1" value="45">
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t26-n">玻璃折射率 n</label><span class="lab-control-value" data-t26-show="n">1.50</span></div>
                  <input type="range" class="lab-slider" id="t26-n" data-lab-control="n" min="1.10" max="2.00" step="0.01" value="1.50">
                </div>
              </div>
              <div class="lab-readouts">
                <div class="lab-readout"><small>折射角 θ₂</small><b data-lab-output="theta2">28.13</b><span>°</span></div>
                <div class="lab-readout"><small>临界角 C</small><b data-lab-output="C">41.81</b><span>°</span></div>
                <div class="lab-readout"><small>sinθ₁ / sinθ₂</small><b data-lab-output="ratio">1.50</b><span></span></div>
                <div class="lab-readout"><small>光路状态</small><b data-lab-output="state">折射</b><span>&nbsp;</span></div>
              </div>
            </div>
          </div>
          <div class="lab-note" data-t26-note>空气 → 玻璃：由 n = sinθ₁/sinθ₂ 得 sinθ₂ = sinθ₁/n，θ₂ = arcsin(sinθ₁/n) = 28.13°；测得 n = sinθ₁/sinθ₂ = 1.50。出射光线与入射光线平行。空气 → 玻璃不会发生全反射，临界角 C = arcsin(1/n) = 41.81° 只对玻璃 → 空气方向有意义。</div>
          <div class="lab-record-bar">
            <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
            <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
            <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>
          </div>
          <div class="lab-table-wrap">
            <table class="lab-data-table">
              <thead><tr><th>传播方向</th><th>θ₁/(°)</th><th>n</th><th>θ₂/(°)</th><th>C/(°)</th><th>状态</th></tr></thead>
              <tbody data-lab-records></tbody>
            </table>
          </div>
        `;

        var q = function (sel) { return root.querySelector(sel); };
        var qa = function (sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
        var ctrl = {};
        qa('[data-lab-control]').forEach(function (el) { ctrl[el.getAttribute('data-lab-control')] = el; });
        var show = {};
        qa('[data-t26-show]').forEach(function (el) { show[el.getAttribute('data-t26-show')] = el; });
        var out = {};
        qa('[data-lab-output]').forEach(function (el) { out[el.getAttribute('data-lab-output')] = el; });
        var tbody = q('[data-lab-records]');
        var hint = q('[data-lab-record-hint]');
        var rows = 0;
        var cTheta = ctrl.theta1, cN = ctrl.n, cDir = ctrl.direction;
        var cur = { theta1: 45, th1: 0.7854, n: 1.5, isGA: false, tir: false, C: 0.7297, Cdeg: 41.81, th2: 0.4909, th2deg: 28.13, ratio: 1.5 };

        function calc() {
          var th1d = parseFloat(cTheta.value);
          var n = parseFloat(cN.value);
          if (!isFinite(th1d)) th1d = 45;
          if (!isFinite(n) || n <= 0) n = 1.5;
          var isGA = cDir.value === 'glass-air';
          var th1 = th1d * Math.PI / 180;
          var C = Math.asin(1 / n);
          var tir = isGA && th1 >= C - 1e-9;
          var th2 = tir ? null : Math.asin(isGA ? n * Math.sin(th1) : Math.sin(th1) / n);
          var ratio = tir ? null : (isGA ? 1 / n : n);
          return {
            theta1: th1d, th1: th1, n: n, isGA: isGA, tir: tir,
            C: C, Cdeg: C * 180 / Math.PI,
            th2: th2, th2deg: th2 === null ? null : th2 * 180 / Math.PI,
            ratio: ratio
          };
        }

        function stateText(c) {
          if (c.tir) return '全反射';
          return '折射';
        }

        function buildScene(c) {
          var s1 = Math.sin(c.th1), c1 = Math.cos(c.th1);
          var n = c.n, isGA = c.isGA;
          var P1x = 300 - 100 * s1, P1y = 150 - 100 * c1;
          var halo = ' stroke="#f4fbff" stroke-width="3.2" paint-order="stroke" stroke-linejoin="round"';
          var s = '';
          s += '<rect x="0" y="0" width="640" height="300" fill="#f4fbff"></rect>';
          if (isGA) {
            s += '<rect x="120" y="36" width="450" height="114" rx="4" fill="#d9f0fb" stroke="#1f8bc4" stroke-width="1.6"></rect>';
            s += '<text x="20" y="24" font-size="13" font-weight="700" fill="#10344a">光路图：玻璃 → 空气</text>';
            s += '<text x="136" y="56" font-size="11.5" fill="#0e5a86"' + halo + '>玻璃 n = ' + api.fmt(n, 2) + '</text>';
            s += '<text x="36" y="286" font-size="11.5" fill="#0e5a86"' + halo + '>空气 n = 1.00</text>';
          } else {
            s += '<rect x="120" y="150" width="450" height="88" rx="4" fill="#d9f0fb" stroke="#1f8bc4" stroke-width="1.6"></rect>';
            s += '<text x="20" y="24" font-size="13" font-weight="700" fill="#10344a">光路图：空气 → 玻璃</text>';
            s += '<text x="32" y="52" font-size="11.5" fill="#0e5a86"' + halo + '>空气 n = 1.00</text>';
            s += '<text x="132" y="228" font-size="11.5" fill="#0e5a86"' + halo + '>玻璃 n = ' + api.fmt(n, 2) + '</text>';
          }
          // 法线
          s += '<line x1="300" y1="38" x2="300" y2="284" stroke="#8fb2c8" stroke-width="1.2" stroke-dasharray="6 5"></line>';
          s += '<text x="307" y="46" font-size="10.5" fill="#5b768a"' + halo + '>法线</text>';
          // 入射光线
          s += '<line x1="' + r2(P1x) + '" y1="' + r2(P1y) + '" x2="300" y2="150" stroke="#0e5a86" stroke-width="2.6" marker-end="url(#t26-arrow-in)"></line>';
          var lx1 = 300 - 50 * s1 - 16 * c1, ly1 = 150 - 50 * c1 + 16 * s1;
          s += '<text x="' + r2(lx1) + '" y="' + r2(ly1) + '" text-anchor="end" font-size="11.5" fill="#0e5a86"' + halo + '>入射光线</text>';
          // θ1 圆弧与标注
          s += '<path d="M ' + r2(300 - 40 * s1) + ' ' + r2(150 - 40 * c1) + ' A 40 40 0 0 1 300 110" fill="none" stroke="#0e5a86" stroke-width="1.4"></path>';
          if (c.theta1 >= 20) {
            s += '<text x="' + r2(300 - 58 * Math.sin(c.th1 / 2)) + '" y="' + r2(150 - 58 * Math.cos(c.th1 / 2) + 4) + '" text-anchor="middle" font-size="12" font-weight="600" fill="#0e5a86"' + halo + '>θ₁</text>';
          } else {
            s += '<text x="' + r2(300 - 70 * Math.tan(c.th1) - 12) + '" y="114" text-anchor="end" font-size="12" font-weight="600" fill="#0e5a86"' + halo + '>θ₁</text>';
          }
          // θ2 圆弧与标注（全反射时没有折射角）
          if (!c.tir) {
            var th2 = c.th2;
            s += '<path d="M 300 186 A 36 36 0 0 0 ' + r2(300 + 36 * Math.sin(th2)) + ' ' + r2(150 + 36 * Math.cos(th2)) + '" fill="none" stroke="#168f7a" stroke-width="1.4"></path>';
            if (c.th2deg >= 25) {
              s += '<text x="' + r2(300 + 64 * Math.sin(th2 / 2)) + '" y="' + r2(150 + 64 * Math.cos(th2 / 2) + 4) + '" text-anchor="middle" font-size="12" font-weight="600" fill="#168f7a"' + halo + '>θ₂</text>';
            } else {
              s += '<text x="' + r2(300 + 90 * Math.tan(th2) + 10) + '" y="220" text-anchor="start" font-size="12" font-weight="600" fill="#168f7a"' + halo + '>θ₂</text>';
            }
          }
          // 折射 / 全反射光线
          if (!isGA) {
            var O2x = 300 + 88 * Math.tan(c.th2);
            var P3x = O2x + 44 * s1, P3y = 238 + 44 * c1;
            s += '<line x1="' + r2(O2x) + '" y1="214" x2="' + r2(O2x) + '" y2="262" stroke="#8fb2c8" stroke-width="1.2" stroke-dasharray="5 4"></line>';
            s += '<line x1="300" y1="150" x2="' + r2(O2x) + '" y2="238" stroke="#168f7a" stroke-width="2.8" marker-end="url(#t26-arrow-refr)"></line>';
            s += '<line x1="' + r2(O2x) + '" y1="238" x2="' + r2(P3x) + '" y2="' + r2(P3y) + '" stroke="#168f7a" stroke-width="2.4" marker-end="url(#t26-arrow-refr)"></line>';
            s += '<circle cx="' + r2(O2x) + '" cy="238" r="2.6" fill="#168f7a"></circle>';
            s += '<text x="' + r2((300 + O2x) / 2 + 9) + '" y="192" font-size="11.5" fill="#168f7a"' + halo + '>折射光线</text>';
            s += '<text x="' + r2(P3x + 8) + '" y="' + r2(P3y + 4) + '" font-size="11.5" fill="#168f7a"' + halo + '>出射光线</text>';
          } else if (c.tir) {
            var Rx = 300 + 118 * s1, Ry = 150 - 118 * c1;
            s += '<line x1="300" y1="150" x2="' + r2(Rx) + '" y2="' + r2(Ry) + '" stroke="#d68a1f" stroke-width="2.8" marker-end="url(#t26-arrow-refl)"></line>';
            s += '<text x="' + r2(Rx + 8) + '" y="' + r2(Ry + 16) + '" font-size="11.5" fill="#b06a0e"' + halo + '>反射光线</text>';
            s += '<rect x="356" y="182" width="196" height="30" rx="15" fill="#fdecea" stroke="#c5443d" stroke-width="1.3"></rect>';
            s += '<text x="454" y="202" text-anchor="middle" font-size="12" font-weight="700" fill="#c5443d">全反射：无折射光线</text>';
          } else {
            var Ex = 300 + 110 * Math.sin(c.th2), Ey = 150 + 110 * Math.cos(c.th2);
            s += '<line x1="300" y1="150" x2="' + r2(Ex) + '" y2="' + r2(Ey) + '" stroke="#168f7a" stroke-width="2.8" marker-end="url(#t26-arrow-refr)"></line>';
            s += '<text x="' + r2(Ex + 8) + '" y="' + r2(Ey + 16) + '" font-size="11.5" fill="#168f7a"' + halo + '>折射光线</text>';
          }
          s += '<circle cx="300" cy="150" r="3.4" fill="#10344a"></circle>';
          q('[data-t26-scene]').innerHTML = s;
        }

        function sync() {
          cur = calc();
          show.theta1.textContent = api.fmt(cur.theta1, 0) + '°';
          show.n.textContent = api.fmt(cur.n, 2);
          out.theta2.textContent = cur.tir ? '—' : api.fmt(cur.th2deg, 2);
          out.C.textContent = api.fmt(cur.Cdeg, 2);
          out.ratio.textContent = cur.tir ? '—' : api.fmt(cur.ratio, 2);
          out.state.textContent = stateText(cur);
          var note;
          if (!cur.isGA) {
            note = '<strong>空气 → 玻璃：</strong>由 n = sinθ₁/sinθ₂ 得 sinθ₂ = sinθ₁/n，θ₂ = arcsin(sinθ₁/n) = ' + api.fmt(cur.th2deg, 2) + '°；测得 n = sinθ₁/sinθ₂ = ' + api.fmt(cur.ratio, 2) + '。出射光线与入射光线平行。空气 → 玻璃不会发生全反射，临界角 C = arcsin(1/n) = ' + api.fmt(cur.Cdeg, 2) + '° 只对玻璃 → 空气方向有意义。';
          } else if (cur.tir) {
            note = '<strong>玻璃 → 空气（全反射）：</strong>θ₁ = ' + api.fmt(cur.theta1, 0) + '° ≥ C = arcsin(1/n) = ' + api.fmt(cur.Cdeg, 2) + '°，折射光线消失，光全部反射回玻璃。此时 sinθ₂ = n·sinθ₁ > 1 无解，不能用折射定律计算折射角。';
          } else {
            note = '<strong>玻璃 → 空气（折射）：</strong>由 sinθ₁/sinθ₂ = 1/n 得 sinθ₂ = n·sinθ₁，θ₂ = arcsin(n·sinθ₁) = ' + api.fmt(cur.th2deg, 2) + '°；sinθ₁/sinθ₂ = 1/n = ' + api.fmt(cur.ratio, 2) + '。只有当 θ₁ ≥ C = ' + api.fmt(cur.Cdeg, 2) + '° 时才会发生全反射。';
          }
          q('[data-t26-note]').innerHTML = note;
          buildScene(cur);
        }

        qa('input[type="range"]').forEach(function (el) { el.addEventListener('input', sync); });
        cDir.addEventListener('change', sync);
        q('[data-lab-action="record"]').addEventListener('click', function () {
          var c = calc();
          var cells = [c.isGA ? '玻璃→空气' : '空气→玻璃', api.fmt(c.theta1, 0), api.fmt(c.n, 2), c.tir ? '—' : api.fmt(c.th2deg, 2), api.fmt(c.Cdeg, 2), stateText(c)];
          tbody.insertAdjacentHTML('beforeend', '<tr><td>' + cells.join('</td><td>') + '</td></tr>');
          rows += 1;
          hint.textContent = '已记录 ' + rows + ' 组';
        });
        q('[data-lab-action="clear"]').addEventListener('click', function () {
          tbody.innerHTML = '';
          rows = 0;
          hint.textContent = '已记录 0 组';
        });

        sync();
      }
    },

    {
      id: 'T27-lab',
      topicId: 'T27',
      title: '用双缝干涉实验测量光的波长',
      type: '教材实验',
      tagline: '调节波长、双缝间距与屏距，观察干涉条纹间距的变化并反推光的波长。',
      aim: '通过双缝干涉实验观察单色光的干涉条纹，测量相邻亮纹间距 Δx，利用 Δx = Lλ/d 计算并测量光的波长；通过改变波长 λ、双缝间距 d、双缝到屏的距离 L，探究影响干涉条纹间距的因素，体会“放大微小量”的测量思想。',
      equipment: ['双缝干涉实验仪（双缝间距 d 约 0.2 mm）', '单色光源（或白炽灯加滤光片）', '遮光筒与光屏', '测量头（含目镜、分划板、手轮）', '米尺', '游标卡尺（可选，用于测 d）'],
      principle: '光具有波动性，两列频率相同、相位差恒定的单色光相遇时会发生干涉。双缝 S₁、S₂ 由同一光源照亮，可视为相干光源。从双缝到屏上某点 P 的光程差 Δr = d·sinθ ≈ d·x/L，其中 x 为 P 到中央亮纹的距离，L 为双缝到屏的距离。\n\n当 Δr = kλ（k = 0，1，2，…）时出现亮纹，当 Δr = (2k+1)λ/2 时出现暗纹。相邻两条亮纹（或暗纹）之间的距离称为条纹间距，Δx = Lλ/d。由于 d 很小（约 0.2 mm）、L 较大（约 1 m）、λ 很短（可见光约 400～700 nm），条纹间距只有几毫米，需用测量头测出多条亮纹的总间距再求平均：若 n 条亮纹间的总距离为 a，则 Δx = a/(n−1)，由 λ = dΔx/L 即可求出波长。本仿真中 λ 用 nm、d 和 Δx 用 mm、L 用 m，换算关系为 λ(nm) = 1000·d(mm)·Δx(mm)/L(m)。',
      steps: [
        '按装置图安装光源、滤光片、单缝、双缝、遮光筒和光屏，调节各元件中心大致共轴。',
        '接通电源，调节单缝与双缝相互平行，在屏上观察到清晰的单色干涉条纹（明暗相间、等间距）。',
        '用米尺测出双缝到屏的距离 L 并记录，同时记录双缝间距 d 和所用滤光片的波长 λ。',
        '转动测量头手轮，使分划板中心刻线与某条亮纹中心对齐，记下此时的位置读数 x₁。',
        '继续转动测量头，使分划板中心刻线与第 n 条亮纹中心对齐，记下读数 xₙ，则条纹间距 Δx = |xₙ − x₁|/(n−1)。',
        '换用不同波长的滤光片，或改变双缝间距 d、双缝到屏的距离 L，重复测量并记录各组数据。',
        '由 λ = dΔx/L 计算光的波长，与滤光片标称波长比较；也可作 Δx–λ、Δx–L、Δx–1/d 图像分析规律。'
      ],
      dataProcessing: '逐组记录 λ、d、L、Δx 与亮纹数。实验中先测出 n 条亮纹间的总距离 a，再求 Δx = a/(n−1)，以减小测量误差；由 λ = dΔx/L 求波长，注意单位换算：d、Δx 用 mm、L 用 m 时，λ(nm) = 1000·d(mm)·Δx(mm)/L(m)。以 λ 为横轴、Δx 为纵轴作图，图线应为过原点的直线，斜率为 L/d；以 L 为横轴、Δx 为纵轴，斜率为 λ/d；以 1/d 为横轴、Δx 为纵轴，斜率为 Lλ。比较不同色光的条纹间距：紫光波长小、条纹间距小，红光波长大、条纹间距大。',
      conclusion: '双缝干涉条纹是等间距、明暗相间的；相邻亮纹间距 Δx = Lλ/d，与光的波长 λ、双缝到屏的距离 L 成正比，与双缝间距 d 成反比。由 λ = dΔx/L 可测出光的波长，测量结果与滤光片标称波长基本一致。本仿真中 λ = 550 nm、d = 0.20 mm、L = 1.00 m 时，Δx = 2.75 mm，与理论值相符；波长越长、d 越小、L 越大，条纹间距越大。',
      errors: ['测量头读数时未使分划板中心刻线与亮纹中心严格对齐，或测多条亮纹总间距时数错间隔数，使 Δx 偏大或偏小。', '单缝与双缝不平行、双缝与光屏不平行或各元件没有共轴，使条纹倾斜、模糊甚至观察不到干涉条纹。', '双缝间距 d 或双缝到屏的距离 L 测量有误，或由 Δx 求波长时单位换算错误（nm、mm、m 混用）。'],
      notes: ['实验应使用单色光（加滤光片），否则不同波长的光条纹间距不同，会相互叠加成彩色条纹，难以测量条纹间距。', '本仿真取 λ 单位 nm、d 与 Δx 单位 mm、L 单位 m，计算时 Δx = Lλ/d 并换算为 mm（1 nm·m/mm = 10⁻⁶ m = 10⁻³ mm）。屏上观察窗口宽 30.0 mm，条纹图样的中央为亮纹；亮纹数指该窗口内亮纹的总条数。实际实验中 Δx 只有几毫米，需测多条亮纹的总间距再求平均。'],
      thinking: [
        { q: '若把绿色滤光片换成红色滤光片，干涉条纹间距如何变化？若换用间距更大的双缝呢？', a: '红光波长比绿光长，由 Δx = Lλ/d 可知条纹间距变大；换用间距 d 更大的双缝，条纹间距变小。' },
        { q: '某次实验测得 n 条亮纹间的总距离为 a，双缝间距为 d，双缝到屏的距离为 L，请写出波长表达式并说明各量单位。', a: '相邻亮纹间距 Δx = a/(n−1)，则 λ = dΔx/L = da/[(n−1)L]。若 d、a 用 m、L 用 m，则 λ 的单位为 m；若 d、Δx 用 mm、L 用 m，则 λ(nm) = 1000·d(mm)·Δx(mm)/L(m)。' }
      ],
      mount: function (root, api) {
        'use strict';
        root.innerHTML = `
          <div class="lab-sim-grid">
            <div class="lab-stage">
              <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="双缝干涉光路示意图与屏上明暗相间的干涉条纹">
                <defs>
                  <clipPath id="t27-clip"><rect x="80" y="188" width="480" height="40" rx="4"></rect></clipPath>
                </defs>
                <g data-t27-scene></g>
                <text x="80" y="179" font-size="12" font-weight="600" fill="#10344a">屏上干涉条纹（观察窗口宽 30.0 mm）</text>
                <rect x="80" y="188" width="480" height="40" rx="4" fill="#06141d"></rect>
                <g clip-path="url(#t27-clip)" data-t27-fringes></g>
                <g data-t27-measure></g>
                <text x="320" y="284" text-anchor="middle" font-size="11" fill="#5b768a">中央亮纹（x = 0 处）</text>
              </svg>
            </div>
            <div class="lab-panel">
              <div class="lab-controls">
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t27-lambda">光的波长 λ</label><span class="lab-control-value" data-t27-show="lambda">550 nm</span></div>
                  <input type="range" class="lab-slider" id="t27-lambda" data-lab-control="lambda" min="400" max="700" step="5" value="550">
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t27-d">双缝间距 d</label><span class="lab-control-value" data-t27-show="d">0.20 mm</span></div>
                  <input type="range" class="lab-slider" id="t27-d" data-lab-control="d" min="0.10" max="0.50" step="0.02" value="0.20">
                </div>
                <div class="lab-control">
                  <div class="lab-control-head"><label for="t27-L">双缝到屏的距离 L</label><span class="lab-control-value" data-t27-show="L">1.00 m</span></div>
                  <input type="range" class="lab-slider" id="t27-L" data-lab-control="L" min="0.5" max="2.0" step="0.05" value="1.00">
                </div>
              </div>
              <div class="lab-readouts">
                <div class="lab-readout"><small>条纹间距 Δx = Lλ/d</small><b data-lab-output="dx">2.750</b><span>mm</span></div>
                <div class="lab-readout"><small>窗口内亮纹数（30.0 mm）</small><b data-lab-output="count">11</b><span>条</span></div>
                <div class="lab-readout"><small>反推波长 λ = dΔx/L</small><b data-lab-output="lambdaBack">550.00</b><span>nm</span></div>
              </div>
            </div>
          </div>
          <div class="lab-note">公式：相邻亮纹间距 Δx = Lλ/d，其中 λ 用 nm、d 用 mm、L 用 m，结果 Δx 以 mm 显示（换算：Δx(mm) = L(m)·λ(nm)/d(mm) × 10⁻³）。屏上观察窗口宽 30.0 mm，中央为亮纹，亮纹数为该窗口内亮纹的总条数；反推波长 λ = dΔx/L × 1000 nm 用于校验单位换算。改变 λ、d、L 观察条纹间距与条纹疏密的变化，再用“记录当前数据”保存多组数据、作 Δx–λ 等图像分析。</div>
          <div class="lab-record-bar">
            <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
            <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
            <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>
          </div>
          <div class="lab-table-wrap">
            <table class="lab-data-table">
              <thead><tr><th>λ/nm</th><th>d/mm</th><th>L/m</th><th>Δx/mm</th><th>亮纹数/条</th><th>反推波长/nm</th></tr></thead>
              <tbody data-lab-records></tbody>
            </table>
          </div>
        `;

        var q = function (sel) { return root.querySelector(sel); };
        var qa = function (sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
        var ctrl = {};
        qa('[data-lab-control]').forEach(function (el) { ctrl[el.getAttribute('data-lab-control')] = el; });
        var show = {};
        qa('[data-t27-show]').forEach(function (el) { show[el.getAttribute('data-t27-show')] = el; });
        var out = {};
        qa('[data-lab-output]').forEach(function (el) { out[el.getAttribute('data-lab-output')] = el; });
        var tbody = q('[data-lab-records]');
        var hint = q('[data-lab-record-hint]');
        var rows = 0;
        var cLam = ctrl.lambda, cD = ctrl.d, cL = ctrl.L;
        var cur = { lam: 550, d: 0.2, L: 1, dxMm: 2.75, count: 11, lambdaBack: 550 };

        // 将明视觉颜色调暗，作为浅色背景上的光线颜色，保证光路清晰可辨
        function inkColor(nm) {
          var v = waveColor(nm).match(/\d+/g).map(Number);
          return 'rgb(' + Math.round(v[0] * 0.55) + ',' + Math.round(v[1] * 0.55) + ',' + Math.round(v[2] * 0.55) + ')';
        }

        function calc() {
          var lam = parseFloat(cLam.value), d = parseFloat(cD.value), L = parseFloat(cL.value);
          if (!isFinite(lam) || lam <= 0) lam = 550;
          if (!isFinite(d) || d <= 0) d = 0.2;
          if (!isFinite(L) || L <= 0) L = 1;
          var dxMm = L * lam / d * 1e-3;
          var half = Math.floor(15.0 / dxMm + 1e-9);
          var count = 2 * half + 1;
          var lambdaBack = d * dxMm * 1000 / L;
          return { lam: lam, d: d, L: L, dxMm: dxMm, count: count, lambdaBack: lambdaBack };
        }

        function buildScene(c) {
          var col = waveColor(c.lam);
          var ink = inkColor(c.lam);
          var s = '';
          s += '<rect x="0" y="0" width="640" height="300" fill="#f4fbff"></rect>';
          // 波长色标
          s += '<circle cx="20" cy="18" r="5" fill="' + col + '" stroke="#10344a" stroke-width="0.8"></circle>';
          s += '<text x="30" y="22" font-size="12" font-weight="600" fill="#10344a">λ = ' + api.fmt(c.lam, 0) + ' nm</text>';
          // 双缝到屏的距离 L
          s += '<line x1="178" y1="34" x2="578" y2="34" stroke="#5b768a" stroke-width="1.2"></line>';
          s += '<line x1="178" y1="28" x2="178" y2="40" stroke="#5b768a" stroke-width="1.2"></line>';
          s += '<line x1="578" y1="28" x2="578" y2="40" stroke="#5b768a" stroke-width="1.2"></line>';
          s += '<text x="378" y="25" text-anchor="middle" font-size="11.5" fill="#10344a">L = ' + api.fmt(c.L, 2) + ' m</text>';
          // 光源与光束
          s += '<rect x="24" y="68" width="40" height="30" rx="6" fill="#0e5a86"></rect>';
          s += '<text x="44" y="87" text-anchor="middle" font-size="11.5" font-weight="600" fill="#ffffff">光源</text>';
          s += '<line x1="64" y1="83" x2="170" y2="83" stroke="' + ink + '" stroke-width="6" stroke-opacity="0.35" stroke-linecap="round"></line>';
          // 双缝屏（缝隙位于 y = 76～80 与 86～90，对应 S₁、S₂）
          s += '<rect x="170" y="46" width="8" height="30" fill="#10344a"></rect>';
          s += '<rect x="170" y="80" width="8" height="6" fill="#10344a"></rect>';
          s += '<rect x="170" y="90" width="8" height="30" fill="#10344a"></rect>';
          s += '<text x="164" y="72" text-anchor="end" font-size="10.5" font-weight="600" fill="#10344a">S₁</text>';
          s += '<text x="164" y="102" text-anchor="end" font-size="10.5" font-weight="600" fill="#10344a">S₂</text>';
          s += '<line x1="166" y1="74" x2="172" y2="77" stroke="#5b768a" stroke-width="1"></line>';
          s += '<line x1="166" y1="99" x2="172" y2="89" stroke="#5b768a" stroke-width="1"></line>';
          s += '<text x="174" y="140" text-anchor="middle" font-size="11.5" fill="#10344a">双缝间距 d = ' + api.fmt(c.d, 2) + ' mm</text>';
          // 中心轴线与屏
          s += '<line x1="178" y1="83" x2="578" y2="83" stroke="#8fb2c8" stroke-width="1.1" stroke-dasharray="6 5"></line>';
          s += '<rect x="576" y="44" width="8" height="90" rx="2" fill="#10344a"></rect>';
          s += '<text x="594" y="54" font-size="11.5" font-weight="600" fill="#10344a">屏</text>';
          // 两束相干光在屏上 P 点相遇（P 点离中央的距离随 Δx 增大而增大）
          var py = 83 + Math.max(8, Math.min(32, 5 * c.dxMm));
          s += '<line x1="174" y1="78" x2="578" y2="' + r2(py) + '" stroke="' + ink + '" stroke-width="1.8" stroke-opacity="0.9" stroke-linecap="round"></line>';
          s += '<line x1="174" y1="88" x2="578" y2="' + r2(py) + '" stroke="' + ink + '" stroke-width="1.8" stroke-opacity="0.9" stroke-linecap="round"></line>';
          s += '<circle cx="578" cy="' + r2(py) + '" r="3.6" fill="#c5443d"></circle>';
          s += '<text x="594" y="' + r2(py + 4) + '" font-size="11.5" font-weight="700" fill="#c5443d">P</text>';
          // 干涉条件说明
          s += '<text x="320" y="160" text-anchor="middle" font-size="11" fill="#5b768a">光程差 Δr = d·sinθ ≈ d·x/L；Δr = kλ（k = 0，1，2，…）时出现亮纹</text>';
          q('[data-t27-scene]').innerHTML = s;
        }

        function buildFringes(c) {
          var col = waveColor(c.lam);
          var f = '';
          for (var i = 0; i < 360; i++) {
            var xmm = ((i + 0.5) / 360) * 30 - 15;
            var cs = Math.cos(Math.PI * xmm / c.dxMm);
            var I = cs * cs;
            f += '<rect x="' + r2(80 + i * (480 / 360)) + '" y="189" width="1.4" height="38" fill="' + col + '" fill-opacity="' + r2(0.03 + 0.97 * I) + '"></rect>';
          }
          q('[data-t27-fringes]').innerHTML = f;
        }

        function buildMeasure(c) {
          var dxPx = 16 * c.dxMm;
          var x0 = 320, x1 = 320 + dxPx;
          var m = '';
          m += '<line x1="' + x0 + '" y1="230" x2="' + x0 + '" y2="250" stroke="#0e5a86" stroke-width="1.4"></line>';
          m += '<line x1="' + r2(x1) + '" y1="230" x2="' + r2(x1) + '" y2="250" stroke="#0e5a86" stroke-width="1.4"></line>';
          m += '<line x1="' + x0 + '" y1="250" x2="' + r2(x1) + '" y2="250" stroke="#0e5a86" stroke-width="1.4"></line>';
          m += '<text x="' + r2((x0 + x1) / 2) + '" y="267" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e5a86">Δx = ' + api.fmt(c.dxMm, 3) + ' mm</text>';
          q('[data-t27-measure]').innerHTML = m;
        }

        function sync() {
          cur = calc();
          show.lambda.textContent = api.fmt(cur.lam, 0) + ' nm';
          show.d.textContent = api.fmt(cur.d, 2) + ' mm';
          show.L.textContent = api.fmt(cur.L, 2) + ' m';
          out.dx.textContent = api.fmt(cur.dxMm, 3);
          out.count.textContent = String(cur.count);
          out.lambdaBack.textContent = api.fmt(cur.lambdaBack, 2);
          buildScene(cur);
          buildFringes(cur);
          buildMeasure(cur);
        }

        qa('input[type="range"]').forEach(function (el) { el.addEventListener('input', sync); });
        q('[data-lab-action="record"]').addEventListener('click', function () {
          var c = calc();
          var cells = [api.fmt(c.lam, 0), api.fmt(c.d, 2), api.fmt(c.L, 2), api.fmt(c.dxMm, 3), String(c.count), api.fmt(c.lambdaBack, 2)];
          tbody.insertAdjacentHTML('beforeend', '<tr><td>' + cells.join('</td><td>') + '</td></tr>');
          rows += 1;
          hint.textContent = '已记录 ' + rows + ' 组';
        });
        q('[data-lab-action="clear"]').addEventListener('click', function () {
          tbody.innerHTML = '';
          rows = 0;
          hint.textContent = '已记录 0 组';
        });

        sync();
      }
    }
  );
})();

/* 格物 · 高中物理 M6 热学与近代（T28–T30）专属实验作者源
 * 仅定义 window.GEWU_LABS_SOURCE 数据；交互实验台由 mount(root, api) 挂载。
 * 约定：所有查询从 root 开始，动画只用 api.raf，不访问全局 document。
 */
(function () {
  'use strict';

  // 在两个 #rrggbb 颜色之间线性插值，返回 rgb(...) 字符串（用于气体温度/吸热着色）。
  function mixHex(c1, c2, t) {
    var k = Math.max(0, Math.min(1, t));
    function ch(hex, start) { return parseInt(hex.slice(start, start + 2), 16); }
    var r = Math.round(ch(c1, 1) + (ch(c2, 1) - ch(c1, 1)) * k);
    var g = Math.round(ch(c1, 3) + (ch(c2, 3) - ch(c1, 3)) * k);
    var b = Math.round(ch(c1, 5) + (ch(c2, 5) - ch(c1, 5)) * k);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T28-lab',
    topicId: 'T28',
    title: '探究气体等温变化的规律',
    type: '教材实验',
    tagline: '用注射器封闭定量气体，改变体积并读取压强，探究温度不变时 p 与 V 的关系并验证玻意耳定律。',
    aim: '保持封闭气体的质量和温度不变，改变气体体积并测量对应压强，计算 pV 乘积并作出 p–V 图像，探究一定质量理想气体在等温变化中压强与体积的关系，验证玻意耳定律。',
    equipment: [
      '带刻度的注射器（10–50 mL）',
      '压强传感器及数据采集器',
      '计算机（数据采集与作图软件）',
      '温度计、橡胶塞与连接软管',
      '恒温水浴（或温度稳定的实验环境）'
    ],
    principle: '一定质量的某种气体，在温度保持不变时，压强 p 与体积 V 成反比，即 pV = C（常量），这就是玻意耳定律。本实验用注射器封闭一段空气，把它近似视为理想气体，取物质的量 n ≈ 1.0×10⁻³ mol、摩尔气体常量 R = 8.31 J/(mol·K)。由理想气体状态方程 pV = nRT 可知，温度 T 不变时 nRT 为定值，因此 p 与 V 成反比，pV 乘积保持不变。\n\n实验中缓慢推拉活塞改变气体体积，用压强传感器测出对应压强，待温度稳定后读数。每改变一次体积就记录一组（V，p）数据并计算 pV，在 p–V 坐标系中描点，图线应为双曲线的一支；若作 p–1/V 图像，图线应为过原点的倾斜直线，其斜率等于 nRT。\n\n本实验采用控制变量法：必须保持气体质量和温度 T 不变，只改变体积 V。推拉活塞要缓慢，避免气体因做功或摩擦而明显改变温度；连接处要密封，防止漏气。计算 pV 时还要注意单位换算：1 mL = 1×10⁻⁶ m³，1 kPa = 1×10³ Pa。',
    steps: [
      '按图连接装置：把注射器与压强传感器、数据采集器连接好，检查活塞和接口的气密性，确认不漏气。',
      '保持环境温度稳定，用温度计测得室温或恒温水浴温度，作为封闭气体的温度 T，并在实验中保持不变。',
      '将活塞置于某一刻度，待压强传感器读数稳定后，记录此时气体的体积 V（mL）和压强 p（kPa）。',
      '缓慢推拉活塞，使气体体积依次取多个不同数值；每次等待压强和温度稳定后再读数，记录多组（V，p）数据。',
      '根据表中数据计算各组 pV 乘积，注意把 V 由 mL 换算为 m³、p 由 kPa 换算为 Pa，再比较 pV 是否近似相等。',
      '以 V 为横轴、p 为纵轴描点并连线，观察图线是否为双曲线；也可改作 p–1/V 图像，求出直线斜率并与 nRT 比较。'
    ],
    dataProcessing: '表中记录体积 V（mL）、温度 T（K）、压强 p（kPa），并计算 pV 乘积（J）和 pV/T（×10⁻³ J·K⁻¹）。计算 pV 时先统一单位：1 mL = 1×10⁻⁶ m³，1 kPa = 1×10³ Pa，则 pV 的单位为焦耳（J）；也可用 p(kPa)×V(mL)×10⁻³ J/(kPa·mL) 直接得到焦耳。在坐标纸上以 V 为横轴、p 为纵轴描点并用平滑曲线拟合，图线应接近双曲线；若改作 p–1/V 图像，应得到过原点的直线，其斜率 k = nRT，本仿真中 n = 1.0×10⁻³ mol、R = 8.31 J/(mol·K)，例如 T = 300 K 时 k = 2.49 J。实验误差允许范围内各组的 pV 近似为常量，pV/T 近似等于 nR ≈ 8.31×10⁻³ J·K⁻¹，从而验证玻意耳定律。',
    conclusion: '在气体质量和温度保持不变的条件下，气体的压强与体积成反比，即 p₁V₁ = p₂V₂ = …，pV 乘积为常量；p–V 图线是双曲线的一支，p–1/V 图线是过原点的直线，验证了玻意耳定律。若温度改变，则 pV = nRT 随温度升高而增大，所以“pV 为常量”必须以等温为前提。',
    errors: [
      '装置漏气：活塞、橡胶塞或连接软管密封不严，会使封闭气体的质量改变，导致 pV 乘积明显偏离常量。',
      '未满足等温条件：推拉活塞过快、摩擦生热或用手握住注射器筒壁，会使气体温度升高，pV 随 T 增大而增大。',
      '单位换算或读数误差：体积未由 mL 换算为 m³、压强未由 kPa 换算为 Pa，或视线未与刻度相平，都会使 pV 计算结果出现偏差。',
      '连接软管中的气体体积未计入：软管和传感器接口中的气体也随压强变化，使测得的 V 与实际气体体积存在系统偏差。'
    ],
    notes: [
      '推拉活塞要缓慢，读数前应等待压强和温度稳定；实验时不要用手直接握住注射器盛气的部分，以免传热使气体温度改变。',
      '计算 pV 时必须统一单位：1 mL = 1×10⁻⁶ m³、1 kPa = 1×10³ Pa、1 kPa·mL = 1×10⁻³ J。',
      '本仿真把气体视为理想气体，取 n = 1.0×10⁻³ mol、R = 8.31 J/(mol·K)，按 p = nRT/V 计算理论值；结果用于理解规律，不等同于真实实验的测量数据。'
    ],
    thinking: [
      {
        q: '实验中若保持体积不变而升高气体温度，pV 乘积会怎样变化？“pV 为常量”为什么必须强调等温？',
        a: '由 pV = nRT 可知，V 不变、T 升高时 p 增大，pV 随 T 增大而增大，不再为常量。因此 pV 为常量只在气体质量和温度都不变的等温过程中成立。'
      },
      {
        q: '若作 p–1/V 图像时图线明显不过原点，可能的原因有哪些？',
        a: '常见原因有：连接软管和传感器接口中的气体体积（死体积）未计入、装置漏气使气体质量改变、推拉活塞过快导致温度变化，或体积与压强的单位换算有误。'
      },
      {
        q: '在 p–V 图像中，等温线是一条双曲线。温度更高的等温线与原等温线相比，位置有什么变化？',
        a: '由 p = nRT/V 可知，体积相同时温度越高压强越大，所以温度更高的等温线位于原等温线的上方（外侧），且离坐标原点更远；pV = nRT 的值也随温度升高而增大。'
      }
    ],
    mount: function (root, api) {
      'use strict';
      var N_MOL = 1.0e-3;
      var R_GAS = 8.31;

      root.innerHTML = `
        <div class="lab-sim-grid">
          <div class="lab-stage">
            <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="注射器与 p–V 等温线图：改变气体体积和温度，观察活塞位置、等温线与读数变化">
              <g data-lab-scene></g>
            </svg>
          </div>
          <div class="lab-panel">
            <div class="lab-controls">
              <div class="lab-control">
                <div class="lab-control-head"><label for="t28-v">气体体积 V</label><span class="lab-control-value" data-lab-value="v">20.0 mL</span></div>
                <input type="range" class="lab-slider" id="t28-v" data-lab-control="v" min="10" max="50" step="0.5" value="20">
              </div>
              <div class="lab-control">
                <div class="lab-control-head"><label for="t28-t">气体温度 T</label><span class="lab-control-value" data-lab-value="t">300 K</span></div>
                <input type="range" class="lab-slider" id="t28-t" data-lab-control="t" min="280" max="340" step="1" value="300">
              </div>
            </div>
            <div class="lab-readouts">
              <div class="lab-readout"><small>压强 p</small><b data-lab-output="p">—</b><span>kPa</span></div>
              <div class="lab-readout"><small>pV 乘积</small><b data-lab-output="pv">—</b><span>J</span></div>
              <div class="lab-readout"><small>pV/T（常量检验）</small><b data-lab-output="pvt">—</b><span>×10⁻³ J·K⁻¹</span></div>
            </div>
            <p class="lab-note" data-lab-hint></p>
          </div>
        </div>
        <div class="lab-record-bar">
          <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
          <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
          <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>
        </div>
        <div class="lab-table-wrap">
          <table class="lab-data-table">
            <thead><tr><th>序号</th><th>V / mL</th><th>T / K</th><th>p / kPa</th><th>pV / J</th><th>pV/T / (×10⁻³ J·K⁻¹)</th></tr></thead>
            <tbody data-lab-records></tbody>
          </table>
        </div>`;

      var ctrlV = root.querySelector('[data-lab-control="v"]');
      var ctrlT = root.querySelector('[data-lab-control="t"]');
      var valV = root.querySelector('[data-lab-value="v"]');
      var valT = root.querySelector('[data-lab-value="t"]');
      var outP = root.querySelector('[data-lab-output="p"]');
      var outPv = root.querySelector('[data-lab-output="pv"]');
      var outPvt = root.querySelector('[data-lab-output="pvt"]');
      var sceneEl = root.querySelector('[data-lab-scene]');
      var noteEl = root.querySelector('[data-lab-hint]');
      var tbody = root.querySelector('[data-lab-records]');
      var recordHint = root.querySelector('[data-lab-record-hint]');
      var recordBtn = root.querySelector('[data-lab-action="record"]');
      var clearBtn = root.querySelector('[data-lab-action="clear"]');
      var records = [];

      function compute() {
        var v = api.clamp(Number(ctrlV.value), 10, 50);      // mL
        var t = api.clamp(Number(ctrlT.value), 280, 340);    // K
        var pv = N_MOL * R_GAS * t;                          // J，等于 nRT
        var p = pv / (v * 1.0e-6) / 1000;                    // kPa：Pa ÷ 1000
        return { v: v, t: t, p: p, pv: pv, pvt: pv * 1000 / t };
      }

      function sceneSvg(st) {
        var v = st.v, temp = st.t, p = st.p;
        var warm = (temp - 280) / 60;
        var gasFill = mixHex('#bfe3f7', '#ffd0a0', warm);
        var warmCol = mixHex('#9fcfe9', '#ef9a4d', warm);
        var pistonX = 58 + v * 3.6;
        var gasW = pistonX - 58;
        var tempW = Math.max(5, 166 * warm);

        var gx0 = 354, gx1 = 620, gyTop = 56, gyBot = 252;
        function xOf(vv) { return gx0 + vv / 55 * (gx1 - gx0); }
        function yOf(pp) { return gyBot - pp / 300 * (gyBot - gyTop); }

        var s = '';
        /* 左：注射器示意 */
        s += `<text x="22" y="24" font-size="13.5" font-weight="700" fill="#0e5a86">注射器与封闭气体</text>`;
        s += `<text x="22" y="53" font-size="11.5" fill="#10344a">温度 T = <tspan font-weight="700">${temp.toFixed(0)} K</tspan></text>`;
        s += `<rect x="112" y="42" width="166" height="12" rx="6" fill="#e9f4fa" stroke="#cfe3f2" stroke-width="1"/>`;
        s += `<rect x="112" y="42" width="${tempW.toFixed(1)}" height="12" rx="6" fill="${warmCol}"/>`;
        s += `<line x1="26" y1="114" x2="40" y2="114" stroke="#7c9cb0" stroke-width="2.5" stroke-linecap="round"/>`;
        s += `<rect x="40" y="101" width="16" height="26" rx="3" fill="#dcebf6" stroke="#0e5a86" stroke-width="2"/>`;
        s += `<rect x="54" y="82" width="208" height="64" rx="9" fill="#f9fdff" stroke="#0e5a86" stroke-width="2.5"/>`;
        s += `<rect x="58" y="87" width="${gasW.toFixed(1)}" height="54" rx="5" fill="${gasFill}" opacity="0.92"/>`;
        [10, 20, 30, 40, 50].forEach(function (tv) {
          var tx = 58 + tv * 3.6;
          s += `<line x1="${tx.toFixed(1)}" y1="146" x2="${tx.toFixed(1)}" y2="151" stroke="#5b7c90" stroke-width="1.2"/>`;
          s += `<text x="${tx.toFixed(1)}" y="164" text-anchor="middle" font-size="9.5" fill="#5b7c90">${tv}</text>`;
        });
        s += `<text x="266" y="164" font-size="9.5" fill="#5b7c90">mL</text>`;
        s += `<rect x="${pistonX.toFixed(1)}" y="85" width="9" height="58" rx="2" fill="#0e5a86"/>`;
        s += `<rect x="${(pistonX + 9).toFixed(1)}" y="110" width="38" height="8" rx="3" fill="#8aa9bb"/>`;
        s += `<rect x="${(pistonX + 45).toFixed(1)}" y="94" width="8" height="40" rx="4" fill="#1f8bc4"/>`;
        s += `<text x="154" y="190" text-anchor="middle" font-size="13" font-weight="700" fill="#0e5a86">V = ${v.toFixed(1)} mL</text>`;
        s += `<text x="154" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="#1f8bc4">p = ${p.toFixed(2)} kPa</text>`;
        s += `<text x="154" y="234" text-anchor="middle" font-size="12.5" font-weight="700" fill="#168f7a">pV = ${st.pv.toFixed(2)} J</text>`;
        s += `<text x="154" y="256" text-anchor="middle" font-size="10" fill="#5b7c90">保持 T 不变，改变 V，比较 pV</text>`;
        s += `<text x="154" y="276" text-anchor="middle" font-size="9.8" fill="#5b7c90">n ≈ 1.0×10⁻³ mol，R = 8.31 J/(mol·K)</text>`;

        /* 右：p–V 图像 */
        s += `<text x="${gx0}" y="22" font-size="13.5" font-weight="700" fill="#0e5a86">p–V 图像（等温线）</text>`;
        s += `<text x="${gx0}" y="42" font-size="10.2" fill="#0e5a86">V = ${v.toFixed(1)} mL，p = ${p.toFixed(2)} kPa，pV = ${st.pv.toFixed(2)} J</text>`;
        s += `<text x="${gx1}" y="42" text-anchor="end" font-size="10.2" fill="#5b7c90">p / kPa</text>`;
        [0, 50, 100, 150, 200, 250, 300].forEach(function (pv) {
          var yy = yOf(pv);
          if (pv > 0) s += `<line x1="${gx0}" y1="${yy.toFixed(1)}" x2="${gx1}" y2="${yy.toFixed(1)}" stroke="#d7e8f3" stroke-width="1"/>`;
          s += `<text x="${gx0 - 7}" y="${(yy + 3.5).toFixed(1)}" text-anchor="end" font-size="9.8" fill="#5b7c90">${pv}</text>`;
        });
        [10, 20, 30, 40, 50].forEach(function (tv) {
          var xx = xOf(tv);
          s += `<line x1="${xx.toFixed(1)}" y1="${gyTop}" x2="${xx.toFixed(1)}" y2="${gyBot}" stroke="#d7e8f3" stroke-width="1"/>`;
          s += `<line x1="${xx.toFixed(1)}" y1="${gyBot}" x2="${xx.toFixed(1)}" y2="${gyBot + 4}" stroke="#0e5a86" stroke-width="1.2"/>`;
          s += `<text x="${xx.toFixed(1)}" y="${gyBot + 15}" text-anchor="middle" font-size="9.8" fill="#5b7c90">${tv}</text>`;
        });
        s += `<line x1="${gx0}" y1="${gyTop - 4}" x2="${gx0}" y2="${gyBot}" stroke="#0e5a86" stroke-width="1.6"/>`;
        s += `<line x1="${gx0}" y1="${gyBot}" x2="${gx1 + 3}" y2="${gyBot}" stroke="#0e5a86" stroke-width="1.6"/>`;

        var pts = [];
        for (var vv = 10; vv <= 50.001; vv += 1) {
          var pp = N_MOL * R_GAS * temp / (vv * 1.0e-6) / 1000;
          pts.push(xOf(vv).toFixed(1) + ',' + yOf(pp).toFixed(1));
        }
        var curveD = 'M' + pts.join(' L ');
        var areaD = curveD + ' L' + xOf(50).toFixed(1) + ',' + gyBot + ' L' + xOf(10).toFixed(1) + ',' + gyBot + ' Z';
        s += `<path d="${areaD}" fill="#1f8bc4" opacity="0.07"/>`;
        s += `<path d="${curveD}" fill="none" stroke="#1f8bc4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;

        records.forEach(function (r) {
          s += `<circle cx="${xOf(r.v).toFixed(1)}" cy="${yOf(r.p).toFixed(1)}" r="4.3" fill="#d68a1f" stroke="#ffffff" stroke-width="1.5"/>`;
        });

        var cx = xOf(v), cy = yOf(p);
        s += `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${gyBot}" stroke="#9bc6de" stroke-width="1.1" stroke-dasharray="3 3"/>`;
        s += `<line x1="${gx0}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#9bc6de" stroke-width="1.1" stroke-dasharray="3 3"/>`;
        s += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.6" fill="#0e5a86" stroke="#ffffff" stroke-width="2"/>`;

        var pAt50 = N_MOL * R_GAS * temp / (50 * 1.0e-6) / 1000;
        s += `<text x="${(xOf(50) - 4).toFixed(1)}" y="${(yOf(pAt50) - 10).toFixed(1)}" text-anchor="end" font-size="10.2" fill="#1f8bc4" stroke="#ffffff" stroke-width="3" paint-order="stroke">T = ${temp.toFixed(0)} K 等温线</text>`;

        var curLabelX = cx > 545 ? cx - 9 : cx + 9;
        var curAnchor = cx > 545 ? 'end' : 'start';
        var curLabelY = cy < 85 ? cy + 17 : cy - 9;
        s += `<text x="${curLabelX.toFixed(1)}" y="${curLabelY.toFixed(1)}" text-anchor="${curAnchor}" font-size="10.2" font-weight="700" fill="#0e5a86" stroke="#ffffff" stroke-width="3" paint-order="stroke">当前</text>`;

        s += `<circle cx="360" cy="284.5" r="4" fill="#d68a1f" stroke="#ffffff" stroke-width="1.2"/>`;
        s += `<text x="369" y="288" font-size="10.2" fill="#5b7c90">已记录数据（橙点）</text>`;
        s += `<text x="${gx1}" y="288" text-anchor="end" font-size="10.2" fill="#5b7c90">V / mL</text>`;
        return s;
      }

      function render() {
        var st = compute();
        valV.textContent = st.v.toFixed(1) + ' mL';
        valT.textContent = st.t.toFixed(0) + ' K';
        outP.textContent = api.fmt(st.p, 2);
        outPv.textContent = api.fmt(st.pv, 2);
        outPvt.textContent = api.fmt(st.pvt, 2);
        noteEl.textContent = '取 n = 1.0×10⁻³ mol、R = 8.31 J/(mol·K)：当前 T = ' + st.t.toFixed(0) + ' K 时 nRT = ' + api.fmt(st.pv, 2) + ' J。等温时改变 V，pV 保持不变；若改变 T，pV 随 T 增大而增大。';
        sceneEl.innerHTML = sceneSvg(st);
      }

      function addRecord() {
        var st = compute();
        records.push({ v: st.v, t: st.t, p: st.p, pv: st.pv, pvt: st.pvt });
        tbody.innerHTML = records.map(function (r, i) {
          return '<tr><td>' + (i + 1) + '</td><td>' + r.v.toFixed(1) + '</td><td>' + r.t.toFixed(0) + '</td><td>' + r.p.toFixed(2) + '</td><td>' + r.pv.toFixed(2) + '</td><td>' + r.pvt.toFixed(2) + '</td></tr>';
        }).join('');
        recordHint.textContent = '已记录 ' + records.length + ' 组';
        render();
      }

      function clearRecords() {
        records.length = 0;
        tbody.innerHTML = '';
        recordHint.textContent = '已记录 0 组';
        render();
      }

      ctrlV.addEventListener('input', render);
      ctrlT.addEventListener('input', render);
      recordBtn.addEventListener('click', addRecord);
      clearBtn.addEventListener('click', clearRecords);
      render();
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T29-lab',
    topicId: 'T29',
    title: '探究气体等压膨胀中的做功与内能变化',
    type: '模型探究',
    tagline: '以 1 mol 单原子理想气体为模型，在等压膨胀中计算气体对外做的功 W、内能增量 ΔU 与吸收的热量 Q，验证 Q = ΔU + W。',
    aim: '以 1 mol 单原子理想气体为模型，探究气体在等压膨胀过程中压强、体积变化与做功、内能变化、吸热之间的关系，理解 W = pΔV、ΔU = 1.5pΔV 与 Q = ΔU + W = 2.5pΔV 的物理意义，体会热力学第一定律在等压过程中的应用。',
    equipment: [
      '带活塞的气缸（可密封、可缓慢加热）',
      '压强传感器或压力表（监测缸内压强）',
      '温度传感器、刻度尺（测量活塞位移与体积）',
      '电加热丝、低压电源与滑动变阻器',
      '计算机（数据采集与作图软件）'
    ],
    principle: '热力学第一定律指出：外界对物体做的功与物体吸收的热量之和等于物体内能的增量。本模型采用符号约定：气体对外做功 W > 0，气体吸热 Q > 0，则气体对外做功与吸热满足 Q = ΔU + W。对 1 mol 单原子理想气体，内能只与温度有关，U = (3/2)RT，因此温度升高 ΔT 时内能增量 ΔU = (3/2)RΔT = 1.5 nRΔT。\n\n在等压膨胀过程中，气体压强 p 保持不变，体积由 V₁ 增大到 V₂，体积增量 ΔV = V₂ − V₁ > 0。气体对外做的功等于 p–V 图像中过程曲线下方的面积，即 W = pΔV。由理想气体状态方程 pV = nRT 可得 pΔV = nRΔT，所以 ΔU = 1.5 nRΔT = 1.5 pΔV。\n\n把两式代入热力学第一定律，得到等压膨胀中气体吸收的热量 Q = ΔU + W = 1.5 pΔV + pΔV = 2.5 pΔV。本仿真取 n = 1 mol，p 的单位为 atm、ΔV 的单位为 L，换算关系为 1 atm·L = 101.325 J，因此计算 W、ΔU、Q 时都要先乘以 101.325 换算成焦耳。例如 p = 2.0 atm、ΔV = 2.0 L 时，pΔV = 4.0 atm·L ≈ 405.30 J，于是 W ≈ 405.30 J、ΔU ≈ 607.95 J、Q ≈ 1013.25 J。\n\n可以看到，等压膨胀中气体吸收的热量一部分（约 40%）用于对外做功，另一部分（约 60%）用于增加内能；由于 p 恒定，体积增大必然伴随温度升高，内能增大，所以气体必须吸收热量。整个模型忽略了气体分子间相互作用和气缸漏热等实际因素。',
    steps: [
      '按图组装装置：在带活塞的气缸中封闭 1 mol 单原子理想气体模型，连接压强传感器、温度传感器与数据采集器。',
      '调节配重或加热功率，使缸内气体保持某一恒定压强 p（如 2.0 atm），验证等压过程中压强读数基本不变。',
      '缓慢加热气体，记录初态体积 V₁；待活塞稳定移动一段距离后，记录末态体积 V₂，算出体积增量 ΔV = V₂ − V₁。',
      '由 W = pΔV 计算气体对外做的功，注意把 p（atm）与 ΔV（L）的乘积乘以 101.325 换算为焦耳。',
      '由 ΔU = 1.5 pΔV 计算内能增量，再由 Q = ΔU + W = 2.5 pΔV 计算气体吸收的热量，并比较 Q 与 ΔU + W 是否相等。',
      '改变 p 或 ΔV 重复实验，记录多组数据，作 W、ΔU、Q 随 pΔV 变化的图像，检验 Q = ΔU + W 是否始终成立。'
    ],
    dataProcessing: '记录 p（atm）、ΔV（L），计算 pΔV（atm·L）并乘以换算系数 101.325 得到以焦耳为单位的 W = pΔV、ΔU = 1.5pΔV、Q = 2.5pΔV。例如 p = 2.0 atm、ΔV = 2.0 L 时，pΔV = 4.0 atm·L，W = 405.30 J，ΔU = 607.95 J，Q = 1013.25 J，可见 Q = ΔU + W 成立，且 Q : ΔU : W = 2.5 : 1.5 : 1。以 pΔV 为横轴、能量为纵轴描点，Q、ΔU、W 的图线都是过原点的直线，斜率分别为 2.5、1.5、1（换算成焦耳后斜率为 101.325×2.5、101.325×1.5、101.325）；改变 p 或 ΔV 只改变 pΔV 的数值，不改变三条图线的斜率，说明等压膨胀中 W、ΔU、Q 都正比于 pΔV，且 Q = ΔU + W 恒成立。',
    conclusion: '1 mol 单原子理想气体等压膨胀时，气体对外做功 W = pΔV，内能增量 ΔU = 1.5pΔV，吸收热量 Q = ΔU + W = 2.5pΔV（均以 J 为单位，pΔV 需由 atm·L 乘以 101.325 换算）。吸收的热量中约 40% 用于对外做功、约 60% 用于增加内能；Q = ΔU + W 验证了热力学第一定律，且 W、ΔU、Q 都与 pΔV 成正比。',
    errors: [
      '单位换算错误：把 p（atm）与 ΔV（L）的乘积直接当作焦耳，忘记乘以 101.325 J/(atm·L)。',
      '符号约定混淆：把“气体对外做功”记为负值或把“吸热”记为负值，导致 Q = ΔU + W 中的正负号写错。',
      '过程并非严格等压：加热过快、活塞与缸壁摩擦或配重不当，使压强在膨胀过程中发生明显变化，W = pΔV 不再适用。',
      '把单原子气体错当成双原子气体：误用 ΔU = 2.5pΔV，导致内能增量和吸热量计算错误。'
    ],
    notes: [
      '本模型只适用于 1 mol 单原子理想气体，且过程为等压膨胀（p 不变、ΔV > 0）；若为等压压缩，则 ΔV < 0，W、ΔU、Q 均为负，表示外界对气体做功、气体内能减少、气体放热。',
      '符号约定：气体对外做功 W > 0，气体吸热 Q > 0；计算前先把 pΔV 由 atm·L 换算成焦耳：1 atm·L = 101.325 J。',
      '等压过程中 pΔV = nRΔT，所以 ΔU = 1.5pΔV、Q = 2.5pΔV 都正比于 pΔV；单原子理想气体的定压热容与定容热容之比为 5∶3，吸热中做功占 2/5、内能增加占 3/5。'
    ],
    thinking: [
      {
        q: '等压膨胀中气体吸收的热量 Q 与对外做的功 W 哪个更大？多出的部分去了哪里？',
        a: 'Q 更大：Q = 2.5pΔV，W = pΔV，Q = 2.4W。多出的 1.5pΔV 用于增加气体的内能，使温度升高，所以等压膨胀时内能增量 ΔU = 1.5pΔV > W。'
      },
      {
        q: '若保持 ΔV 不变而把压强 p 增大到原来的 2 倍，W、ΔU、Q 各如何变化？',
        a: '由 W = pΔV、ΔU = 1.5pΔV、Q = 2.5pΔV 可知，三者都与 p 成正比，因此都变为原来的 2 倍，且 Q = ΔU + W 仍然成立，做功与内能增加的比例仍为 2∶3。'
      },
      {
        q: '为什么等压膨胀过程中气体内能一定增加？如果改用双原子理想气体，Q 的表达式会怎样？',
        a: '等压膨胀时体积增大，由 pV = nRT 且 p 不变可知温度升高，而理想气体内能只由温度决定，所以内能一定增加。若为双原子理想气体，U = (5/2)RT，ΔU = 2.5pΔV，则 Q = ΔU + W = 3.5pΔV，吸收的热量中做功占 2/7、内能增加占 5/7。'
      }
    ],
    mount: function (root, api) {
      'use strict';
      var ATM_L_TO_J = 101.325;

      root.innerHTML = `
        <div class="lab-sim-grid">
          <div class="lab-stage">
            <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="等压膨胀模型：压力表、气缸活塞、加热火焰及 W、ΔU、Q 能量条形图，随压强和体积增量实时变化">
              <defs>
                <linearGradient id="t29-gas" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stop-color="#ffe2bd"/>
                  <stop offset="1" stop-color="#f6a45c"/>
                </linearGradient>
              </defs>
              <g data-lab-scene></g>
            </svg>
          </div>
          <div class="lab-panel">
            <div class="lab-controls">
              <div class="lab-control">
                <div class="lab-control-head"><label for="t29-p">气体压强 p（等压）</label><span class="lab-control-value" data-lab-value="p">2.00 atm</span></div>
                <input type="range" class="lab-slider" id="t29-p" data-lab-control="p" min="1.0" max="3.0" step="0.1" value="2.0">
              </div>
              <div class="lab-control">
                <div class="lab-control-head"><label for="t29-dv">体积增量 ΔV</label><span class="lab-control-value" data-lab-value="dv">2.0 L</span></div>
                <input type="range" class="lab-slider" id="t29-dv" data-lab-control="dv" min="0.5" max="5.0" step="0.1" value="2.0">
              </div>
            </div>
            <div class="lab-readouts">
              <div class="lab-readout"><small>对外做功 W</small><b data-lab-output="w">—</b><span>J</span></div>
              <div class="lab-readout"><small>内能增量 ΔU</small><b data-lab-output="du">—</b><span>J</span></div>
              <div class="lab-readout"><small>吸收热量 Q</small><b data-lab-output="q">—</b><span>J</span></div>
            </div>
            <p class="lab-note" data-lab-hint></p>
          </div>
        </div>
        <div class="lab-record-bar">
          <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
          <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
          <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>
        </div>
        <div class="lab-table-wrap">
          <table class="lab-data-table">
            <thead><tr><th>序号</th><th>p / atm</th><th>ΔV / L</th><th>W / J</th><th>ΔU / J</th><th>Q / J</th></tr></thead>
            <tbody data-lab-records></tbody>
          </table>
        </div>`;

      var ctrlP = root.querySelector('[data-lab-control="p"]');
      var ctrlDv = root.querySelector('[data-lab-control="dv"]');
      var valP = root.querySelector('[data-lab-value="p"]');
      var valDv = root.querySelector('[data-lab-value="dv"]');
      var outW = root.querySelector('[data-lab-output="w"]');
      var outDu = root.querySelector('[data-lab-output="du"]');
      var outQ = root.querySelector('[data-lab-output="q"]');
      var sceneEl = root.querySelector('[data-lab-scene]');
      var noteEl = root.querySelector('[data-lab-hint]');
      var tbody = root.querySelector('[data-lab-records]');
      var recordHint = root.querySelector('[data-lab-record-hint]');
      var recordBtn = root.querySelector('[data-lab-action="record"]');
      var clearBtn = root.querySelector('[data-lab-action="clear"]');
      var records = [];

      function compute() {
        var pAtm = api.clamp(Number(ctrlP.value), 1.0, 3.0);   // atm
        var dv = api.clamp(Number(ctrlDv.value), 0.5, 5.0);   // L
        var pdv = pAtm * dv * ATM_L_TO_J;                     // J
        return { p: pAtm, dv: dv, pdv: pdv, w: pdv, du: 1.5 * pdv, q: 2.5 * pdv };
      }

      function polar(cx, cy, r, deg) {
        var a = deg * Math.PI / 180;
        return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
      }

      function sceneSvg(st) {
        var p = st.p, dv = st.dv;
        var pistonX = 268 + (dv - 0.5) / 4.5 * 84;   // 268..352
        var x0 = 268;
        var s = '';

        s += `<text x="22" y="24" font-size="13.5" font-weight="700" fill="#0e5a86">等压膨胀模型：1 mol 单原子理想气体</text>`;
        s += `<text x="22" y="45" font-size="10.2" fill="#5b7c90">符号约定：气体对外做功 W &gt; 0，气体吸热 Q &gt; 0；1 atm·L = 101.325 J</text>`;

        /* 压力表 */
        var gcx = 86, gcy = 118, gr = 46;
        var gs = polar(gcx, gcy, gr, 135), ge = polar(gcx, gcy, gr, 405);
        s += `<path d="M${gs.x.toFixed(1)} ${gs.y.toFixed(1)} A ${gr} ${gr} 0 1 1 ${ge.x.toFixed(1)} ${ge.y.toFixed(1)}" fill="none" stroke="#0e5a86" stroke-width="2.4" stroke-linecap="round"/>`;
        for (var k = 0; k <= 12; k++) {
          var pv = k * 0.25;
          var ang = 135 + pv / 3 * 270;
          var major = (k % 4 === 0);
          var t1 = polar(gcx, gcy, gr - (major ? 0 : 0), ang);
          var t2 = polar(gcx, gcy, gr - (major ? 7 : 4), ang);
          s += `<line x1="${t1.x.toFixed(1)}" y1="${t1.y.toFixed(1)}" x2="${t2.x.toFixed(1)}" y2="${t2.y.toFixed(1)}" stroke="${major ? '#0e5a86' : '#7c9cb0'}" stroke-width="${major ? 2 : 1.1}"/>`;
        }
        [0, 1, 2, 3].forEach(function (lab) {
          var lp = polar(gcx, gcy, gr + 12, 135 + lab / 3 * 270);
          s += `<text x="${lp.x.toFixed(1)}" y="${(lp.y + 3.5).toFixed(1)}" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e5a86">${lab}</text>`;
        });
        var nAng = 135 + p / 3 * 270;
        var np = polar(gcx, gcy, gr - 11, nAng);
        s += `<line x1="${gcx}" y1="${gcy}" x2="${np.x.toFixed(1)}" y2="${np.y.toFixed(1)}" stroke="#c5443d" stroke-width="2.8" stroke-linecap="round"/>`;
        s += `<circle cx="${gcx}" cy="${gcy}" r="5" fill="#0e5a86"/><circle cx="${gcx}" cy="${gcy}" r="2" fill="#ffffff"/>`;
        s += `<text x="${gcx}" y="190" text-anchor="middle" font-size="13" font-weight="700" fill="#0e5a86">p = ${p.toFixed(2)} atm</text>`;
        s += `<text x="${gcx}" y="207" text-anchor="middle" font-size="10" fill="#5b7c90">压强 p（等压：保持不变）</text>`;
        s += `<text x="${gcx}" y="228" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1f8bc4">气体对外做功 W &gt; 0</text>`;
        s += `<text x="${gcx}" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d68a1f">气体吸热 Q &gt; 0</text>`;

        /* 初态位置参考线与 ΔV 标注 */
        s += `<line x1="${x0}" y1="94" x2="${x0}" y2="214" stroke="#9bc6de" stroke-width="1.2" stroke-dasharray="4 4"/>`;
        s += `<line x1="${x0}" y1="86" x2="${pistonX.toFixed(1)}" y2="86" stroke="#d68a1f" stroke-width="1.8"/>`;
        s += `<path d="M${x0} 86 l6 -3.4 v6.8 Z" fill="#d68a1f"/>`;
        s += `<path d="M${pistonX.toFixed(1)} 86 l-6 -3.4 v6.8 Z" fill="#d68a1f"/>`;
        s += `<text x="${((x0 + pistonX) / 2).toFixed(1)}" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#b9721a" stroke="#ffffff" stroke-width="3" paint-order="stroke">ΔV = ${dv.toFixed(1)} L</text>`;

        /* 气缸、气体、活塞 */
        s += `<rect x="190" y="97" width="226" height="110" rx="12" fill="#f9fdff" stroke="#0e5a86" stroke-width="2.5"/>`;
        var gasW = Math.max(6, pistonX - 195);
        s += `<rect x="195" y="102" width="${gasW.toFixed(1)}" height="100" rx="8" fill="url(#t29-gas)" opacity="${(0.45 + 0.4 * dv / 5).toFixed(2)}"/>`;
        var dots = [[0.15, 0.3], [0.38, 0.68], [0.55, 0.25], [0.72, 0.55], [0.28, 0.52], [0.62, 0.78], [0.85, 0.35]];
        dots.forEach(function (d) {
          var dx = 200 + d[0] * Math.max(10, gasW - 8);
          var dy = 110 + d[1] * 84;
          s += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="2" fill="#b96a1f" opacity="0.55"/>`;
        });
        s += `<rect x="409" y="139" width="13" height="28" rx="3" fill="#0e5a86" opacity="0.28"/>`;
        s += `<rect x="${pistonX.toFixed(1)}" y="101" width="9" height="102" rx="2.5" fill="#0e5a86"/>`;
        s += `<rect x="${(pistonX + 9).toFixed(1)}" y="148" width="${(474 - pistonX - 9).toFixed(1)}" height="10" rx="3" fill="#8aa9bb"/>`;
        s += `<rect x="474" y="136" width="9" height="34" rx="4" fill="#1f8bc4"/>`;
        s += `<text x="268" y="205" text-anchor="middle" font-size="9.5" fill="#7c5a2c">封闭气体</text>`;

        /* 加热火焰（api.raf 轻微摆动） */
        s += `<rect x="288" y="257" width="30" height="5" rx="2.5" fill="#8aa9bb"/>`;
        s += `<g data-lab-flame>`;
        s += `<path d="M303 220 C 291 234 286 243 293 252 C 299 259 310 259 315 252 C 322 243 313 231 303 220 Z" fill="#f2a23c"/>`;
        s += `<path d="M303 236 C 297 243 295 248 299 253 C 302 256 307 256 309 253 C 313 248 309 242 303 236 Z" fill="#ffdf9e"/>`;
        s += `</g>`;
        s += `<text x="303" y="280" text-anchor="middle" font-size="10" fill="#5b7c90">缓慢加热，维持 p 不变；V₂ = V₁ + ΔV</text>`;

        /* 右侧能量条形图 */
        s += `<text x="490" y="30" font-size="12.5" font-weight="700" fill="#0e5a86">能量条形图</text>`;
        s += `<text x="490" y="46" font-size="9.6" fill="#5b7c90">各量单位：J</text>`;
        var barBase = 216, barMax = 126, qMax = 2.5 * 3 * 5 * ATM_L_TO_J;
        [0, 1, 2, 3].forEach(function (i) {
          var gy = barBase - barMax * i / 3;
          s += `<line x1="488" y1="${gy.toFixed(1)}" x2="592" y2="${gy.toFixed(1)}" stroke="#e2eff8" stroke-width="1" stroke-dasharray="${i === 0 ? '0' : '3 3'}"/>`;
        });
        s += `<line x1="488" y1="${barBase}" x2="592" y2="${barBase}" stroke="#0e5a86" stroke-width="1.4"/>`;
        var bars = [
          { key: 'w', x: 492, col: '#1f8bc4', label: 'W', val: st.w },
          { key: 'du', x: 528, col: '#168f7a', label: 'ΔU', val: st.du },
          { key: 'q', x: 564, col: '#d68a1f', label: 'Q', val: st.q }
        ];
        bars.forEach(function (b) {
          var h = Math.max(1.6, b.val / qMax * barMax);
          var by = barBase - h;
          s += `<rect x="${b.x}" y="${by.toFixed(1)}" width="26" height="${h.toFixed(1)}" rx="4" fill="${b.col}"/>`;
          s += `<text x="${b.x + 13}" y="${(by - 5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="${b.col}">${Math.round(b.val)}</text>`;
          s += `<text x="${b.x + 13}" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="${b.col}">${b.label}</text>`;
        });

        s += `<rect x="486" y="241" width="142" height="51" rx="8" fill="#f4fbff" stroke="#cfe3f2" stroke-width="1.2"/>`;
        s += `<text x="557" y="257" text-anchor="middle" font-size="11" font-weight="700" fill="#0e5a86">Q = ΔU + W = 2.5pΔV</text>`;
        s += `<text x="557" y="272" text-anchor="middle" font-size="10" fill="#10344a">= 1.5pΔV + pΔV</text>`;
        s += `<text x="557" y="286" text-anchor="middle" font-size="10" fill="#10344a">= ${Math.round(st.q)} J</text>`;
        return s;
      }

      function render() {
        var st = compute();
        valP.textContent = st.p.toFixed(2) + ' atm';
        valDv.textContent = st.dv.toFixed(1) + ' L';
        outW.textContent = api.fmt(st.w, 2);
        outDu.textContent = api.fmt(st.du, 2);
        outQ.textContent = api.fmt(st.q, 2);
        noteEl.textContent = '取 1 mol 单原子理想气体：pΔV = ' + st.p.toFixed(2) + ' atm × ' + st.dv.toFixed(1) + ' L × 101.325 J/(atm·L) = ' + api.fmt(st.pdv, 2) + ' J。W = pΔV = ' + api.fmt(st.w, 2) + ' J，ΔU = 1.5pΔV = ' + api.fmt(st.du, 2) + ' J，Q = ΔU + W = 2.5pΔV = ' + api.fmt(st.q, 2) + ' J。';
        sceneEl.innerHTML = sceneSvg(st);
      }

      function addRecord() {
        var st = compute();
        records.push({ p: st.p, dv: st.dv, w: st.w, du: st.du, q: st.q });
        tbody.innerHTML = records.map(function (r, i) {
          return '<tr><td>' + (i + 1) + '</td><td>' + r.p.toFixed(2) + '</td><td>' + r.dv.toFixed(1) + '</td><td>' + r.w.toFixed(2) + '</td><td>' + r.du.toFixed(2) + '</td><td>' + r.q.toFixed(2) + '</td></tr>';
        }).join('');
        recordHint.textContent = '已记录 ' + records.length + ' 组';
        render();
      }

      function clearRecords() {
        records.length = 0;
        tbody.innerHTML = '';
        recordHint.textContent = '已记录 0 组';
        render();
      }

      ctrlP.addEventListener('input', render);
      ctrlDv.addEventListener('input', render);
      recordBtn.addEventListener('click', addRecord);
      clearBtn.addEventListener('click', clearRecords);
      render();

      if (!api.prefersReducedMotion()) {
        api.raf(function (ms) {
          var f = sceneEl.querySelector('[data-lab-flame]');
          if (f) {
            var k = 1 + 0.055 * Math.sin(ms / 135);
            f.setAttribute('transform', 'translate(303 256) scale(1 ' + k.toFixed(3) + ') translate(-303 -256)');
            f.setAttribute('opacity', (0.86 + 0.1 * Math.abs(Math.sin(ms / 180))).toFixed(3));
          }
          return true;
        });
      }
    }
  });

  (window.GEWU_LABS_SOURCE = window.GEWU_LABS_SOURCE || []).push({
    id: 'T30-lab',
    topicId: 'T30',
    title: '探究光电效应规律并测定普朗克常量',
    type: '教材实验',
    tagline: '用不同频率的单色光照射铯、锌、铜阴极，观察光电效应是否发生，测量遏止电压并作 Eₖ–ν 图像，归纳光电效应规律并测定普朗克常量。',
    aim: '通过改变入射光频率、光强和阴极材料，观察光电效应是否发生及光电流的变化，探究光电子最大初动能与入射光频率的关系，理解爱因斯坦光电效应方程，并利用 Eₖ–ν（或 U_c–ν）图线的斜率测定普朗克常量。',
    equipment: [
      '真空光电管（阴极材料分别为铯、锌、铜）',
      '单色光源与滤光片（频率可调，含紫外光）',
      '微安表（测量光电流）、灵敏电流计',
      '直流电源、滑动变阻器与电压表（提供并测量反向电压）',
      '光具座、遮光罩与数据采集器'
    ],
    principle: '爱因斯坦光电效应方程指出：入射光子的能量 hν 一部分用于克服金属的逸出功 W₀，剩余部分转化为光电子的最大初动能 Eₖ，即 hν = W₀ + Eₖ，所以 Eₖ = hν − W₀。其中 h 为普朗克常量，ν 为入射光频率，W₀ 由阴极材料决定。当 hν < W₀ 时，电子无法逸出金属表面，不发生光电效应；恰好发生光电效应的最低频率称为极限频率 ν₀ = W₀/h，对应的最长波长称为极限波长。\n\n光电效应的规律是：能否发生光电效应取决于入射光频率是否大于极限频率，与光强无关；光电子的最大初动能 Eₖ 随入射光频率 ν 线性增大，而与光强无关；在发生光电效应时，饱和光电流的大小随入射光强增大而增大，因为光强越大，单位时间入射的光子数越多，逸出的光电子数也越多。\n\n实验中在光电管两端加反向电压（阴极接电源正极、阳极接电源负极），使光电子减速。当反向电压增大到 U_c 时，即使最大初动能的光电子也不能到达阳极，光电流恰好减为零，此时 eU_c = Eₖ，即遏止电压 U_c = Eₖ/e。由于 Eₖ 以电子伏（eV）为单位时数值上等于 U_c 以伏特（V）为单位的数值，作 Eₖ–ν 图像（或用 U_c–ν 图像）得到一条直线：Eₖ = hν − W₀，斜率 k = h（若纵轴为 U_c，则斜率 k = h/e），横轴截距为 ν₀，纵轴截距为 −W₀（纵轴为 U_c 时为 −W₀/e）。本实验取 h = 6.63×10⁻³⁴ J·s、c = 3.00×10⁸ m/s、e = 1.60×10⁻¹⁹ C。在本仿真所选单位（Eₖ 用 eV、ν 用 10¹⁴ Hz）下，直线斜率为 h/e ≈ 4.14×10⁻¹⁵ V·s，即每 10¹⁴ Hz 对应约 0.414 eV；由斜率 k = h/e 可得 h = e·k，进而测定普朗克常量。',
    steps: [
      '按图连接电路：把光电管、微安表、反向电压电源和电压表连成回路，先不照射光，检查微安表是否指零并记录暗电流。',
      '在光电管阴极前放置铯、锌或铜阴极，选择某一频率的单色光（如紫外光）照射阴极，观察微安表是否有读数，判断是否发生光电效应。',
      '保持光强和频率不变，逐渐增大反向电压，观察光电流变化；当光电流恰好减为零时，记录电压表的示数，即遏止电压 U_c。',
      '保持阴极材料和光强不变，逐次改变入射光频率 ν，每次重复测量遏止电压 U_c，并计算最大初动能 Eₖ = eU_c（用 eV 表示时数值等于 U_c）。',
      '换用不同的阴极材料（铯 W₀ = 1.9 eV、锌 W₀ = 4.3 eV、铜 W₀ = 4.7 eV），重复上述测量，比较不同材料的极限频率和 Eₖ–ν 图线。',
      '以 ν 为横轴、Eₖ（或 U_c）为纵轴描点连线，求直线的斜率 k 与截距，由 k = h/e（或 k = h）计算普朗克常量，并与公认值 6.63×10⁻³⁴ J·s 比较；同时改变光强，观察饱和光电流和遏止电压的变化。'
    ],
    dataProcessing: '把不同阴极材料、不同频率和光强下的数据记入表格：ν（×10¹⁴ Hz）、光强（相对值）、hν（eV）、Eₖ（eV）、U_c（V）、饱和光电流 I_s（μA）以及是否发生光电效应。计算 Eₖ = hν − W₀，其中 hν = 0.414375 ν（ν 以 10¹⁴ Hz 为单位，结果以 eV 为单位）；若 hν < W₀，则 Eₖ = 0、U_c = 0，无光电子逸出。作 Eₖ–ν 图像（或用 U_c–ν 图像），可得到一条斜率 k = h/e ≈ 4.14×10⁻¹⁵ V·s 的直线，不同材料的图线平行，横轴截距分别为 ν₀ = W₀/h（铯约 4.59×10¹⁴ Hz、锌约 10.38×10¹⁴ Hz、铜约 11.34×10¹⁴ Hz）。由斜率 k = h/e 得 h = e·k = 1.60×10⁻¹⁹ C × 4.14×10⁻¹⁵ V·s ≈ 6.63×10⁻³⁴ J·s；截距的绝对值除以 e 即为对应材料的逸出功。例如锌在 ν = 12.0×10¹⁴ Hz 时，hν = 4.9725 eV，Eₖ = 4.9725 − 4.3 = 0.6725 eV，U_c = 0.6725 V。',
    conclusion: '当入射光频率大于阴极材料的极限频率时才能发生光电效应，且存在瞬时性；光电子的最大初动能 Eₖ = hν − W₀ 随入射光频率线性增大，与光强无关；遏止电压 U_c = Eₖ/e 同样只与频率和材料有关；发生光电效应时，饱和光电流随光强增大而增大。作 Eₖ–ν（或 U_c–ν）图像得到斜率 k = h/e（或 k = h）的直线，不同材料的图线平行而截距不同，由斜率测得 h ≈ 6.63×10⁻³⁴ J·s，验证了爱因斯坦光电效应方程。',
    errors: [
      '暗电流与杂散光干扰：光电管存在漏电流或环境杂散光照射，使光电流零点判断不准，导致遏止电压 U_c 测量偏大或偏小。',
      '反向电压调节过粗或读数不及时：降压过快、电压表读数与光电流恰好为零的时刻不同步，造成 U_c 的读数误差。',
      '接触电势差与阴极材料纯度：阴极与阳极材料不同会产生接触电势差，实际逸出功与标称值有偏差，影响 W₀ 和 h 的测定。',
      '误认为增大光强能改变 Eₖ 或使低于极限频率的光发生光电效应；或把遏止电压与正向加速电压混淆，都会得出错误结论。'
    ],
    notes: [
      '本仿真取 h = 6.63×10⁻³⁴ J·s、c = 3.00×10⁸ m/s、e = 1.60×10⁻¹⁹ C，计算中取 h/e ≈ 4.14×10⁻¹⁵ V·s；1 eV = 1.60×10⁻¹⁹ J。',
      '发生光电效应的条件为 hν > W₀；若 hν < W₀，则无论光强多大都不会有光电子逸出，Eₖ = 0、U_c = 0、光电流为零。',
      '光强只影响饱和光电流的大小（光强越大，单位时间逸出的光电子数越多），不改变 Eₖ 和 U_c；增大频率才会使 Eₖ 和 U_c 增大。极限频率 ν₀ = W₀/h：铯约 4.59×10¹⁴ Hz、锌约 10.38×10¹⁴ Hz、铜约 11.34×10¹⁴ Hz。'
    ],
    thinking: [
      {
        q: '为什么增大入射光强，Eₖ 和 U_c 都不变，而饱和光电流却增大？',
        a: '光强增大意味着单位时间入射的光子数增多，每个光子的能量 hν 不变，所以每个光电子获得的最大初动能 Eₖ = hν − W₀ 不变，U_c = Eₖ/e 也不变；但逸出的光电子数目增多，单位时间到达阳极的电荷量增大，饱和光电流随之增大。'
      },
      {
        q: '用 Eₖ–ν 图像测定普朗克常量时，为什么不同阴极材料的图线互相平行？图线的横、纵截距各表示什么？',
        a: '因为 Eₖ = hν − W₀，斜率 k = h（或 h/e）只由普朗克常量决定，与材料无关；不同材料的逸出功 W₀ 不同，所以图线斜率相同、截距不同，互相平行。横轴截距为极限频率 ν₀ = W₀/h，纵轴截距为 −W₀（用 U_c 作图时为 −W₀/e）。'
      },
      {
        q: '若某次实验中把入射光的频率从 12×10¹⁴ Hz 调到 10×10¹⁴ Hz 而保持光强不变，锌阴极的实验现象会怎样变化？',
        a: '锌的极限频率约为 10.38×10¹⁴ Hz，10×10¹⁴ Hz 对应的光子能量 hν ≈ 4.14 eV 小于逸出功 4.3 eV，因此不再发生光电效应，光电子不再逸出，Eₖ = 0、U_c = 0、光电流为零；即使继续增大光强，也不会发生光电效应。'
      }
    ],
    mount: function (root, api) {
      'use strict';
      var H_PLANCK = 6.63e-34;
      var C_LIGHT = 3.00e8;
      var E_CHARGE = 1.60e-19;
      var SLOPE = H_PLANCK * 1e14 / E_CHARGE;   // eV /（10¹⁴ Hz），≈ 0.414375
      var MATS = {
        cs: { name: '铯', w0: 1.9, col: '#d68a1f' },
        zn: { name: '锌', w0: 4.3, col: '#1f8bc4' },
        cu: { name: '铜', w0: 4.7, col: '#168f7a' }
      };
      var MAT_KEYS = ['cs', 'zn', 'cu'];

      function lightInfo(nu) {
        var nm = C_LIGHT / (nu * 1e14) * 1e9;   // 波长，nm
        if (nm >= 620) return { col: '#e0524d', name: '红光', uv: false };
        if (nm >= 590) return { col: '#ea7a2f', name: '橙光', uv: false };
        if (nm >= 560) return { col: '#c9971c', name: '黄光', uv: false };
        if (nm >= 490) return { col: '#3fa35a', name: '绿光', uv: false };
        if (nm >= 450) return { col: '#2f8fd0', name: '蓝光', uv: false };
        if (nm >= 400) return { col: '#7a5bd6', name: '紫光', uv: false };
        return { col: '#7a5bd6', name: '紫外光', uv: true };
      }

      root.innerHTML = `
        <div class="lab-sim-grid">
          <div class="lab-stage">
            <svg class="lab-svg" data-lab-visual viewBox="0 0 640 300" role="img" aria-label="光电效应实验台：可调频率与光强的光源、光电管、微安表、反向电压电路和 Eₖ–ν 图像，随频率、光强与阴极材料实时变化">
              <g data-lab-scene></g>
            </svg>
          </div>
          <div class="lab-panel">
            <div class="lab-controls">
              <div class="lab-control">
                <div class="lab-control-head"><label for="t30-cathode">阴极材料</label><span class="lab-control-value" data-lab-value="cathode">锌</span></div>
                <select class="lab-select" id="t30-cathode" data-lab-control="cathode">
                  <option value="cs">铯（W₀ = 1.9 eV）</option>
                  <option value="zn" selected>锌（W₀ = 4.3 eV）</option>
                  <option value="cu">铜（W₀ = 4.7 eV）</option>
                </select>
              </div>
              <div class="lab-control">
                <div class="lab-control-head"><label for="t30-nu">入射光频率 ν</label><span class="lab-control-value" data-lab-value="nu">12.0 × 10¹⁴ Hz</span></div>
                <input type="range" class="lab-slider" id="t30-nu" data-lab-control="nu" min="4.5" max="15" step="0.1" value="12">
              </div>
              <div class="lab-control">
                <div class="lab-control-head"><label for="t30-i">光强（相对值）</label><span class="lab-control-value" data-lab-value="i">3.0</span></div>
                <input type="range" class="lab-slider" id="t30-i" data-lab-control="i" min="1" max="5" step="0.1" value="3">
              </div>
            </div>
            <div class="lab-readouts">
              <div class="lab-readout"><small>光子能量 hν</small><b data-lab-output="hv">—</b><span>eV</span></div>
              <div class="lab-readout"><small>最大初动能 Eₖ</small><b data-lab-output="ek">—</b><span>eV</span></div>
              <div class="lab-readout"><small>遏止电压 U_c</small><b data-lab-output="uc">—</b><span>V</span></div>
              <div class="lab-readout"><small>饱和光电流 I_s</small><b data-lab-output="is">—</b><span>μA</span></div>
            </div>
            <p class="lab-note"><span class="lab-chip" data-lab-output="status">—</span> <span data-lab-hint></span></p>
          </div>
        </div>
        <div class="lab-record-bar">
          <button type="button" class="lab-btn lab-btn-primary" data-lab-action="record">记录当前数据</button>
          <button type="button" class="lab-btn lab-btn-ghost" data-lab-action="clear">清空记录</button>
          <span class="lab-record-hint" data-lab-record-hint>已记录 0 组</span>
        </div>
        <div class="lab-table-wrap">
          <table class="lab-data-table">
            <thead><tr><th>序号</th><th>阴极材料</th><th>ν / (×10¹⁴ Hz)</th><th>光强（相对）</th><th>Eₖ / eV</th><th>U_c / V</th><th>I_s / μA</th><th>光电效应</th></tr></thead>
            <tbody data-lab-records></tbody>
          </table>
        </div>`;

      var ctrlCathode = root.querySelector('[data-lab-control="cathode"]');
      var ctrlNu = root.querySelector('[data-lab-control="nu"]');
      var ctrlI = root.querySelector('[data-lab-control="i"]');
      var valCathode = root.querySelector('[data-lab-value="cathode"]');
      var valNu = root.querySelector('[data-lab-value="nu"]');
      var valI = root.querySelector('[data-lab-value="i"]');
      var outHv = root.querySelector('[data-lab-output="hv"]');
      var outEk = root.querySelector('[data-lab-output="ek"]');
      var outUc = root.querySelector('[data-lab-output="uc"]');
      var outIs = root.querySelector('[data-lab-output="is"]');
      var statusEl = root.querySelector('[data-lab-output="status"]');
      var sceneEl = root.querySelector('[data-lab-scene]');
      var noteEl = root.querySelector('[data-lab-hint]');
      var tbody = root.querySelector('[data-lab-records]');
      var recordHint = root.querySelector('[data-lab-record-hint]');
      var recordBtn = root.querySelector('[data-lab-action="record"]');
      var clearBtn = root.querySelector('[data-lab-action="clear"]');
      var records = [];
      var cur = null;
      var photonEls = [];
      var electronEls = [];

      function compute() {
        var nu = api.clamp(Number(ctrlNu.value), 4.5, 15);       // ×10¹⁴ Hz
        var intensity = api.clamp(Number(ctrlI.value), 1, 5);   // 相对值
        var key = ctrlCathode.value;
        if (!MATS[key]) key = 'zn';
        var mat = MATS[key];
        var hv = SLOPE * nu;                                    // eV
        var occurs = hv > mat.w0 + 1e-9;
        var ek = occurs ? hv - mat.w0 : 0;                      // eV
        var uc = ek;                                            // V（Eₖ/e，eV→V 数值相等）
        var isat = occurs ? 0.8 * intensity : 0;                // μA（饱和光电流趋势）
        var nu0 = mat.w0 / SLOPE;                               // ×10¹⁴ Hz
        return { nu: nu, intensity: intensity, key: key, mat: mat, hv: hv, occurs: occurs, ek: ek, uc: uc, isat: isat, nu0: nu0, light: lightInfo(nu) };
      }

      function xOf(nu) { return 398 + nu / 16 * 220; }
      function yOf(ev) { return 230 - ev / 5 * 162; }

      function sceneSvg(st) {
        var nu = st.nu, I = st.intensity, mat = st.mat, li = st.light, occurs = st.occurs;
        var s = '';

        /* 左侧：电路与光电管 */
        s += `<text x="22" y="24" font-size="13.5" font-weight="700" fill="#0e5a86">光电效应实验电路</text>`;
        s += `<text x="22" y="43" font-size="8.9" fill="#5b7c90">h = 6.63×10⁻³⁴ J·s，c = 3.00×10⁸ m/s，e = 1.60×10⁻¹⁹ C</text>`;
        s += `<text x="200" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="${occurs ? '#168f7a' : '#c5443d'}">${occurs ? '发生光电效应：有光电子逸出' : '未发生光电效应：无光电子逸出'}</text>`;

        /* 光源 */
        s += `<circle cx="46" cy="124" r="15" fill="${li.uv ? '#f0ebff' : '#fff6dd'}" stroke="${li.col}" stroke-width="2.2"/>`;
        s += `<circle cx="46" cy="124" r="9" fill="${li.col}" opacity="0.22"/>`;
        s += `<path d="M42 128 L46 119 L50 128" fill="none" stroke="${li.col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
        var rayYs = [124, 116, 132, 108, 140];
        var rayOp = (0.25 + 0.13 * I).toFixed(2);
        var rayW = (1.3 + 0.18 * I).toFixed(2);
        var rayDash = li.uv ? ' stroke-dasharray="5 3"' : '';
        rayYs.forEach(function (ry) {
          var sy = 124 + (ry - 124) * 0.25;
          s += `<line x1="64" y1="${sy.toFixed(1)}" x2="164" y2="${ry}" stroke="${li.col}" stroke-width="${rayW}" opacity="${rayOp}"${rayDash} stroke-linecap="round"/>`;
          s += `<path d="M164 ${ry} l-7 -3 v6 Z" fill="${li.col}" opacity="${rayOp}"/>`;
        });
        s += `<text x="46" y="153" text-anchor="middle" font-size="9.6" fill="#5b7c90">入射光</text>`;
        s += `<text x="46" y="167" text-anchor="middle" font-size="9.4" font-weight="700" fill="${li.col}">${li.name}${li.uv ? '（不可见）' : ''}</text>`;

        /* 电路导线 */
        s += `<path d="M170 150 L170 184 L88 184 L88 197" fill="none" stroke="#0e5a86" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
        s += `<path d="M88 231 L88 254 L207 254" fill="none" stroke="#0e5a86" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
        s += `<path d="M217 254 L312 254 L312 184 L230 184 L230 148" fill="none" stroke="#0e5a86" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;

        /* 光电管 */
        s += `<rect x="148" y="80" width="104" height="88" rx="44" fill="#f4fbff" stroke="#9bc6de" stroke-width="2"/>`;
        s += `<rect x="167" y="98" width="6" height="52" rx="3" fill="#0e5a86"/>`;
        s += `<rect x="227" y="102" width="5" height="46" rx="2.5" fill="#0e5a86"/>`;
        s += `<text x="170" y="164" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0e5a86">K</text>`;
        s += `<text x="230" y="164" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0e5a86">A</text>`;
        s += `<text x="200" y="188" text-anchor="middle" font-size="9.8" fill="#5b7c90">光电管</text>`;

        /* 入射光子（静态初始位置，api.raf 中随后更新） */
        var visP = Math.max(1, Math.min(5, Math.round(I)));
        for (var pi = 0; pi < 5; pi++) {
          var pp = (pi * 0.2 + 0.15) % 1;
          var pry = rayYs[pi];
          var px = 64 + pp * 100;
          var py = 124 + (pry - 124) * (0.25 + 0.75 * pp);
          s += `<circle data-photon="${pi}" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.6" fill="${li.col}" opacity="${pi < visP ? '0.9' : '0'}"/>`;
        }

        /* 光电子（仅在发生光电效应时可见） */
        var visE = occurs ? Math.max(1, Math.min(6, Math.round(1 + I))) : 0;
        for (var ei = 0; ei < 6; ei++) {
          var ep = (ei * 0.17 + 0.12) % 1;
          var ex = 174 + ep * 50;
          var ey = (104 + ei * 8) + Math.sin(ep * Math.PI) * ((ei % 2 === 0) ? -4 : 4);
          s += `<circle data-electron="${ei}" cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="2.4" fill="#1f8bc4" opacity="${ei < visE ? '0.95' : '0'}"/>`;
        }

        /* 微安表 */
        s += `<circle cx="88" cy="214" r="17" fill="#ffffff" stroke="#0e5a86" stroke-width="2.2"/>`;
        var na = (-130 + (st.isat / 4) * 90) * Math.PI / 180;
        s += `<line x1="88" y1="214" x2="${(88 + 11 * Math.cos(na)).toFixed(1)}" y2="${(214 + 11 * Math.sin(na)).toFixed(1)}" stroke="#c5443d" stroke-width="1.8" stroke-linecap="round"/>`;
        s += `<circle cx="88" cy="214" r="2" fill="#0e5a86"/>`;
        s += `<text x="88" y="226" text-anchor="middle" font-size="8" fill="#5b7c90">μA</text>`;

        /* 反向电压电源 */
        s += `<line x1="207" y1="243" x2="207" y2="265" stroke="#0e5a86" stroke-width="2.6" stroke-linecap="round"/>`;
        s += `<line x1="217" y1="249" x2="217" y2="259" stroke="#0e5a86" stroke-width="4.5" stroke-linecap="round"/>`;
        s += `<text x="200" y="245" text-anchor="middle" font-size="10" font-weight="700" fill="#c5443d">+</text>`;
        s += `<text x="224" y="245" text-anchor="middle" font-size="10" font-weight="700" fill="#0e5a86">−</text>`;
        s += `<text x="212" y="278" text-anchor="middle" font-size="9.6" fill="#5b7c90">反向电压（遏止电压）</text>`;
        s += `<text x="212" y="292" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e5a86">U_c = ${st.uc.toFixed(2)} V</text>`;

        /* 右侧：Eₖ–ν 图像 */
        s += `<text x="374" y="24" font-size="12.5" font-weight="700" fill="#0e5a86">Eₖ–ν 图像（斜率 k = h/e）</text>`;
        s += `<text x="374" y="42" font-size="8.8" fill="#5b7c90">Eₖ 与 U_c 数值相等，单位分别为 eV 与 V</text>`;
        s += `<text x="374" y="59" font-size="9.2" fill="#5b7c90">Eₖ / eV</text>`;

        for (var ev = 0; ev <= 5; ev++) {
          var gy = yOf(ev);
          s += `<line x1="398" y1="${gy.toFixed(1)}" x2="618" y2="${gy.toFixed(1)}" stroke="#d7e8f3" stroke-width="1"/>`;
          s += `<text x="392" y="${(gy + 3.2).toFixed(1)}" text-anchor="end" font-size="9" fill="#5b7c90">${ev}</text>`;
        }
        for (var nv = 0; nv <= 16; nv += 2) {
          var gx = xOf(nv);
          s += `<line x1="${gx.toFixed(1)}" y1="68" x2="${gx.toFixed(1)}" y2="230" stroke="#d7e8f3" stroke-width="1"/>`;
          s += `<line x1="${gx.toFixed(1)}" y1="230" x2="${gx.toFixed(1)}" y2="234" stroke="#0e5a86" stroke-width="1.1"/>`;
          s += `<text x="${gx.toFixed(1)}" y="245" text-anchor="middle" font-size="9" fill="#5b7c90">${nv}</text>`;
        }
        s += `<line x1="398" y1="64" x2="398" y2="230" stroke="#0e5a86" stroke-width="1.6"/>`;
        s += `<line x1="398" y1="230" x2="621" y2="230" stroke="#0e5a86" stroke-width="1.6"/>`;

        MAT_KEYS.forEach(function (mk) {
          var m = MATS[mk];
          var isCur = mk === st.key;
          var nu0 = m.w0 / SLOPE;
          var pts = [];
          for (var nn = nu0; nn <= 16.001; nn += 0.25) {
            pts.push(xOf(nn).toFixed(1) + ',' + yOf(SLOPE * nn - m.w0).toFixed(1));
          }
          pts.push(xOf(16).toFixed(1) + ',' + yOf(SLOPE * 16 - m.w0).toFixed(1));
          s += `<path d="M${pts.join(' L ')}" fill="none" stroke="${m.col}" stroke-width="${isCur ? 2.8 : 1.5}" opacity="${isCur ? 1 : 0.32}"${isCur ? '' : ' stroke-dasharray="4 3"'} stroke-linecap="round" stroke-linejoin="round"/>`;
          s += `<circle cx="${xOf(nu0).toFixed(1)}" cy="230" r="${isCur ? 3.4 : 2.6}" fill="${m.col}" opacity="${isCur ? 1 : 0.45}"/>`;
        });

        /* 当前材料图线末端标注 */
        var endY = yOf(SLOPE * 16 - mat.w0);
        s += `<text x="614" y="${(endY - 7).toFixed(1)}" text-anchor="end" font-size="9.6" font-weight="700" fill="${mat.col}" stroke="#ffffff" stroke-width="3" paint-order="stroke">${mat.name}（当前）</text>`;

        /* 当前工作点 */
        var cx = xOf(nu);
        if (occurs) {
          var cy = yOf(st.ek);
          s += `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="230" stroke="${mat.col}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.8"/>`;
          s += `<line x1="398" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${mat.col}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.8"/>`;
          s += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.4" fill="${mat.col}" stroke="#ffffff" stroke-width="2"/>`;
          var lx = cx > 540 ? cx - 9 : cx + 9;
          var la = cx > 540 ? 'end' : 'start';
          var ly = cy < 90 ? cy + 17 : cy - 9;
          s += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${la}" font-size="9.8" font-weight="700" fill="#0e5a86" stroke="#ffffff" stroke-width="3" paint-order="stroke">当前点</text>`;
        } else {
          var topY = yOf(Math.min(5, st.hv));
          s += `<line x1="${cx.toFixed(1)}" y1="230" x2="${cx.toFixed(1)}" y2="${topY.toFixed(1)}" stroke="#c5443d" stroke-width="1.5" stroke-dasharray="3 3"/>`;
          s += `<circle cx="${cx.toFixed(1)}" cy="230" r="5" fill="#ffffff" stroke="#c5443d" stroke-width="2"/>`;
          var ux = cx > 540 ? cx - 8 : cx + 8;
          var ua = cx > 540 ? 'end' : 'start';
          s += `<text x="${ux.toFixed(1)}" y="205" text-anchor="${ua}" font-size="9.2" font-weight="700" fill="#c5443d" stroke="#ffffff" stroke-width="3" paint-order="stroke">hν &lt; W₀</text>`;
          s += `<text x="${ux.toFixed(1)}" y="218" text-anchor="${ua}" font-size="9.2" font-weight="700" fill="#c5443d" stroke="#ffffff" stroke-width="3" paint-order="stroke">无光电子逸出</text>`;
        }

        s += `<text x="618" y="262" text-anchor="end" font-size="9.2" fill="#5b7c90">ν / (×10¹⁴ Hz)</text>`;
        s += `<text x="374" y="282" font-size="8.8" fill="#1f8bc4">直线斜率 k = h/e ≈ 4.14×10⁻¹⁵ V·s</text>`;
        return s;
      }

      function render() {
        cur = compute();
        valCathode.textContent = cur.mat.name;
        valNu.textContent = cur.nu.toFixed(1) + ' × 10¹⁴ Hz';
        valI.textContent = cur.intensity.toFixed(1);
        outHv.textContent = api.fmt(cur.hv, 2);
        outEk.textContent = api.fmt(cur.ek, 2);
        outUc.textContent = api.fmt(cur.uc, 2);
        outIs.textContent = api.fmt(cur.isat, 2);
        statusEl.textContent = cur.occurs ? '发生光电效应 · 有光电流' : '未发生光电效应 · 无光电子';
        if (cur.occurs) {
          noteEl.textContent = cur.mat.name + '的逸出功 W₀ = ' + cur.mat.w0.toFixed(1) + ' eV，极限频率 ν₀ = W₀/h ≈ ' + cur.nu0.toFixed(2) + '×10¹⁴ Hz；当前 ν = ' + cur.nu.toFixed(1) + '×10¹⁴ Hz > ν₀，发生光电效应。Eₖ = hν − W₀ = ' + api.fmt(cur.hv, 2) + ' − ' + cur.mat.w0.toFixed(1) + ' = ' + api.fmt(cur.ek, 2) + ' eV，U_c = Eₖ/e = ' + api.fmt(cur.uc, 2) + ' V。光强增大时饱和光电流增大，Eₖ 和 U_c 不变。';
        } else {
          noteEl.textContent = cur.mat.name + '的逸出功 W₀ = ' + cur.mat.w0.toFixed(1) + ' eV，极限频率 ν₀ = W₀/h ≈ ' + cur.nu0.toFixed(2) + '×10¹⁴ Hz；当前 hν = ' + api.fmt(cur.hv, 2) + ' eV < W₀，不能发生光电效应，无光电子逸出，Eₖ = 0、U_c = 0、光电流为零；增大光强不能改变这一结果，需提高入射光频率。';
        }
        sceneEl.innerHTML = sceneSvg(cur);
        photonEls = Array.prototype.slice.call(sceneEl.querySelectorAll('[data-photon]'));
        electronEls = Array.prototype.slice.call(sceneEl.querySelectorAll('[data-electron]'));
      }

      function addRecord() {
        var st = compute();
        records.push({ mat: st.mat.name, nu: st.nu, intensity: st.intensity, ek: st.ek, uc: st.uc, isat: st.isat, occurs: st.occurs });
        tbody.innerHTML = records.map(function (r, i) {
          return '<tr><td>' + (i + 1) + '</td><td>' + api.esc(r.mat) + '</td><td>' + r.nu.toFixed(1) + '</td><td>' + r.intensity.toFixed(1) + '</td><td>' + r.ek.toFixed(2) + '</td><td>' + r.uc.toFixed(2) + '</td><td>' + r.isat.toFixed(2) + '</td><td>' + (r.occurs ? '发生' : '未发生') + '</td></tr>';
        }).join('');
        recordHint.textContent = '已记录 ' + records.length + ' 组';
        render();
      }

      function clearRecords() {
        records.length = 0;
        tbody.innerHTML = '';
        recordHint.textContent = '已记录 0 组';
        render();
      }

      ctrlCathode.addEventListener('change', render);
      ctrlNu.addEventListener('input', render);
      ctrlI.addEventListener('input', render);
      recordBtn.addEventListener('click', addRecord);
      clearBtn.addEventListener('click', clearRecords);
      render();

      if (!api.prefersReducedMotion()) {
        api.raf(function (ms) {
          if (cur) {
            var I = cur.intensity;
            var visP = Math.max(1, Math.min(5, Math.round(I)));
            var rys = [124, 116, 132, 108, 140];
            for (var pi = 0; pi < photonEls.length; pi++) {
              var pr = ((ms / 1400) + pi * 0.2) % 1;
              var ry = rys[pi % 5];
              photonEls[pi].setAttribute('cx', (64 + pr * 100).toFixed(1));
              photonEls[pi].setAttribute('cy', (124 + (ry - 124) * (0.25 + 0.75 * pr)).toFixed(1));
              photonEls[pi].setAttribute('opacity', pi < visP ? '0.9' : '0');
            }
            var speed = 0.55 + 0.28 * Math.sqrt(Math.max(0, cur.ek));
            var visE = cur.occurs ? Math.max(1, Math.min(6, Math.round(1 + I))) : 0;
            for (var ei = 0; ei < electronEls.length; ei++) {
              var ep = ((ms / 1000) * speed + ei * 0.17) % 1;
              electronEls[ei].setAttribute('cx', (174 + ep * 50).toFixed(1));
              electronEls[ei].setAttribute('cy', ((104 + ei * 8) + Math.sin(ep * Math.PI) * ((ei % 2 === 0) ? -4 : 4)).toFixed(1));
              electronEls[ei].setAttribute('opacity', ei < visE ? '0.95' : '0');
            }
          }
          return true;
        });
      }
    }
  });

})();
