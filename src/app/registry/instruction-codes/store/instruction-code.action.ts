import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {InstructionCode, InstructionCodeResult} from '@app/shared/models/instruction-code.model';

export const FIND_PAGED_INSTRUCTION_CODES = '[InstructionCode] Find Paged Instruction Codes';
export const FIND_PAGED_INSTRUCTION_CODES_SUCCESS = '[InstructionCode] Find Paged Instruction Codes Success';
export const FIND_PAGED_INSTRUCTION_CODES_ERROR = '[InstructionCode] Find Paged Instruction Codes Error';
export const LOOKUP_INSTRUCTION_CODES = '[InstructionCode] Lookup Instruction Codes';
export const LOOKUP_INSTRUCTION_CODES_SUCCESS = '[InstructionCode] Lookup Instruction Codes Success';
export const LOOKUP_INSTRUCTION_CODES_ERROR = '[InstructionCode] Lookup Instruction Codes Error';
export const FIND_INSTRUCTION_CODE_BY_CODE = '[InstructionCode] Find Instruction Code By Code';
export const FIND_INSTRUCTION_CODE_BY_CODE_SUCCESS = '[InstructionCode] Find Instruction Code By Code Success';
export const FIND_INSTRUCTION_CODE_BY_CODE_ERROR = '[InstructionCode] Find Instruction Code By Code Error';
export const SAVE_INSTRUCTION_CODE = '[InstructionCode] Save Instruction Code';
export const SAVE_INSTRUCTION_CODE_SUCCESS = '[InstructionCode] Save Instruction Code Success';
export const SAVE_INSTRUCTION_CODE_ERROR = '[InstructionCode] Save Instruction Code Error';
export const UPDATE_INSTRUCTION_CODE = '[InstructionCode] Update Instruction Code';
export const UPDATE_INSTRUCTION_CODE_SUCCESS = '[InstructionCode] Update Instruction Code Success';
export const UPDATE_INSTRUCTION_CODE_ERROR = '[InstructionCode] Update Instruction Code Error';
export const REMOVE_INSTRUCTION_CODE = '[InstructionCode] Remove Instruction Code';
export const REMOVE_INSTRUCTION_CODE_SUCCESS = '[InstructionCode] Remove Instruction Code Success';
export const REMOVE_INSTRUCTION_CODE_ERROR = '[InstructionCode] Remove Instruction Code Error';


export const findPagedInstructionCodesAction = createAction(
    FIND_PAGED_INSTRUCTION_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedInstructionCodesSuccessAction = createAction(
    FIND_PAGED_INSTRUCTION_CODES_SUCCESS,
    props<InstructionCodeResult>());

export const findPagedInstructionCodesErrorAction = createAction(
    FIND_PAGED_INSTRUCTION_CODES_ERROR,
    props<ApplicationError>());


export const lookupInstructionCodesAction = createAction(
    LOOKUP_INSTRUCTION_CODES,
    props<{ filter: string }>());

export const lookupInstructionCodesSuccessAction = createAction(
    LOOKUP_INSTRUCTION_CODES_SUCCESS,
    props<{ instructionCodes: InstructionCode[] }>());

export const lookupInstructionCodesErrorAction = createAction(
    LOOKUP_INSTRUCTION_CODES_ERROR,
    props<ApplicationError>());

export const findInstructionCodeByCodeAction = createAction(
    FIND_INSTRUCTION_CODE_BY_CODE,
    props<{ id: number }>());

export const findInstructionCodeByCodeSuccessAction = createAction(
    FIND_INSTRUCTION_CODE_BY_CODE_SUCCESS,
    props<InstructionCode>());

export const findInstructionCodeByCodeErrorAction = createAction(
    FIND_INSTRUCTION_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveInstructionCodeAction = createAction(
    SAVE_INSTRUCTION_CODE,
    props<InstructionCode>());

export const saveInstructionCodeSuccessAction = createAction(
    SAVE_INSTRUCTION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveInstructionCodeErrorAction = createAction(
    SAVE_INSTRUCTION_CODE_ERROR,
    props<ApplicationError>());

export const updateInstructionCodeAction = createAction(
    UPDATE_INSTRUCTION_CODE,
    props<InstructionCode>());

export const updateInstructionCodeSuccessAction = createAction(
    UPDATE_INSTRUCTION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateInstructionCodeErrorAction = createAction(
    UPDATE_INSTRUCTION_CODE_ERROR,
    props<ApplicationError>());

export const removeInstructionCodeAction = createAction(
    REMOVE_INSTRUCTION_CODE,
    props<InstructionCode>());

export const removeInstructionCodeSuccessAction = createAction(
    REMOVE_INSTRUCTION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeInstructionCodeErrorAction = createAction(
    REMOVE_INSTRUCTION_CODE_ERROR,
    props<ApplicationError>());

