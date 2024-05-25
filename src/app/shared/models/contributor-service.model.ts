import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {Contributor} from "@app/shared/models/contributor.model";
import {MilitaryService} from "@app/shared/models/military-service.enum";
import {MilitaryForce} from "@app/shared/models/military-force.enum";
import {DischargeCode} from "@app/shared/models/discharge-code.model";
import {ContributorServiceStatus} from "@app/shared/models/contributor-service-status.enum";

export interface ContributorService extends MetaObject {
    uuid: string;
    militaryId: string;
    militaryForce: MilitaryForce;
    militaryService: MilitaryService;
    dischargeCode: DischargeCode | null;
    startDate: Date | null;
    endDate: Date | null;
    affinLoan: boolean;
    governmentDebt: boolean;
    serviceStatus: ContributorServiceStatus;
    contributor: Contributor | null;
}

export interface ContributorServiceResult {
    data: ContributorService[];
    totalSize: number;
    page: number;
}

export const initContributorServices: ContributorService[] = [];

export const initContributorService: ContributorService = {
    serviceStatus: undefined,
    affinLoan: false,
    contributor: undefined,
    dischargeCode: undefined,
    endDate: undefined,
    governmentDebt: false,
    militaryForce: undefined,
    militaryId: "",
    militaryService: undefined,
    startDate: undefined,
    uuid: ""
};

export const initContributorServiceResult: ContributorServiceResult = {
    data: [], totalSize: 0, page: 0
};


