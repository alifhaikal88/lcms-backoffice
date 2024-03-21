import {
    Partner,
    PartnerResult,
    initPartner,
    initPartnerResult,
    initPartners
} from '@app/shared/models/partner.model';
export interface PartnerState {
    partnerResult: PartnerResult;
    partner: Partner;
    partnerChoices: Partner[];
}

export const initState: PartnerState = {
    partnerResult: initPartnerResult,
    partner: initPartner,
    partnerChoices: initPartners, // lookup
};
