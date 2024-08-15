import {
    RevisionCode,
    RevisionCodeResult,
    initRevisionCode,
    initRevisionCodeResult,
    initRevisionCodes
} from '@app/shared/models/revision-code.model';

export interface RevisionCodeState {
    revisionCodeResult: RevisionCodeResult;
    revisionCodeChoices: RevisionCode[];
    revisionCode: RevisionCode;
}

export const initState: RevisionCodeState = {
    revisionCode: initRevisionCode,
    revisionCodeChoices: initRevisionCodes,
    revisionCodeResult: initRevisionCodeResult,
};
