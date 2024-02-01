import {Module} from "./module.model";

export interface GrantedModule {
    module: Module;
    granted: boolean;
}

export interface GrantedModuleResult {
    totalSize: number;
    data: GrantedModule[];
}

export const initGrantedModuleResult: GrantedModuleResult = {
    data: [], totalSize: 0
};

export const initGrantedModules: GrantedModule[] = [];

export const initGrantedModule: GrantedModule = {
    module: null,
    granted: false,
};
