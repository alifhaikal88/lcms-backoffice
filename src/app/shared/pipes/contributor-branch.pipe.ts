import {Pipe, PipeTransform} from '@angular/core';
import {ContributorBranch} from "@app/shared/models/contributor-branch.enum";

@Pipe({name: 'contributorBranchPipe'})
export class ContributorBranchPipe implements PipeTransform {

    transform(value: ContributorBranch): any {
        if (!value) {
            return value;
        }

        switch (ContributorBranch[value.toString() as keyof typeof ContributorBranch]) {
            case ContributorBranch[ContributorBranch.ARMY] : {
                return 'Darat';
            }
            case ContributorBranch[ContributorBranch.NAVY] : {
                return 'Laut';
            }
            case ContributorBranch[ContributorBranch.AIR_FORCE] : {
                return 'Udara';
            }
            default: {

                return value;
            }
        }
    }
}
