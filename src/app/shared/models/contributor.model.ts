import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ContributorStatus} from "@app/shared/models/contributor-status.enum";
import {Nationality} from "@app/shared/models/nationality.enum";
import {Religion} from "@app/shared/models/religion.enum";
import {Gender} from "@app/shared/models/gender.enum";
import {ContributorBranch} from "@app/shared/models/contributor-branch.enum";
import {ContributorParticipation} from "@app/shared/models/contributor-participation.enum";

export interface Contributor extends MetaObject {
    uuid: string;
    name: string;
    contributorNo: string;
    armyNo: string;
    nricNo: string;
    phone: string;
    mobile: string;
    email: string;
    address1: string;
    address2: string;
    address3: string;
    birthDate: Date | null;
    hiredDate: Date | null;
    terminatedDate: Date | null;
    contributorStatus: ContributorStatus;
    contributorBranch: ContributorBranch;
    contributorParticipation: ContributorParticipation;
    gender: Gender;
    religion: Religion;
    nationality: Nationality;
}

export interface ContributorResult {
    data: Contributor[];
    totalSize: number;
    page: number;
}

export const initContributors: Contributor[] = [];

export const initContributor: Contributor = {
    id: 0,
    uuid: "",
    name: "",
    address1: "",
    address2: "",
    address3: "",
    contributorNo: "",
    createdDate: undefined,
    email: "",
    armyNo: "",
    label: "",
    metaState: undefined,
    mobile: "",
    modifiedDate: undefined,
    nricNo: "",
    phone: "",
    birthDate: null,
    hiredDate: null,
    terminatedDate: null,
    contributorBranch: ContributorBranch.NAVY,
    contributorStatus: ContributorStatus.INACTIVE,
    contributorParticipation: ContributorParticipation.COMPULSORY,
    gender: Gender.MALE,
    nationality: Nationality.RESIDENT,
    religion: Religion.OTHER

};

export const initContributorResult: ContributorResult = {
    data: [], totalSize: 0, page: 0
};


