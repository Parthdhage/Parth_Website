import { recordEvent } from '../analytics';
import { useRef, useState } from 'react';
import { loadEmotionModel, predictEmotion } from '../emotionModel';

const examples = [
  ['Pride', 'I feel proud of what we built together.'],
  ['Worry', 'I worry something might go wrong.'],
  ['Missing friends', 'I miss the people I used to see every day.'],
  ['Mixed feelings', 'I’m excited about the trip but worried about the flight.'],
];

const percent = value => (value * 100).toFixed(1) + '%';

function Scores({ result, pinned }) {
  return <div className="emotion-results">
    {pinned ? <>
      <h3>Compare predictions</h3>
      <dl className="comparison-sentences">
        <div><dt>Pinned · {pinned.scores[0].label}</dt><dd><q>{pinned.text}</q></dd></div>
        <div><dt>Latest · {result.scores[0].label}</dt><dd><q>{result.text}</q></dd></div>
      </dl>
      <table className="emotion-comparison">
        <thead><tr><th scope="col">Label</th><th scope="col">Pinned</th><th scope="col">Latest</th></tr></thead>
        <tbody>{pinned.scores.map(({ label, value }) => {
          const latest = result.scores.find(score => score.label === label).value;
          return <tr key={label}><th scope="row">{label}</th>
            {[value, latest].map((score, index) => <td key={index}><span>{percent(score)}</span><meter min="0" max="1" value={score} aria-hidden="true"/></td>)}
          </tr>;
        })}</tbody>
      </table>
    </> : <>
      <h3>Prediction <strong>{result.scores[0].label}</strong></h3>
      <p className="prediction-text"><q>{result.text}</q></p>
      <ul className="score-list">{result.scores.map(({ label, value }) => <li key={label}>
        <span>{label}</span><meter min="0" max="1" value={value} aria-hidden="true"/><span>{percent(value)}</span>
      </li>)}</ul>
    </>}
  </div>;
}

export default function EmotionDemo() {
  const [sentence, setSentence] = useState(examples[0][1]);
  const [result, setResult] = useState(null);
  const [pinned, setPinned] = useState(null);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState('');
  const inFlight = useRef(false);
  const stale = result && result.text !== sentence.trim();

  async function submit(event) {
    event.preventDefault();
    const text = sentence.trim();
    if (!text || inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setNotice('');
    try {
      const scores = predictEmotion(text, await loadEmotionModel());
      if (scores) {
        setResult({ text, scores });
        recordEvent('demo_complete', { projectId: 'emotion' });
      }
      else setNotice('Try a longer English sentence with words the model recognizes.');
    } catch {
      setNotice('The model could not load. Try again in a moment.');
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  function change(value) {
    setSentence(value);
    setNotice('');
  }

  return <form className="demo-form" onSubmit={submit}>
    <p>The TF-IDF and XGBoost model runs in your browser. Your text stays on this device.</p>
    <label htmlFor="emotion-sentence">English sentence</label>
    <textarea id="emotion-sentence" value={sentence} maxLength={500} required rows={3}
      disabled={pending} onChange={event => change(event.target.value)}/>
    <div className="enhance-actions">
      <button type="submit" className="primary-button prediction-button" disabled={pending || !sentence.trim()}>{pending ? 'Loading model…' : 'Predict emotion'}</button>
      {examples.map(([label, example]) => <button type="button" className="subtle-button"
        key={label} disabled={pending} onClick={() => change(example)}>{label}</button>)}
    </div>
    <p role="status">{notice || (stale ? 'Showing the previous prediction. Predict again to analyze the edited sentence.' : result ? 'Latest prediction: ' + result.scores[0].label : '')}</p>
    {result && <Scores result={result} pinned={pinned && pinned !== result ? pinned : null}/>}
    {result && <div className="enhance-actions">
      {!pinned ? <button className="subtle-button" type="button" disabled={pending || stale} onClick={() => setPinned(result)}>Pin result</button>
        : <button className="subtle-button" type="button" onClick={() => setPinned(null)}>Clear comparison</button>}
      {pinned === result && <p role="status">Result pinned. Predict a second sentence to compare.</p>}
    </div>}
    <p className="demo-note">Scores describe the model’s predictions. They cannot determine how someone feels. <a href="#validation-matrix">View the validation confusion matrix</a>.</p>
  </form>;
}
