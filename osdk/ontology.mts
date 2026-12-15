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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8730 under ADR-2608130100 and ADR-0093.",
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

export const objResidentIntake = defineObject({
  apiName: "ResidentIntake",
  displayName: "Resident Intake Record",
  pluralDisplayName: "Resident Intake Records",
  description: "A resident's initial intake record capturing personal details, health status, and eligibility for residential care placement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    residentName: str(),
    dateOfBirth: ts(),
    admissionDate: ts(),
    careLevel: str(),
    isEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "Regulatory and jurisdictional assessment record determining compliance requirements and licensing status for a care facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    licenseStatus: str(),
    assessmentDate: ts(),
    complianceScore: dbl(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarePlan = defineObject({
  apiName: "CarePlan",
  displayName: "Care Plan",
  pluralDisplayName: "Care Plans",
  description: "Individualized care plan document outlining resident-specific care activities, schedules, and goals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planTitle: str(),
    createdDate: ts(),
    reviewDate: ts(),
    careActivitiesCount: int(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidentReport = defineObject({
  apiName: "IncidentReport",
  displayName: "Incident Report",
  pluralDisplayName: "Incident Reports",
  description: "Record of an incident or event occurring within the residential care facility requiring screening and response.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentType: str(),
    occurredAt: ts(),
    severityLevel: int(),
    reportedBy: str(),
    isScreened: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidentResponse = defineObject({
  apiName: "IncidentResponse",
  displayName: "Incident Response",
  pluralDisplayName: "Incident Responses",
  description: "Response and resolution record for a screened incident, documenting actions taken and outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    responseActions: str(),
    resolvedAt: ts(),
    resolutionTimeHours: dbl(),
    followUpRequired: bool(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilityOperator = defineObject({
  apiName: "FacilityOperator",
  displayName: "Facility Operator",
  pluralDisplayName: "Facility Operators",
  description: "Licensed assisted-living facility operator entity responsible for managing residential care activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseNumber: str(),
    capacity: int(),
    currentOccupancy: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkResidentIntakeBelongsToOperator = defineLink({
  apiName: "residentIntakeBelongsToOperator",
  one: {
    object: objResidentIntake,
    metadata: {
      apiName: "residentIntakes",
      displayName: "residentIntakes",
      pluralDisplayName: "residentIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityOperator,
    metadata: {
      apiName: "facilityOperator",
      displayName: "facilityOperator",
      pluralDisplayName: "facilityOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCarePlanForResident = defineLink({
  apiName: "carePlanForResident",
  one: {
    object: objCarePlan,
    metadata: {
      apiName: "carePlans",
      displayName: "carePlans",
      pluralDisplayName: "carePlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResidentIntake,
    metadata: {
      apiName: "residentIntake",
      displayName: "residentIntake",
      pluralDisplayName: "residentIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentReportForResident = defineLink({
  apiName: "incidentReportForResident",
  one: {
    object: objIncidentReport,
    metadata: {
      apiName: "incidentReports",
      displayName: "incidentReports",
      pluralDisplayName: "incidentReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResidentIntake,
    metadata: {
      apiName: "residentIntakeRef3",
      displayName: "residentIntakeRef3",
      pluralDisplayName: "residentIntakeRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentResponseForIncident = defineLink({
  apiName: "incidentResponseForIncident",
  one: {
    object: objIncidentResponse,
    metadata: {
      apiName: "incidentResponses",
      displayName: "incidentResponses",
      pluralDisplayName: "incidentResponses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidentReport,
    metadata: {
      apiName: "incidentReport",
      displayName: "incidentReport",
      pluralDisplayName: "incidentReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionAssessmentForOperator = defineLink({
  apiName: "jurisdictionAssessmentForOperator",
  one: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "jurisdictionAssessments",
      displayName: "jurisdictionAssessments",
      pluralDisplayName: "jurisdictionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityOperator,
    metadata: {
      apiName: "facilityOperatorRef5",
      displayName: "facilityOperatorRef5",
      pluralDisplayName: "facilityOperatorRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFinalizeResidentIntake = defineCreateObjectAction({
  objectType: objResidentIntake,
  apiName: "finalize-resident-intake",
  displayName: "Finalize Resident Intake",
  description: "Completes the intake process by validating eligibility and marking the resident as admitted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    residentName: reqStr(),
    dateOfBirth: reqTs(),
    admissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCarePlan = defineCreateObjectAction({
  objectType: objCarePlan,
  apiName: "approve-care-plan",
  displayName: "Approve Care Plan",
  description: "Finalizes and approves a care plan after review by the care coordinator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTitle: reqStr(),
    createdDate: reqTs(),
    reviewDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenIncidentReport = defineCreateObjectAction({
  objectType: objIncidentReport,
  apiName: "screen-incident-report",
  displayName: "Screen Incident Report",
  description: "Performs initial screening of an incident report to determine severity and required response.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentType: reqStr(),
    occurredAt: reqTs(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveIncidentResponse = defineCreateObjectAction({
  objectType: objIncidentResponse,
  apiName: "resolve-incident-response",
  displayName: "Resolve Incident Response",
  description: "Marks an incident response as resolved and records the resolution outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    responseActions: reqStr(),
    resolvedAt: reqTs(),
    resolutionTimeHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "renew-jurisdiction-assessment",
  displayName: "Renew Jurisdiction Assessment",
  description: "Updates and renews a jurisdictional compliance assessment for a facility operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    licenseStatus: reqStr(),
    assessmentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
