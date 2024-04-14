import {MetaObject} from "@app/shared/models/meta-object.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface ContributionRevisionTracker extends MetaObject {
    uuid: string;
    revisionNo: string;
    requestedDate: Date;
    processingDate: Date;
    approvedDate: Date;
    account: ContributorAccount;
}

export interface ContributionRevisionTrackerResult {
    totalSize: number;
    data: ContributionRevisionTracker[];
}

export const initContributionRevisionTracker: ContributionRevisionTracker = {
    account: undefined,
    uuid: "",
    approvedDate: undefined,
    processingDate: undefined,
    requestedDate: undefined,
    revisionNo: ""
};

export const initContributionRevisionTrackers: ContributionRevisionTracker[] = [];
