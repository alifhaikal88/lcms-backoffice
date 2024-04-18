import {Action, createReducer, on} from '@ngrx/store';
import {
    findRetirementRegulationByCodeSuccessAction,
    findPagedRetirementRegulationsSuccessAction,
    lookupRetirementRegulationsSuccessAction
} from '@app/withdrawal/retirement-regulations/store/retirement-regulation.action';
import {RetirementRegulationState, initState} from '@app/withdrawal/retirement-regulations/store/retirement-regulation.state';


const reducer = createReducer(
    initState,
    on(findPagedRetirementRegulationsSuccessAction, (state, result) => {
        return {...state, RetirementRegulationResult: result};
    }),
    on(findRetirementRegulationByCodeSuccessAction, (state, RetirementRegulation) => {
        return {...state, RetirementRegulation};
    }),
    on(lookupRetirementRegulationsSuccessAction, (state, {choices}) => {
        return {...state, RetirementRegulationChoices: choices};
    }),
);

export function retirementRegulationReducer(state: RetirementRegulationState | undefined, action: Action) {
    return reducer(state, action);
}
