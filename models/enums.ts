export enum ApplicationStatus {
  Initiated = 0,
  Awaiting_Payment_Confirmation,
  Payment_Confirmed,
  Payment_Rejected,
  Pending,
  Submitted,
  Approved,
  Rejected,
  Cancelled,
}

export const ApplicationStatusLabel: Record<ApplicationStatus, string> = {
  [ApplicationStatus.Initiated]: 'Initiated',
  [ApplicationStatus.Awaiting_Payment_Confirmation]: 'Awaiting Payment Confirmation',
  [ApplicationStatus.Payment_Confirmed]: 'Payment Confirmed',
  [ApplicationStatus.Payment_Rejected]: 'Payment Rejected',
  [ApplicationStatus.Pending]: 'Pending',
  [ApplicationStatus.Submitted]: 'Submitted',
  [ApplicationStatus.Approved]: 'Approved',
  [ApplicationStatus.Rejected]: 'Rejected',
  [ApplicationStatus.Cancelled]: 'Cancelled',
};

export enum DocumentTypeScope {
  Company = '0',
  Application = '1',
}

export enum DocumentTypeStatus {
  Disabled = '0',
  Active = '1',
}

export enum DocumentCategories {
  Technical = 'technical',
  Commercial = 'commercial',
  Guarantee = 'guarantee',
}

export enum CostProfileType {
  _3DSeismicAcquisition = '_3DSeismicAcquisition',
  SeismicProcessingAndInterpretation = 'SeismicProcessingAndInterpretation',
  ExplorationWell = 'ExplorationWell',
  AppraisalWellOne = 'AppraisalWellOne',
  AppraisalWellTwo = 'AppraisalWellTwo',
}
