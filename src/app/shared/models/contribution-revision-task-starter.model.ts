import {Contributor} from "@app/shared/models/contributor.model";
import {ContributionRevisionCategory} from "@app/shared/models/contribution-revision-category.enum";


export interface ContributionRevisionTaskStarter {
    contributor: Contributor | null;
    revisionCategory: ContributionRevisionCategory;
    contributionAmount:number;
    description: string;
}


export const initContributionRevisionTaskStarter: ContributionRevisionTaskStarter = {
    contributionAmount: 0, contributor: undefined, description: "", revisionCategory: undefined

};

