import {initPartner, initPartnerResult, initPartners, Partner, PartnerResult} from '@app/shared/models/partner.model';
import {
    initPartnerStatementResult,
    PartnerStatementResult
} from "@app/shared/models/partner-statement.model";

export interface PartnerState {
    partnerResult: PartnerResult;
    partner: Partner;
    partnerChoices: Partner[];
    partnerStatementResult: PartnerStatementResult
}

export const initState: PartnerState = {
    partnerResult: initPartnerResult,
    partner: initPartner,
    partnerChoices: initPartners, // lookup
    partnerStatementResult: initPartnerStatementResult,
};
