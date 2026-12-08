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
  vehicle: {
    project: 'Axlemetry', note: '18 linked calculators',
    layers: [
      { type: 'Inputs', name: 'Streamlit', caption: 'Vehicle parameters', detail: 'The UI collects measurements and reuses upstream results across calculators.' },
      { type: 'Calculation', name: 'Python + Pint', caption: 'Unit-aware calculations', detail: 'Pint normalizes units before the engineering calculations run.' },
      { type: 'Outputs', name: 'Altair + JSON', caption: 'Charts and export', detail: 'Altair presents calculated data, and JSON export captures results.' },
    ],
  },
  regression: {
    project: 'Student Performance Predictor', note: 'Held-out test split · 20%',
    layers: [
      { type: 'Inputs', name: 'Student features', caption: 'Engineered predictors', detail: 'The notebook prepares features for supervised regression.' },
      { type: 'Model', name: 'Gradient Boosting', caption: 'GPA regression', detail: 'Gradient Boosting had the lower MSE of the two recorded models.' },
      { type: 'Inference', name: 'Flask', caption: 'Prediction form', detail: 'Flask maps the form inputs into the inference pipeline.' },
    ],
  },
  website: {
    project: 'Team VARCAS Website', note: 'Public team website',
    layers: [
      { type: 'Content', name: 'Team assets', caption: 'Events, team and sponsors', detail: 'The site groups competition, vehicle and sponsor material.' },
      { type: 'Interface', name: 'React', caption: 'Reusable components', detail: 'React components assemble the public pages.' },
      { type: 'Delivery', name: 'Netlify', caption: 'Static site hosting', detail: 'Visitors access the deployed public website through Netlify.' },
    ],
  },
  controls: {
    project: 'eBAJA Vehicle Electrical System', note: 'Team development and validation',
    layers: [
      { type: 'Design', name: 'CATIA + Proteus', caption: 'Layout and circuit simulation', detail: 'The team used layout and circuit simulation to check the system before integration.' },
      { type: 'Logic', name: 'Embedded C', caption: 'Control sequencing', detail: 'The control logic coordinates interlocks, precharge and the ready-to-drive sequence.' },
      { type: 'Integration', name: 'Vehicle tests', caption: 'Electrical and control checks', detail: 'Integration tests checked the behavior of electrical and control subsystems.' },
    ],
  },
};
