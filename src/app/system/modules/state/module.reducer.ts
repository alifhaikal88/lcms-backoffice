import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedModulesSuccessAction,
    findModuleByCodeSuccessAction,
    findModulesSuccessAction
} from '@app/system/modules/state/module.action';
import {initState, ModuleState} from '@app/system/modules/state/module.state';


const reducer = createReducer(
    initState,
    on(findPagedModulesSuccessAction, (state, result) => {
        return {...state, moduleResult: result};
    }),
    on(findModuleByCodeSuccessAction, (state, module) => {
        return {...state, module};
    }),
    on(findModulesSuccessAction, (state, {modules}) => {
        return {...state, modules};
    }),
);

export function moduleReducer(state: ModuleState | undefined, action: Action) {
    return reducer(state, action);
}
