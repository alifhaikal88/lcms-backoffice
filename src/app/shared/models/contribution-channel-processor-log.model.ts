import {MetaObject} from "@app/shared/models/meta-object.model";
import {Contribution} from "@app/shared/models/contribution.model";

export interface ContributionChannelProcessorLog extends MetaObject {
    description: string;
    contribution: Contribution | null;
}

export interface ContributionChannelProcessorLogResult {
    data: ContributionChannelProcessorLog[],
    totalSize: number
}

export const initContributionChannelProcessorLogResult: ContributionChannelProcessorLogResult = {
    data: [], totalSize: 0
};
export const initContributionChannelProcessorLogs: ContributionChannelProcessorLog[] = [];

export const initContributionChannelProcessorLog: ContributionChannelProcessorLog = {
    contribution: undefined,
    createdDate: undefined,
    description: "",
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined
};
