import {MetaObject} from '@app/shared/models/meta-object.model';

export interface CountryCode extends MetaObject {
    code: string;
    description: string;
}

export interface CountryCodeResult {
    data: CountryCode[];
    totalSize: number;
    page: number;
}

export const initCountryCodeState: CountryCode = {
    id: null,
    code: "",
    description: "",
};

export const initCountryCodesState: CountryCode[] = [];

export const initCountryCodeResultState: CountryCodeResult = {
    data: [], totalSize: 0, page: 0
};
