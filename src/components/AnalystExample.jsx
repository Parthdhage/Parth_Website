const input = 'team,month,power\nA,Jan,10\nB,Jan,\nA,Feb,21';
const response = {
  rows: 3,
  columns: 3,
  missing: { team: 0, month: 0, power: 1 },
  unique_values: { team: 2, month: 2, power: 2 },
};

export default function AnalystExample() {
  return <section className="enhance-panel api-example" id="api-example">
    <h2>CSV profiling example</h2>
    <p>Upload the synthetic CSV with <code>POST /upload</code>. Use the returned ID to request <code>GET /datasets/&#123;data_uid&#125;/profile</code>.</p>
    <h3>Input CSV</h3>
    <pre><code>{input}</code></pre>
    <h3>Response excerpt</h3>
    <pre><code>{JSON.stringify(response, null, 2)}</code></pre>
    <p>The response reports one missing value in <code>power</code>. It also includes descriptive statistics for the numeric column.</p>
  </section>;
}
