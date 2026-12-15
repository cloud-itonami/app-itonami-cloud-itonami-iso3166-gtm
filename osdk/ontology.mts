import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-gtm under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMarketEntryOperator = defineObject({
  apiName: "MarketEntryOperator",
  displayName: "Market-Entry Operator",
  pluralDisplayName: "Market-Entry Operators",
  description: "An already-incorporated business entity (e.g. cloud-itonami-cofog, cloud-itonami-isco, cloud-itonami-unspsc) seeking to enter the Guatemalan public-procurement market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    iso3166Code: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "Procurement Registration",
  pluralDisplayName: "Procurement Registrations",
  description: "A registration record with GUATECOMPRAS or RGAE for public-procurement participation.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    registrationType: str(),
    status: str(),
    submittedAt: ts(),
    isValid: bool(),
    entityId: str(),
    draftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxComplianceRecord = defineObject({
  apiName: "TaxComplianceRecord",
  displayName: "Tax Compliance Record",
  pluralDisplayName: "Tax Compliance Records",
  description: "A SAT (Superintendencia de Administración Tributaria) solvencia fiscal or tax standing record for the operator.",
  primaryKeyPropertyApiName: "taxRecordId",
  titlePropertyApiName: "taxRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxRecordId: str(),
    solvenciaStatus: str(),
    lastVerifiedAt: ts(),
    outstandingDebts: int(),
    isCompliant: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "An independent Market-Entry Compliance Governor that evaluates proposals against five priority-ordered checks.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    checkCount: int(),
    hardViolationCount: int(),
    lastEvaluatedAt: ts(),
    autoCommitEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingDraft = defineObject({
  apiName: "FilingDraft",
  displayName: "Filing Draft",
  pluralDisplayName: "Filing Drafts",
  description: "A draft filing document prepared by the MarketEntry-LLM for submission to a regulatory body.",
  primaryKeyPropertyApiName: "draftId",
  titlePropertyApiName: "draftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    draftId: str(),
    targetAgency: str(),
    confidenceScore: dbl(),
    isApproved: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryPhase = defineObject({
  apiName: "RegulatoryPhase",
  displayName: "Regulatory Phase",
  pluralDisplayName: "Regulatory Phases",
  description: "A phase in the Guatemalan market-entry regulatory process (e.g. incorporation, tax registration, procurement prequalification).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    estimatedDurationDays: int(),
    isCompleted: bool(),
    registrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasRegistration = defineLink({
  apiName: "operatorHasRegistration",
  one: {
    object: objMarketEntryOperator,
    metadata: {
      apiName: "registrations",
      displayName: "registrations",
      pluralDisplayName: "registrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHasTaxRecord = defineLink({
  apiName: "operatorHasTaxRecord",
  one: {
    object: objMarketEntryOperator,
    metadata: {
      apiName: "taxRecords",
      displayName: "taxRecords",
      pluralDisplayName: "taxRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxComplianceRecord,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorEvaluatesFiling = defineLink({
  apiName: "governorEvaluatesFiling",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "evaluatedFilings",
      displayName: "evaluatedFilings",
      pluralDisplayName: "evaluatedFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingDraft,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkRegistrationBelongsToPhase = defineLink({
  apiName: "registrationBelongsToPhase",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryPhase,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkFilingDraftTargetsRegistration = defineLink({
  apiName: "filingDraftTargetsRegistration",
  one: {
    object: objFilingDraft,
    metadata: {
      apiName: "relatedRegistrations",
      displayName: "relatedRegistrations",
      pluralDisplayName: "relatedRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "filingDraft",
      displayName: "filingDraft",
      pluralDisplayName: "filingDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "draftId",
});

export const actionRegisterForProcurement = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "register-for-procurement",
  displayName: "Register for Procurement",
  description: "Initiate a new GUATECOMPRAS or RGAE procurement registration for the operator.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    registrationType: reqStr(),
    status: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyTaxSolvencia = defineCreateObjectAction({
  objectType: objTaxComplianceRecord,
  apiName: "verify-tax-solvencia",
  displayName: "Verify Tax Solvencia",
  description: "Trigger a SAT solvencia fiscal verification for the operator's tax compliance record.",
  status: "active",
  parameterConfiguration: {
    taxRecordId: reqStr(),
    solvenciaStatus: reqStr(),
    lastVerifiedAt: reqTs(),
    outstandingDebts: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateComplianceProposal = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "evaluate-compliance-proposal",
  displayName: "Evaluate Compliance Proposal",
  description: "Run the five-check compliance evaluation on a MarketEntry-LLM proposal.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    checkCount: reqInt(),
    hardViolationCount: reqInt(),
    lastEvaluatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftFilingDocument = defineCreateObjectAction({
  objectType: objFilingDraft,
  apiName: "draft-filing-document",
  displayName: "Draft Filing Document",
  description: "Generate a new filing draft for a regulatory agency submission.",
  status: "active",
  parameterConfiguration: {
    draftId: reqStr(),
    targetAgency: reqStr(),
    confidenceScore: reqDbl(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRegulatoryPhase = defineCreateObjectAction({
  objectType: objRegulatoryPhase,
  apiName: "advance-regulatory-phase",
  displayName: "Advance Regulatory Phase",
  description: "Mark the current regulatory phase as completed and advance to the next phase.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    estimatedDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
