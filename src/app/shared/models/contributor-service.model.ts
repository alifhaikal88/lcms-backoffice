import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {Contributor} from "@app/shared/models/contributor.model";
import {MilitaryService} from "@app/shared/models/military-service.enum";
import {MilitaryForce} from "@app/shared/models/military-force.enum";
import {DischargeCode} from "@app/shared/models/discharge-code.model";
import {ContributorServiceStatus} from "@app/shared/models/contributor-service-status.enum";
import {RankCode} from "@app/shared/models/rank-code.model";
import {EosCode} from "@app/shared/models/eos-code.model";

export interface ContributorService extends MetaObject {
    uuid: string;
    militaryNo: string;
    militaryForce: MilitaryForce;
    militaryService: MilitaryService;
    startDate: Date | null;
    commissionedDate: Date | null;
    endDate: Date | null;
    rankCode: RankCode;
    serviceStatus: ContributorServiceStatus;
    contributor: Contributor | null;
    // batd
    dischargeCode: DischargeCode | null;
    eosCode: EosCode | null;
    affinLoan: boolean;
    governmentDebt: boolean;
    affinLoanAmount: number;
    governmentDebtAmount: number;
    verifiedDays: number;
    unverifiedDays: number;
    // batf
    unfit:boolean;
}

export interface ContributorServiceResult {
    data: ContributorService[];
    totalSize: number;
    page: number;
}

export const initContributorServices: ContributorService[] = [];

export const initContributorService: ContributorService = {
    unfit: false,
    affinLoanAmount: 0, eosCode: undefined, governmentDebtAmount: 0,
    commissionedDate: undefined,
    rankCode: undefined,
    serviceStatus: undefined,
    affinLoan: false,
    contributor: undefined,
    dischargeCode: undefined,
    endDate: undefined,
    governmentDebt: false,
    militaryForce: undefined,
    militaryNo: "",
    militaryService: undefined,
    startDate: undefined,
    uuid: "",
    verifiedDays: 0,
    unverifiedDays: 0
};

export const initContributorServiceResult: ContributorServiceResult = {
    data: [], totalSize: 0, page: 0
};


