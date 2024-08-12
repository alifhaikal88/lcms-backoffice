import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {ContributorAccountStatus} from "@app/shared/models/contributor-account-status.enum";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccountType} from "@app/shared/models/contributor-account-type.enum";
import {RankCode} from "@app/shared/models/rank-code.model";
import {MilitaryServiceExtension} from "@app/shared/models/military-service-extension.enum";
import {ContributorService} from "@app/shared/models/contributor-service.model";
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";
import {ContributionInstruction} from "@app/shared/models/contribution-instruction.model";

export interface ContributorAccount extends MetaObject {
    uuid: string | null;
    accountNo: string;
    militaryNo: string;
    accountType: ContributorAccountType;
    accountStatus: ContributorAccountStatus;
    contributionAmount: number;
    additionalAmount: number;
    lastContributionDate: Date | null;
    startDate: Date | null;
    dormantDate: Date | null;
    endDate: Date | null;
    contributor: Contributor | null;
    service: ContributorService | null
    rankCode: RankCode;
    serviceExtension: MilitaryServiceExtension;

    // transient
    currentMonthlyInstruction: ContributionInstruction;
    currentTcaInstruction: ContributionInstruction;
    currentVoluntaryInstruction: ContributionInstruction;

    // transient
    currentOpeningBalance: number;
    currentBalance: number;
    currentT1Balance: number;
    currentT2Balance: number;
    currentTGBalance: number;
    currentTcaBalance: number;

    // preeligibilities
    hajjWithdrawalPreeligibility: Preeligibity;
    educationWithdrawalPreeligibility: Preeligibity;
    housingWithdrawalPreeligibility: Preeligibity;
    fiftyWithdrawalPreeligibility: Preeligibity;
    voluntaryWithdrawalPreeligibility: Preeligibity;
}

export interface Preeligibity {
    allowed: boolean;
    reasons: string[];

}

export interface ContributorAccountResult {
    data: ContributorAccount[];
    totalSize: number;
    page: number;
}

export const initContributorAccounts: ContributorAccount[] = [];

export const initContributorAccount: ContributorAccount = {
    currentMonthlyInstruction: undefined, currentTcaInstruction: undefined, currentVoluntaryInstruction: undefined,
    additionalAmount: 0, contributionAmount: 0,
    currentTcaBalance: 0,
    lastContributionDate: undefined,
    currentT1Balance: 0, currentT2Balance: 0, currentTGBalance: 0,
    service: undefined,
    educationWithdrawalPreeligibility: null,
    fiftyWithdrawalPreeligibility: null,
    hajjWithdrawalPreeligibility: null,
    housingWithdrawalPreeligibility: null,
    voluntaryWithdrawalPreeligibility: null,
    dormantDate: undefined,
    currentBalance: 0,
    currentOpeningBalance: 0,
    rankCode: undefined,
    serviceExtension: undefined,
    accountType: undefined,
    accountNo: "",
    accountStatus: undefined,
    militaryNo: "",
    contributor: undefined,
    createdDate: undefined,
    endDate: undefined,
    id: null,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    startDate: undefined,
    uuid: null
};

export const initContributorAccountResult: ContributorAccountResult = {
    data: [], totalSize: 0, page: 0
};


