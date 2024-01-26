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

export const initCountryCode: CountryCode = {
    id: null,
    code: "",
    description: "",
};

export const initCountryCodes: CountryCode[] = [];

export const initCountryCodeResult: CountryCodeResult = {
    data: [], totalSize: 0, page: 0
};
