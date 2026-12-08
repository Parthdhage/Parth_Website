import { useState } from 'react';
import { loadEmotionModel, predictEmotion } from '../emotionModel';

const examples = ['I feel proud of what we built together.', 'I worry something might go wrong.', 'I miss the people I used to see every day.'];

export default function EmotionDemo() {
  const [sentence, setSentence] = useState(examples[0]);
  const [result, setResult] = useState(null);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState('');

  async function submit(event) {
    event.preventDefault();
    if (!sentence.trim() || pending) return;
    setPending(true);
    setNotice('');
    setResult(null);
    try {
      const scores = predictEmotion(sentence, await loadEmotionModel());
      if (scores) setResult(scores);
      else setNotice('Try a longer English sentence with words the model recognizes.');
    } catch {
      setNotice('The model could not load. Try again in a moment.');
    } finally {
      setPending(false);
    }
  }

  function change(value) {
    setSentence(value);
    setNotice('');
    setResult(null);
  }

  return <form className="demo-form" onSubmit={submit}>
    <p>The trained TF-IDF and XGBoost model runs in your browser. Your text stays on this device.</p>
    <label htmlFor="emotion-sentence">English sentence</label>
    <textarea id="emotion-sentence" value={sentence} maxLength={500} required rows={3}
      disabled={pending} onChange={event => change(event.target.value)} />
    <div className="enhance-actions">
      <button className="primary-button" disabled={pending || !sentence.trim()}>{pending ? 'Loading model…' : 'Predict emotion'}</button>
      {examples.map((example, index) => <button type="button" className="subtle-button"
        key={example} disabled={pending} onClick={() => change(example)}>Example {index + 1}</button>)}
    </div>
    <div aria-live="polite">
      {notice && <p>{notice}</p>}
      {result && <>
        <h3>Prediction <strong>{result[0].label}</strong></h3>
        <ul className="score-list">{result.map(({ label, value }) => <li key={label}>
          <span>{label}</span><meter min="0" max="1" value={value} aria-label={label} />
          <span>{(value * 100).toFixed(1)}%</span>
        </li>)}</ul>
        <small>Model scores describe its output across six labels.</small>
      </>}
    </div>
  </form>;
}
