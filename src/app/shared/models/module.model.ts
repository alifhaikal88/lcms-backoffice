import {MetaObject} from "@app/shared/models/meta-object.model";

export interface Module extends MetaObject {
    code: string;
    canonicalCode: string;
    description: string;
    parent: Module | null;
}

export interface ModuleResult {
    totalSize: number;
    data: Module[];
}

export const initModules: Module[] = [];

export const initModuleResult: ModuleResult = {
    data: [], totalSize: 0
};

export const initModule: Module = {
    code: "",
    canonicalCode: "",
    description: "",
    parent: undefined
};
