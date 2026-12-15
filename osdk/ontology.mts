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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-pi under ADR-2608130100 and ADR-0093.",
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

export const objPaymentAccount = defineObject({
  apiName: "PaymentAccount",
  displayName: "Payment Account",
  pluralDisplayName: "Payment Accounts",
  description: "A payment account held or serviced by the institution, identified by IBAN or internal reference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iban: str(),
    accountType: str(),
    currencyCode: str(),
    openedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaymentTransaction = defineObject({
  apiName: "PaymentTransaction",
  displayName: "Payment Transaction",
  pluralDisplayName: "Payment Transactions",
  description: "A single payment execution event (credit transfer, direct debit, card payment) initiated through the institution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionId: str(),
    amount: dbl(),
    currencyCode: str(),
    initiatedAt: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAmlKycCase = defineObject({
  apiName: "AmlKycCase",
  displayName: "AML/KYC Case",
  pluralDisplayName: "AML/KYC Cases",
  description: "An anti-money-laundering or know-your-customer case opened for a customer or transaction requiring enhanced due diligence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseNumber: str(),
    riskLevel: str(),
    openedAt: ts(),
    isResolved: bool(),
    evidenceChecklist: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryLicense = defineObject({
  apiName: "RegulatoryLicense",
  displayName: "Regulatory License",
  pluralDisplayName: "Regulatory Licenses",
  description: "A PSD2 Annex I license or authorization held by the institution (money remittance, PIS, AIS).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseType: str(),
    issuingAuthority: str(),
    validFrom: ts(),
    validUntil: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "A governance directive issued by the PIGovernor to constrain or guide PaymentOps-LLM operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveCode: str(),
    severity: str(),
    issuedAt: ts(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorSession = defineObject({
  apiName: "OperatorSession",
  displayName: "Operator Session",
  pluralDisplayName: "Operator Sessions",
  description: "A logged-in session of a licensed operator interacting with the PaymentOps-LLM console.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    startedAt: ts(),
    lastActiveAt: ts(),
    sessionDurationSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAccountHasTransactions = defineLink({
  apiName: "accountHasTransactions",
  one: {
    object: objPaymentAccount,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentTransaction,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTransactionTriggersAmlCase = defineLink({
  apiName: "transactionTriggersAmlCase",
  one: {
    object: objPaymentTransaction,
    metadata: {
      apiName: "amlCases",
      displayName: "amlCases",
      pluralDisplayName: "amlCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAmlKycCase,
    metadata: {
      apiName: "triggeringTransaction",
      displayName: "triggeringTransaction",
      pluralDisplayName: "triggeringTransaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLicenseCoversAccount = defineLink({
  apiName: "licenseCoversAccount",
  one: {
    object: objRegulatoryLicense,
    metadata: {
      apiName: "coveredAccounts",
      displayName: "coveredAccounts",
      pluralDisplayName: "coveredAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentAccount,
    metadata: {
      apiName: "governingLicense",
      displayName: "governingLicense",
      pluralDisplayName: "governingLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorIssuesDirective = defineLink({
  apiName: "governorIssuesDirective",
  one: {
    object: objRegulatoryLicense,
    metadata: {
      apiName: "directives",
      displayName: "directives",
      pluralDisplayName: "directives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDirective,
    metadata: {
      apiName: "governingLicense",
      displayName: "governingLicense",
      pluralDisplayName: "governingLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorAccessesSession = defineLink({
  apiName: "operatorAccessesSession",
  one: {
    object: objOperatorSession,
    metadata: {
      apiName: "reviewedCases",
      displayName: "reviewedCases",
      pluralDisplayName: "reviewedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAmlKycCase,
    metadata: {
      apiName: "accessingSession",
      displayName: "accessingSession",
      pluralDisplayName: "accessingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenPaymentAccount = defineCreateObjectAction({
  objectType: objPaymentAccount,
  apiName: "open-payment-account",
  displayName: "Open Payment Account",
  description: "Opens a new payment account record with IBAN validation and initial KYC screening.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iban: reqStr(),
    accountType: reqStr(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettlePaymentTransaction = defineCreateObjectAction({
  objectType: objPaymentTransaction,
  apiName: "settle-payment-transaction",
  displayName: "Settle Payment Transaction",
  description: "Marks a payment transaction as settled after successful clearing and reconciliation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionId: reqStr(),
    amount: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateAmlCase = defineCreateObjectAction({
  objectType: objAmlKycCase,
  apiName: "escalate-aml-case",
  displayName: "Escalate AML/KYC Case",
  description: "Escalates an AML/KYC case to a higher risk level and notifies the compliance officer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseNumber: reqStr(),
    riskLevel: reqStr(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewRegulatoryLicense = defineCreateObjectAction({
  objectType: objRegulatoryLicense,
  apiName: "renew-regulatory-license",
  displayName: "Renew Regulatory License",
  description: "Extends the validity period of a regulatory license and triggers re-verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseType: reqStr(),
    issuingAuthority: reqStr(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernorDirective = defineCreateObjectAction({
  objectType: objGovernorDirective,
  apiName: "enforce-governor-directive",
  displayName: "Enforce Governor Directive",
  description: "Activates enforcement of a governor directive against PaymentOps-LLM operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveCode: reqStr(),
    severity: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseOperatorSession = defineCreateObjectAction({
  objectType: objOperatorSession,
  apiName: "close-operator-session",
  displayName: "Close Operator Session",
  description: "Terminates an operator session and records the final activity timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorId: reqStr(),
    startedAt: reqTs(),
    lastActiveAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
