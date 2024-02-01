import {GrantedModule, initGrantedModule, initGrantedModules} from "@app/shared/models/granted-module.model";

export interface GrantedModuleState {
    grantedModules: GrantedModule[];
}

export const initState: GrantedModuleState = {
    grantedModules: initGrantedModules,
};
