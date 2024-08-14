import {
    ContributionInstruction,
    ContributionInstructionResult,
    initContributionInstruction,
    initContributionInstructionResult,
} from "@app/shared/models/contribution-instruction.model";

export interface ContributionInstructionState {
    contributionInstructionResult: ContributionInstructionResult;
    contributionInstruction: ContributionInstruction;
}

export const initState: ContributionInstructionState = {
    contributionInstructionResult: initContributionInstructionResult,
    contributionInstruction: initContributionInstruction,
};
