import {Contributor} from "@app/shared/models/contributor.model";
import {ContributionRevisionType} from "@app/shared/models/contribution-revision-type.enum";
import {ContributionRevisionAction} from "@app/shared/models/contribution-revision-action.enum";


export interface ContributionRevisionTaskStarter {
    contributor: Contributor | null;
    revisionType: ContributionRevisionType;
    revisionAction: ContributionRevisionAction;
    contributionAmount: number;
    description: string;
}


export const initContributionRevisionTaskStarter: ContributionRevisionTaskStarter = {
    contributionAmount: 0, contributor: undefined, description: "",
    revisionType: undefined, revisionAction: undefined

};

