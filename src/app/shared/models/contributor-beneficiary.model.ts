import {MetaObject} from 'src/app/shared/models/meta-object.model';

export interface ContributorBeneficiary extends MetaObject {
    name: string;
    nricNo: string;
    phone: string;
    mobile: string;
    email: string;
    address1: string;
    address2: string;
    address3: string;
}

export interface ContributorBeneficiaryResult {
    data: ContributorBeneficiary[];
    totalSize: number;
    page: number;
}

export const initContributorBeneficiaries: ContributorBeneficiary[] = [];

export const initContributorBeneficiary: ContributorBeneficiary = {
    address1: "",
    address2: "",
    address3: "",
    createdDate: undefined,
    email: "",
    id: undefined,
    label: "",
    metaState: undefined,
    mobile: "",
    modifiedDate: undefined,
    name: "",
    nricNo: "",
    phone: ""

};

export const initContributorBeneficiaryResult: ContributorBeneficiaryResult = {
    data: [], totalSize: 0, page: 0
};


