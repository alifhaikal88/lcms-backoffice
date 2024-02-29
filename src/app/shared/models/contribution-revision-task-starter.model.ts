import {Contributor} from "@app/shared/models/contributor.model";
import {ContributionRevisionType} from "@app/shared/models/contribution-revision-type.enum";


export interface ContributionRevisionTaskStarter {
    contributor: Contributor | null;
    revisionCategory: ContributionRevisionType;
    contributionAmount:number;
    description: string;
}


export const initContributionRevisionTaskStarter: ContributionRevisionTaskStarter = {
    contributionAmount: 0, contributor: undefined, description: "", revisionCategory: undefined

};

