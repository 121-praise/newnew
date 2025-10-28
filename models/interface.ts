export interface ReactivationType {
  email: string;
}

export interface PasswordResetType {
  token: string;
  email: string;
  password: string;
}

export interface ConsortiumFormValues {
  Name: string;
  TIN: string;
  RcNumber: string;
  ContactPhone: string;
  ContactEmail: string;
  CountryId: string;
  StateId: string;
  CityId: string;
  Street: string;
  certificateOfIncorporation?: File | string;
  Memat: File | string;
  FormCAC02: File | string;
  FormCAC07: File | string;
  TinRegistrationDocument: File | string;
  TaxClearanceCertificate: File | string;
  OrganizationalChart: File | string;
  RepEvidenceOfNomination: File | string;
  ConsortiumAgreement: File | string;
  EvidenceOfSolvency: File | string;
  ApplicantFitnessConfirmation: File | string;
}
export interface DocumentUpload {
  file: File | null;
  fileName: string;
}

export interface CreateTechnicalCompetencePayload {
  communityAffairsSafety: string | File;
  decarbonizationEmissionManagement: string | File;
  drillingWellEngineering: string | File;
  esgAndSocialResponsibility: string | File;
  geologicalGeophysicalCapabilities: string | File;
  hostCommunityDevelopment: string | File;
  hsecProjectionPlan: string | File;
  logisticsSupplyChainManagement: string | File;
  productionEngineeringTechnology: string | File;
  projectManagementExecution: string | File;
  regulatoryCompliance: string | File;
  reservoirEvaluationManagement: string | File;
}

export interface TechnicalCompetenceItem {
  sn?: number;
  id: number;
  status: "ACTIVE" | "INACTIVE" | string;
  geologicalGeophysicalCapabilities: string;
  productionEngineeringTechnology: string;
  regulatoryCompliance: string;
  logisticsSupplyChainManagement: string;
  esgAndSocialResponsibility: string;
  hostCommunityDevelopment: string;
  communityAffairsSafety: string;
  decarbonizationEmissionManagement: string;
  drillingWellEngineering: string;
  hsecProjectionPlan: string;
  projectManagementExecution: string;
  reservoirEvaluationManagement: string;
}

export interface FinancialCommercialPayload {
  sn?: number;
  id?: number;
  commercialValueAssurance: string | File;
  commitmentCoveragePlan: string | File;
  financialPlan: string | File;
  financialViabilityAssurance: string | File;
  marketCapitalizationThreshold: string | File;
}
