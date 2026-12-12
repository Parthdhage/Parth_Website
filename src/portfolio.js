export const flagshipIds = ['emotion', 'analyst', 'axlemetry'];
export const masterResume = '/assets/Parth_Dhage_Master_Resume_Credentials.pdf';
export const shortResume = '/assets/Parth_Dhage_Resume.pdf';
export const profile = 'https://github.com/Parthdhage';
export const caseUrl = id => `/projects/${id}`;

export const challenges = {
  emotion: 'Keep preprocessing identical during training and inference. Inspect class-level errors alongside overall accuracy, since the validation classes have unequal support.',
  analyst: 'Handle missing values, invalid inputs and time grouping consistently across datasets. The natural-language layer still needs validation before it can reliably choose the right analysis.',
  axlemetry: 'Keep units consistent and carry upstream results into downstream calculators. Discharge modeling remains exploratory, with 15 of 22 documented battery comparisons passing.',
  gpa: 'Keep training and serving in the same fitted pipeline, with absence days and GPA on the original 0–4 scale. The held-out scores describe this dataset, not an academic assessment.',
  agri: 'Coordinate the off-chain listing and bidding workflow with local escrow state. The team tested the workflow on a local Hardhat network.',
  varcas: 'Organize vehicle development, photography and sponsor details so visitors can scan them on mobile as well as desktop.',
  ebaja: 'Coordinate precharge, interlocks and ready-to-drive logic across electrical and control subsystems before vehicle integration.',
};
