export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-pi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-pi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.paymentinstitutionops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiPi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Payment Institution Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for a PSD2 Annex I Payment Institution covering payment accounts, transactions, AML/KYC compliance, and regulatory governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/payment-institution-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PaymentAccount": "entityId",
  "PaymentTransaction": "entityId",
  "AmlKycCase": "entityId",
  "RegulatoryLicense": "entityId",
  "GovernorDirective": "entityId",
  "OperatorSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-payment-account": {
    "objectType": "PaymentAccount",
    "primaryKey": "entityId"
  },
  "settle-payment-transaction": {
    "objectType": "PaymentTransaction",
    "primaryKey": "entityId"
  },
  "escalate-aml-case": {
    "objectType": "AmlKycCase",
    "primaryKey": "entityId"
  },
  "renew-regulatory-license": {
    "objectType": "RegulatoryLicense",
    "primaryKey": "entityId"
  },
  "enforce-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "entityId"
  },
  "close-operator-session": {
    "objectType": "OperatorSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
