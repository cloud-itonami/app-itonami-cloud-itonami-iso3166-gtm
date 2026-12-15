export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-gtm" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.guatemalamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Gtm" as const;
export const ONTOLOGY_DISPLAY_NAME = "Guatemala Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Guatemalan public-procurement registration (GUATECOMPRAS/RGAE), tax and commercial registration (SAT/Registro Mercantil), and compliance governance for independent market-entry" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/guatemala-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryOperator": "entityId",
  "ProcurementRegistration": "registrationId",
  "TaxComplianceRecord": "taxRecordId",
  "ComplianceGovernor": "governorId",
  "FilingDraft": "draftId",
  "RegulatoryPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "register-for-procurement": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "registrationId"
  },
  "verify-tax-solvencia": {
    "objectType": "TaxComplianceRecord",
    "primaryKey": "taxRecordId"
  },
  "evaluate-compliance-proposal": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "draft-filing-document": {
    "objectType": "FilingDraft",
    "primaryKey": "draftId"
  },
  "advance-regulatory-phase": {
    "objectType": "RegulatoryPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
