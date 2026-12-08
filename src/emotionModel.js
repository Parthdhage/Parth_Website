let modelRequest;

export function loadEmotionModel() {
  modelRequest ??= fetch('/assets/emotion-model.json')
    .then(response => {
      if (!response.ok) throw new Error('Model could not load');
      return response.json();
    })
    .catch(error => {
      modelRequest = undefined;
      throw error;
    });
  return modelRequest;
}

export function predictEmotion(text, model) {
  const words = text.toLowerCase().replace(/[^\p{L}\p{N}_\s]/gu, '').match(/[\p{L}\p{N}_]{2,}/gu) ?? [];
  const features = new Map();
  for (const word of words) {
    if (!Object.hasOwn(model.vocabulary, word)) continue;
    const index = model.vocabulary[word];
    features.set(index, (features.get(index) ?? 0) + model.idf[index]);
  }
  const norm = Math.hypot(...features.values());
  if (!norm) return null;
  for (const [index, value] of features) features.set(index, Math.fround(value / norm));
  const scores = [...model.base];
  for (let i = 0; i < model.trees.length; i++) {
    const [left, right, feature, threshold, missing] = model.trees[i];
    let node = 0;
    while (left[node] !== -1) {
      const value = features.get(feature[node]);
      const goesLeft = value === undefined ? missing[node] : value < threshold[node];
      node = goesLeft ? left[node] : right[node];
    }
    const group = model.groups[i];
    scores[group] = Math.fround(scores[group] + threshold[node]);
  }
  const highest = Math.max(...scores);
  const exps = scores.map(score => Math.exp(score - highest));
  const total = exps.reduce((sum, value) => sum + value, 0);
  return model.labels.map((label, index) => ({ label, value: exps[index] / total }))
    .sort((first, second) => second.value - first.value);
}
