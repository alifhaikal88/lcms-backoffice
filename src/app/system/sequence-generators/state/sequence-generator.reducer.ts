import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedSequenceGeneratorsSuccessAction,
    findSequenceGeneratorByCodeSuccessAction,
    findSequenceGeneratorsSuccessAction
} from '@app/system/sequence-generators/state/sequence-generator.action';
import {initState, SequenceGeneratorState} from '@app/system/sequence-generators/state/sequence-generator.state';


const reducer = createReducer(
    initState,
    on(findPagedSequenceGeneratorsSuccessAction, (state, result) => {
        return {...state, sequenceGeneratorResult: result};
    }),
    on(findSequenceGeneratorByCodeSuccessAction, (state, sequenceGenerator) => {
        return {...state, sequenceGenerator};
    }),
    on(findSequenceGeneratorsSuccessAction, (state, {sequenceGenerators}) => {
        return {...state, sequenceGenerators};
    }),
);

export function sequenceGeneratorReducer(state: SequenceGeneratorState | undefined, action: Action) {
    return reducer(state, action);
}
