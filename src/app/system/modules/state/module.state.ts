import {
    initModuleResult,
    initModule,
    Module,
    ModuleResult, initModules
} from '@app/shared/models/module.model';

export interface ModuleState {
    moduleResult: ModuleResult;
    modules: Module[];
    module: Module;
}

export const initState: ModuleState = {
    module: initModule,
    modules: initModules,
    moduleResult: initModuleResult,
};

