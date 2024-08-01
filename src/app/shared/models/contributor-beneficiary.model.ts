import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {StateCode} from "@app/shared/models/state-code.model";
import {Relation} from "@app/shared/models/relation.enum";

export interface ContributorBeneficiary extends MetaObject {
    name: string;
    identityNo: string;
    phone: string;
    mobile: string;
    email: string;
    address1: string;
    address2: string;
    address3: string;
    postcode: string;
    stateCode: StateCode;
    relation: Relation;
    nominated: boolean;
}

export interface ContributorBeneficiaryResult {
    data: ContributorBeneficiary[];
    totalSize: number;
    page: number;
}

export const initContributorBeneficiaries: ContributorBeneficiary[] = [];

export const initContributorBeneficiary: ContributorBeneficiary = {
    nominated: false,
    relation: undefined,
    postcode: "", stateCode: undefined,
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
    identityNo: "",
    phone: ""

};

export const initContributorBeneficiaryResult: ContributorBeneficiaryResult = {
    data: [], totalSize: 0, page: 0
};


