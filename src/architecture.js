export const scenes = {
  software: {
    label: 'Application', project: 'Agri-Handshake', note: 'Team prototype · local Hardhat network',
    layers: [
      { type: 'Interface', name: 'React', caption: 'Farmer & buyer workflows', detail: 'React brings the crop listings, bidding, and user workflows together.' },
      { type: 'Service', name: 'Express', caption: 'REST APIs', detail: 'REST endpoints connect the frontend to application logic and persistence.' },
      { type: 'Persistence', name: 'SQLite', caption: 'Sequelize models', detail: 'Application records use SQLite through Sequelize. Smart contract escrow runs separately on a local Hardhat network.' },
    ],
  },
  ml: {
    label: 'ML pipeline', project: 'Emotion Detection', note: '90% validation accuracy · 2,000 validation samples',
    layers: [
      { type: 'Features', name: 'TF-IDF', caption: '5,000 text features', detail: 'Text preprocessing and TF-IDF create a 5,000-feature representation for classification.' },
      { type: 'Model', name: 'XGBoost', caption: '300 estimators', detail: 'The classifier was evaluated across six emotion classes, achieving 0.90 weighted F1 and 0.87 macro F1.' },
      { type: 'Inference', name: 'Flask', caption: 'Saved model artifacts', detail: 'A Flask inference application uses the serialized model, vectorizer, and label encoder.' },
    ],
  },
  data: {
    label: 'Data tools', project: 'AI-Based Data Analyst', note: 'In development · LLM function selection',
    layers: [
      { type: 'Ingestion', name: 'CSV', caption: 'Dataset upload', detail: 'CSV ingestion is the entry point for dataset inspection and analysis.' },
      { type: 'Profiling', name: 'Pandas', caption: 'Structure & missing values', detail: 'Profiling surfaces dataset structure and missing values before analytical operations.' },
      { type: 'Analysis', name: 'FastAPI', caption: 'Analytical functions', detail: 'Three analytical functions support six aggregation operations and five time-series frequencies. LLM-based function selection remains in development.' },
    ],
  },
};
