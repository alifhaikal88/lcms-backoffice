import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {StateCode} from "@app/shared/models/state-code.model";
import {Relation} from "@app/shared/models/relation.enum";

export interface DeathWithdrawalBeneficiary extends MetaObject {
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
    percentage: number;
    claimed: boolean;
}

export interface DeathWithdrawalBeneficiaryResult {
    data: DeathWithdrawalBeneficiary[];
    totalSize: number;
    page: number;
}

export const initDeathWithdrawalBeneficiaries: DeathWithdrawalBeneficiary[] = [];

export const initDeathWithdrawalBeneficiary: DeathWithdrawalBeneficiary = {
    claimed: false,
    percentage: 0,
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

export const initDeathWithdrawalBeneficiaryResult: DeathWithdrawalBeneficiaryResult = {
    data: [], totalSize: 0, page: 0
};


