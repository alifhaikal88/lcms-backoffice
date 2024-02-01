import {Action, createReducer, on} from "@ngrx/store";
import {findGrantedModulesSuccessAction} from "@app/system/grant-modules/state/granted-module.action";
import {GrantedModuleState, initState} from "@app/system/grant-modules/state/granted-module.state";


const reducer = createReducer(
    initState,
    on(findGrantedModulesSuccessAction, (state, {grantedModules}) => {
        return {...state, grantedModules: grantedModules};
    }),
);

export function grantedModuleReducer(state: GrantedModuleState | undefined, action: Action) {
    return reducer(state, action);
}
