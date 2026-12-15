export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8730" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-873-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.residentialeldercare8730" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8730" as const;
export const ONTOLOGY_DISPLAY_NAME = "Residential Elder Care Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8730 residential care activities covering resident intake, jurisdiction assessment, care-plan finalization, and incident-response workflows for licensed assisted-living facilit" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/residential-eldercare-8730-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResidentIntake": "entityId",
  "JurisdictionAssessment": "entityId",
  "CarePlan": "entityId",
  "IncidentReport": "entityId",
  "IncidentResponse": "entityId",
  "FacilityOperator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "finalize-resident-intake": {
    "objectType": "ResidentIntake",
    "primaryKey": "entityId"
  },
  "approve-care-plan": {
    "objectType": "CarePlan",
    "primaryKey": "entityId"
  },
  "screen-incident-report": {
    "objectType": "IncidentReport",
    "primaryKey": "entityId"
  },
  "resolve-incident-response": {
    "objectType": "IncidentResponse",
    "primaryKey": "entityId"
  },
  "renew-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
