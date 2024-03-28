import {MetaObject} from "@app/shared/models/meta-object.model";

export interface AuthorizedModule extends MetaObject {
    code: string;
    canonicalCode: string;
    description: string;
    parent: AuthorizedModule | null;
}

export interface AuthorizedModuleResult {
    totalSize: number;
    data: AuthorizedModule[];
}

export const initAuthorizedModules: AuthorizedModule[] = [];

export const initAuthorizedModuleResult: AuthorizedModuleResult = {
    data: [], totalSize: 0
};

export const initAuthorizedModule: AuthorizedModule = {
    code: "",
    canonicalCode: "",
    description: "",
    parent: null
};
