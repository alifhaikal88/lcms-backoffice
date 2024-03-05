import {Pipe, PipeTransform} from '@angular/core';
import {ContributorBranch} from "@app/shared/models/contributor-branch.enum";

@Pipe({name: 'contributorBranchPipe'})
export class ContributorBranchPipe implements PipeTransform {

    transform(value: ContributorBranch): any {
        if (!value) {
            return value;
        }

        switch (ContributorBranch[value.toString() as keyof typeof ContributorBranch]) {
            case ContributorBranch[ContributorBranch.TDM] : {
                return 'TDM';
            }
            case ContributorBranch[ContributorBranch.TLDM] : {
                return 'TLDM';
            }
            case ContributorBranch[ContributorBranch.TUDM] : {
                return 'TUDM';
            }
            default: {

                return value;
            }
        }
    }
}
