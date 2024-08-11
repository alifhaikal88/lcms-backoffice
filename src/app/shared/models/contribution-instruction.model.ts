import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {ContributionRevisionAction} from "@app/shared/models/contribution-revision-action.enum";

export interface ContributionInstruction extends MetaObject {
    sourceNo: string;
    instructedAmount: number;
    instructedDate: Date | null;
    effectiveDate: Date | null;
    revisionAction: ContributionRevisionAction;
    account: ContributorAccount;
}

export interface ContributionInstructionResult {
    data: ContributionInstruction[];
    totalSize: number;
    page: number;
}

export const initContributionInstructions: ContributionInstruction[] = [];

export const initContributionInstruction: ContributionInstruction = {
    account: undefined,
    effectiveDate: undefined,
    instructedAmount: 0,
    instructedDate: undefined,
    revisionAction: undefined,
    sourceNo: ""
};

export const initContributionInstructionResult: ContributionInstructionResult = {
    data: [], totalSize: 0, page: 0
};


