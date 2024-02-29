import {MetaObject} from "@app/shared/models/meta-object.model";
import {Contribution} from "@app/shared/models/contribution.model";

export interface ContributionRejectionItem extends MetaObject {
    contribution: Contribution;
}

export interface ContributionRejectionItemResult {
    data: ContributionRejectionItem[];
    totalSize: number;
    page: number;
}

export const initContributionRejectionItem: ContributionRejectionItem = {
    contribution: undefined
};

export const initContributionRejectionItems: ContributionRejectionItem[] = [];

export const initContributionRejectionItemResult: ContributionRejectionItemResult = {
    data: [], totalSize: 0, page: 0
};
