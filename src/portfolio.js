import data from './data.json';

export const flagshipIds = ['axlemetry', 'emotion', 'ebaja'];
export const masterResume = '/assets/Parth_Dhage_Master_Resume_Credentials.pdf';
export const shortResume = '/assets/Parth_Dhage_Resume.pdf';
export const profile = 'https://github.com/Parthdhage';
export { caseUrl, projectActions } from './projectLinks.js';

export const challenges = {
  emotion: 'Keep preprocessing identical during training and inference. Inspect class-level errors alongside overall accuracy, since the validation classes have unequal support.',
  analyst: 'Handle missing values, invalid inputs and time grouping consistently across datasets. The natural-language layer still needs validation before it can reliably choose the right analysis.',
  axlemetry: 'Keep units consistent and carry upstream results into downstream calculators. Discharge modeling remains exploratory, with 15 of 22 documented battery comparisons passing.',
  gpa: 'Keep training and serving in the same fitted pipeline, with absence days and GPA on the original 0–4 scale. The held-out scores describe this dataset, not an academic assessment.',
  agri: 'Coordinate the off-chain listing and bidding workflow with local escrow state. The team tested the workflow on a local Hardhat network.',
  varcas: 'Organize vehicle development, photography and sponsor details so visitors can scan them on mobile as well as desktop.',
  ebaja: 'Coordinate precharge, interlocks and ready-to-drive logic across electrical and control subsystems before vehicle integration.',
};

export const projectContext = {
  axlemetry: {
    who: 'I implemented the app for Team VARCAS using formulas developed with teammates.',
    when: 'December 2026 revision',
    where: 'Team VARCAS engineering workflow in Pune. The app runs in Streamlit.',
    why: 'Vehicle calculations reused measurements across several steps, often in different units.',
    outcome: 'One app connects 18 calculators, carries values forward, and exports results as JSON. All 18 scalar reference checks passed. Battery comparisons passed 15 of 22.',
    related: ['ebaja'],
  },
  emotion: {
    who: 'I built the preprocessing, model evaluation, and Flask inference pipeline.',
    when: 'December 2026 revision',
    where: 'Trained and evaluated in Python. The interactive demo runs in this browser.',
    why: 'I wanted to measure how well a traditional machine-learning pipeline could identify six emotions from text.',
    outcome: 'The model reached 90% accuracy on 2,000 validation examples and 88.9% on a separate 2,000-row test split.',
    related: ['gpa'],
  },
  ebaja: {
    who: 'Team VARCAS. I worked on control circuits, system layout, embedded C, and vehicle integration and testing.',
    when: 'March 2025 to March 2026',
    where: 'K. J. College of Engineering and Management Research, Pune.',
    why: 'Our student team needed to integrate and test the electrical controls for an electric all-terrain vehicle.',
    outcome: 'The team integrated the electrical controls on the vehicle and tested their operation. Companion powertrain simulation research with Mrunal Dhawade was published in June 2026.',
    related: ['axlemetry', 'varcas'],
  },
  analyst: {
    who: 'I implemented the CSV ingestion, profiling, analysis functions, and tests.',
    when: 'In development in 2026',
    where: 'Local FastAPI service. This case study uses a synthetic CSV.',
    why: 'I wanted a repeatable way to inspect missing data and grouped values before doing analysis.',
    outcome: 'The service implements CSV profiling and analytical operations, with 20 authored tests. Natural-language function selection is still in development.',
    related: ['axlemetry'],
  },
  gpa: {
    who: 'I engineered the inputs, compared regressors, and built the Flask demo.',
    when: 'December 2026 revision',
    where: 'Local Python project using a held-out evaluation split.',
    why: 'I wanted to compare regression models and keep training and inference on the same fitted pipeline.',
    outcome: 'Gradient Boosting achieved an RMSE of 0.3020 GPA points on a 479-row held-out split, 12.35% lower mean squared error than Random Forest.',
    related: ['emotion'],
  },
  agri: {
    who: 'I contributed to the React interface, API, persistence, and wallet integration. The companion paper credits Aniket Ganeshappa Danekar, Ranjit Ambadas Darade, Ganesh Suresh Adsule, Parth Rajendra Dhage, and Prof. Appasab Salunke.',
    when: 'Paper published May 2026. Prototype revised December 2026.',
    where: 'The prototype runs on a local Hardhat network. The paper reports a separate Sepolia testnet evaluation.',
    why: 'The team explored how growers and buyers could list crops, place bids, and confirm delivery before settlement.',
    outcome: 'The prototype connects crop listings and bids to a local escrow workflow. The companion paper reports testnet results.',
    related: [],
  },
  varcas: {
    who: 'I built the website for Team VARCAS to showcase the team’s work.',
    when: 'December 2026 revision',
    where: 'Public site hosted on Netlify for the student team in Pune.',
    why: 'Visitors needed one place to find the roster, vehicle development, sponsors, and competition milestones.',
    outcome: 'The published React site brings those pages together in layouts for desktop and phones.',
    related: ['ebaja'],
  },
};


export const role = 'Python Developer & Machine Learning Engineer';
export const introduction = 'I build Python tools for machine learning, data analysis and vehicle engineering.';
export const email = 'dhage.parth82@gmail.com';
export const linkedIn = 'https://www.linkedin.com/in/parthdhage/';
export const flagshipProjects = flagshipIds.map(id => data.projects.find(project => project.id === id));
export const flagshipOutcomes = {
  emotion: 'Classifies text into six emotions with 90% validation accuracy on 2,000 examples.',
  axlemetry: 'Connects 18 engineering calculators and carries results between steps with unit conversion.',
  ebaja: 'Developed and tested electrical controls with Team VARCAS for its electric all-terrain vehicle.',
};
export const sections = [
  { id: 'home', label: 'Home', title: 'Home' },
  { id: 'work', label: 'Work', title: 'Selected work', primary: true },
  { id: 'selected', label: 'More selected work', title: 'Selected work' },
  { id: 'experience', label: 'Experience', title: 'Experience', primary: true },
  { id: 'research', label: 'Research', title: 'Research and recognition', primary: true },
  { id: 'all-projects', label: 'Project archive', title: 'Project archive' },
  { id: 'capabilities', label: 'Skills', title: 'Technical skills' },
  { id: 'about', label: 'About', title: 'About', primary: true },
  { id: 'lab', label: 'Lab', title: 'Lab' },
  { id: 'credentials', label: 'Credentials', title: 'Credentials' },
  { id: 'contact', label: 'Contact', title: 'Contact' },
];
