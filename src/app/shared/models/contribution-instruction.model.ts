import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {ContributionInstructionType} from "@app/shared/models/contribution-instruction-type.enum";
import {ContributionInstructionAction} from "@app/shared/models/contribution-instruction-action.enum";

export interface ContributionInstruction extends MetaObject {
    sourceNo: string;
    instructedAmount: number;
    instructedDate: Date | null;
    effectiveDate: Date | null;
    instructionType: ContributionInstructionType;
    instructionAction: ContributionInstructionAction;
    account: ContributorAccount;
}

export interface ContributionInstructionResult {
    data: ContributionInstruction[];
    totalSize: number;
    page: number;
}

export const initContributionInstructions: ContributionInstruction[] = [];

export const initContributionInstruction: ContributionInstruction = {
    instructionAction: undefined, instructionType: undefined,
    account: undefined,
    effectiveDate: undefined,
    instructedAmount: 0,
    instructedDate: undefined,
    sourceNo: ""
};

export const initContributionInstructionResult: ContributionInstructionResult = {
    data: [], totalSize: 0, page: 0
};


