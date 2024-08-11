import {Action, createReducer, on} from '@ngrx/store';
import {
    findInstructionCodeByCodeSuccessAction,
    findPagedInstructionCodesSuccessAction,
    lookupInstructionCodesSuccessAction
} from '@app/registry/instruction-codes/store/instruction-code.action';
import {InstructionCodeState, initState} from '@app/registry/instruction-codes/store/instruction-code.state';


const reducer = createReducer(
    initState,
    on(findPagedInstructionCodesSuccessAction, (state, result) => {
        return {...state, instructionCodeResult: result};
    }),
    on(lookupInstructionCodesSuccessAction, (state, {instructionCodes}) => {
        return {...state, instructionCodes};
    }),
    on(findInstructionCodeByCodeSuccessAction, (state, instructionCode) => {
        return {...state, instructionCode};
    }),
);

export function instructionCodeReducer(state: InstructionCodeState | undefined, action: Action) {
    return reducer(state, action);
}
