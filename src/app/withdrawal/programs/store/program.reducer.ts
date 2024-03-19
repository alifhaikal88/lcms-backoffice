import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedProgramsSuccessAction,
    findProgramByIdSuccessAction,
    lookupProgramsSuccessAction
} from "@app/withdrawal/programs/store/program.action";
import {initState, ProgramState} from "@app/withdrawal/programs/store/program.state";


const reducer = createReducer(
    initState,
    on(findPagedProgramsSuccessAction, (state, result) => {
        return {...state, programResult: result};
    }),
    on(lookupProgramsSuccessAction, (state, {choices}) => {
        return {...state, programChoices: choices};
    }),
    on(findProgramByIdSuccessAction, (state, channel) => {
        return {...state, program: {...channel}};
    }),
);

export function programReducer(state: ProgramState | undefined, action: Action) {
    return reducer(state, action);
}
