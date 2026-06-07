/**
 * Zentrale Export-Datei für alle Enums
 */
export {
    FraudCategory,
    FraudCategoryLabels,
    FraudCategoryIcons,
    FraudCategoryColors,
    REPORTABLE_CATEGORIES,
    FILTERABLE_CATEGORIES,
} from './FraudCategory';

export {
    FRAUD_ISSUE_TAGS,
    getTagLabel,
    getTagColor,
} from './FraudIssueTags';
export type { FraudIssueTagId } from './FraudIssueTags';

export {
    RiskLevel,
    RiskLevelLabels,
    RiskLevelColors
} from './RiskLevel';

export {
    TaxiStatus,
    TaxiStatusLabels,
    TaxiStatusColors,
    calculateTaxiStatus
} from './TaxiStatus';

export {
    LegalCategory,
    LegalCategoryLabels,
    LegalCategoryColors
} from './LegalCategory';
