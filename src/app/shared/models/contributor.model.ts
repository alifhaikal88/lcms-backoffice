import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ContributorStatus} from "@app/shared/models/contributor-status.enum";
import {Religion} from "@app/shared/models/religion.enum";
import {Gender} from "@app/shared/models/gender.enum";
import {MilitaryService} from "@app/shared/models/military-service.enum";
import {MilitaryForce} from "@app/shared/models/military-force.enum";
import {Race} from "@app/shared/models/race.enum";
import {Marital} from "@app/shared/models/marital.enum";

export interface Contributor extends MetaObject {
    uuid: string | null;
    name: string;
    militaryId: string;
    nricNo: string;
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
    startServiceDate: Date | null;
    endServiceDate: Date | null;
    contributorStatus: ContributorStatus;
    militaryForce: MilitaryForce;
    militaryService: MilitaryService;
    gender: Gender;
    marital: Marital;
    race: Race;
    religion: Religion;
}

export interface ContributorResult {
    data: Contributor[];
    totalSize: number;
    page: number;
}

export const initContributors: Contributor[] = [];

export const initContributor: Contributor = {
    birthDate: undefined,
    endServiceDate: undefined,
    marital: undefined,
    militaryForce: undefined,
    militaryId: "",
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
    startServiceDate: undefined,
    uuid: "",
    militaryService: MilitaryService.TLDM,
    contributorStatus: ContributorStatus.INACTIVE,
    gender: Gender.MALE,
    religion: Religion.OTHER

};

export const initContributorResult: ContributorResult = {
    data: [], totalSize: 0, page: 0
};


