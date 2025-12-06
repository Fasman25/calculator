<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Simple Calculator (with History)</title>
  <style>
    body{font-family:system-ui,Segoe UI,Roboto,Helvetica,Arial;max-width:760px;margin:32px auto;padding:16px}
    h1{font-size:1.6rem}
    .row{display:flex;gap:8px;align-items:center;margin-bottom:8px}
    input[type=number]{padding:8px;font-size:1rem;width:120px}
    button{padding:8px 12px;border-radius:6px;border:1px solid #ccc;background:#f5f5f5;cursor:pointer}
    button:active{transform:translateY(1px)}
    #result{margin-top:12px;font-weight:700}
    #history{margin-top:18px;border-top:1px dashed #ccc;padding-top:12px}
    .entry{padding:6px 0;border-bottom:1px solid rgba(0,0,0,0.04)}
    .controls{margin-top:8px}
    .small{font-size:0.9rem;color:#555}
  </style>
</head>
<body>
  <h1>Simple Calculator — Lab</h1>

  <div class="row">
    <label>Number 1 <input id="num1" type="number" step="any" value="0"></label>
    <label>Number 2 <input id="num2" type="number" step="any" value="0"></label>
  </div>

  <div class="row controls">
    <button id="btn-add">+</button>
    <button id="btn-sub">−</button>
    <button id="btn-mul">×</button>
    <button id="btn-div">÷</button>
    <!-- <button id="btn-clear">Clear History</button> -->
  </div>
  <div id="result">Result: <span id="res-value">0</span></div>

  <section id="history">
    <h2>History</h2>
    <div id="history-list"></div>
  </section>

  <script>
    // === 1) The history array ===
    // We'll store objects like: {a: 1, b: 2, op: '+', result: 3, time: 1670000000000}
    const history = [];

    // === 2) Utility: read inputs as numbers ===
    function getInputs() {
      const a = Number(document.getElementById('num1').value);
      const b = Number(document.getElementById('num2').value);
      return {a, b};
    }

    // === 3) Basic operation functions ===
    function add(a, b) {
      return a + b;
    }

    function subtract(a, b) {
      return a - b;
    }

    function multiply(a, b) {
      return a * b;
    }

    function divide(a, b) {
      if (b === 0) {
        return null; // we return null for "cannot divide by zero"
      }
      return a / b;
    }

    // === 4) Record a calculation in history and update the UI ===
    function recordCalculation(a, b, op, result) {
      const entry = { a, b, op, result, time: Date.now() };
      history.push(entry);
      renderResult(result);
      renderHistory();
    }

    // === 5) Render result to the page ===
    function renderResult(value) {
      const el = document.getElementById('res-value');
      if (value === null) el.textContent = 'Error (division by zero)';
      else el.textContent = String(value);
    }

    // === 6) Render the history list ===
    function renderHistory() {
      const list = document.getElementById('history-list');
      list.innerHTML = '';
      // show newest first
      for (let i = history.length - 1; i >= 0; i--) {
        const e = history[i];
        const node = document.createElement('div');
        node.className = 'entry';
        const time = new Date(e.time).toLocaleString();
        node.textContent = `${e.a} ${e.op} ${e.b} = ${e.result}  —  ${time}`;
        list.appendChild(node);
      }

      if (history.length === 0) {
        list.textContent = 'No calculations yet.';
      }
    }

    // === 7) Hook buttons ===
    document.getElementById('btn-add').addEventListener('click', () => {
      const {a, b} = getInputs();
      const r = add(a, b);
      recordCalculation(a, b, '+', r);
    });

    document.getElementById('btn-sub').addEventListener('click', () => {
      const {a, b} = getInputs();
      const r = subtract(a, b);
      recordCalculation(a, b, '-', r);
    });

    document.getElementById('btn-mul').addEventListener('click', () => {
      const {a, b} = getInputs();
      const r = multiply(a, b);
      recordCalculation(a, b, '×', r);
    });

    document.getElementById('btn-div').addEventListener('click', () => {
      const {a, b} = getInputs();
      const r = divide(a, b);
      recordCalculation(a, b, '÷', r === null ? 'Error' : r);
    });

    // Clear history button
    document.getElementById('btn-clear').addEventListener('click', () => {
      history.length = 0; // empty the array
      renderResult(0);
      renderHistory();
    });

    // Initial render
    renderHistory();
    renderResult(0);
  </script>
</body>
</html>

