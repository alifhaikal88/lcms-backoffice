import {
    EscalationCode,
    EscalationCodeResult,
    initEscalationCode,
    initEscalationCodeResult,
    initEscalationCodes
} from '@app/shared/models/escalation-code.model';

export interface EscalationCodeState {
    escalationCodeResult: EscalationCodeResult;
    escalationCodeChoices: EscalationCode[];
    escalationCode: EscalationCode;
}

export const initState: EscalationCodeState = {
    escalationCode: initEscalationCode,
    escalationCodeChoices: initEscalationCodes,
    escalationCodeResult: initEscalationCodeResult,
};
