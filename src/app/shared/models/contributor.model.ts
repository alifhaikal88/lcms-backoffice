import {MetaObject} from 'src/app/shared/models/meta-object.model';

export interface Contributor extends MetaObject {
    name:string;
    contributorNo:string;
    identityNo:string;
    nricNo:string;
    phone:string;
    mobile:string;
    email:string;
    address1:string;
    address2:string;
    address3:string;
    birthDate: Date | null;
    hiredDate: Date | null;
    terminatedDate: Date | null;
    basicSalary: number;
}

export interface ContributorResult {
    data: Contributor[];
    totalSize: number;
    page: number;
}

export const initContributorsState: Contributor[] = [];

export const initContributorState: Contributor = {
    id: 0,
    address1: "",
    address2: "",
    address3: "",
    contributorNo: "",
    createdDate: undefined,
    email: "",
    identityNo: "",
    label: "",
    metaState: undefined,
    mobile: "",
    modifiedDate: undefined,
    name: "",
    nricNo: "",
    phone: "",
    birthDate: null,
    hiredDate: null,
    terminatedDate: null,
    basicSalary: 0
};

export const initContributorResultState: ContributorResult = {
    data: [], totalSize: 0, page: 0
};


