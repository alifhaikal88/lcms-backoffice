

export interface ContributorRevisionTaskStarter {
    month: number;
    year: number;
    description: string;
}


export const initContributionRevisionTaskStarter: ContributorRevisionTaskStarter = {
    description: "", month: 0, year: 0
};

