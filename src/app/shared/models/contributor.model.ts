import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ContributorStatus} from "@app/shared/models/contributor-status.enum";
import {Religion} from "@app/shared/models/religion.enum";
import {Gender} from "@app/shared/models/gender.enum";
import {Race} from "@app/shared/models/race.enum";
import {Marital} from "@app/shared/models/marital.enum";
import {ContributorService} from "@app/shared/models/contributor-service.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {BankruptcyStatus} from "@app/shared/models/bankruptcy-status.enum";

export interface Contributor extends MetaObject {
    uuid: string | null;
    name: string;
    militaryNo: string;
    nricNo: string;
    icNo: string;
    officialPhone: string;
    officialMobile: string;
    officialEmail: string;
    officialAddress1: string;
    officialAddress2: string;
    officialAddress3: string;
    personalPhone: string;
    personalMobile: string;
    personalEmail: string;
    personalAddress1: string;
    personalAddress2: string;
    personalAddress3: string;
    birthDate: Date | null;
    registeredDate: Date | null;
    gender: Gender;
    marital: Marital;
    race: Race;
    religion: Religion;
    currentService: ContributorService;
    currentAccount: ContributorAccount;
    contributorStatus: ContributorStatus;
    // bankruptcy
    bankruptcyStatus: BankruptcyStatus,
    bankruptcyDeclaredDate: Date;
    bankruptcyDischargedDate: Date;
}

export interface ContributorResult {
    data: Contributor[];
    totalSize: number;
    page: number;
}

export const initContributors: Contributor[] = [];

export const initContributor: Contributor = {
    bankruptcyDeclaredDate: undefined,
    bankruptcyDischargedDate: undefined, bankruptcyStatus: undefined,
    icNo: "",
    currentAccount: undefined, currentService: undefined,
    registeredDate: undefined,
    birthDate: undefined,
    marital: undefined,
    militaryNo: "",
    name: "",
    nricNo: "",
    officialAddress1: "",
    officialAddress2: "",
    officialAddress3: "",
    officialEmail: "",
    officialMobile: "",
    officialPhone: "",
    personalAddress1: "",
    personalAddress2: "",
    personalAddress3: "",
    personalEmail: "",
    personalMobile: "",
    personalPhone: "",
    race: undefined,
    uuid: "",
    contributorStatus: ContributorStatus.INACTIVE,
    gender: Gender.MALE,
    religion: Religion.OTHER

};

export const initContributorResult: ContributorResult = {
    data: [], totalSize: 0, page: 0
};


