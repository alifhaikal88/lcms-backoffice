import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {
    ContributionInstruction,
    ContributionInstructionResult
} from "@app/shared/models/contribution-instruction.model";

export const FIND_PAGED_CONTRIBUTION_INSTRUCTIONS = '[ContributionInstruction] Find Paged ContributionInstructions';
export const FIND_PAGED_CONTRIBUTION_INSTRUCTIONS_SUCCESS = '[ContributionInstruction] Find Paged ContributionInstructions Success';
export const FIND_PAGED_CONTRIBUTION_INSTRUCTIONS_ERROR = '[ContributionInstruction] Find Paged ContributionInstructions Error';
export const FIND_CONTRIBUTION_INSTRUCTION_BY_ID = '[ContributionInstruction] Find ContributionInstruction By Id ';
export const FIND_CONTRIBUTION_INSTRUCTION_BY_ID_SUCCESS = '[ContributionInstruction] Find ContributionInstruction By Id Success';
export const FIND_CONTRIBUTION_INSTRUCTION_BY_ID_ERROR = '[ContributionInstruction] Find ContributionInstruction By Id Error';
// business


// navigate
export const NAVIGATE_TO_CONTRIBUTION_INSTRUCTION = '[ContributionInstruction] Navigate to ContributionInstruction';
export const NAVIGATE_TO_CONTRIBUTION_INSTRUCTIONS = '[ContributionInstruction] Navigate to ContributionInstruction';

export const findPagedContributionInstructionsAction = createAction(
    FIND_PAGED_CONTRIBUTION_INSTRUCTIONS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedContributionInstructionsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTION_INSTRUCTIONS_SUCCESS,
    props<ContributionInstructionResult>());

export const findPagedContributionInstructionsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTION_INSTRUCTIONS_ERROR,
    props<ApplicationError>());

export const findContributionInstructionByIdAction = createAction(
    FIND_CONTRIBUTION_INSTRUCTION_BY_ID,
    props<{ id: number }>());

export const findContributionInstructionByIdSuccessAction = createAction(
    FIND_CONTRIBUTION_INSTRUCTION_BY_ID_SUCCESS,
    props<ContributionInstruction>());

export const findContributionInstructionByIdErrorAction = createAction(
    FIND_CONTRIBUTION_INSTRUCTION_BY_ID_ERROR,
    props<ApplicationError>());


// related


// navigate
export const navigateToContributionInstructionAction = createAction(
    NAVIGATE_TO_CONTRIBUTION_INSTRUCTION,
    props<{ id: number }>());

export const navigateToContributionInstructionsAction = createAction(
    NAVIGATE_TO_CONTRIBUTION_INSTRUCTIONS);
