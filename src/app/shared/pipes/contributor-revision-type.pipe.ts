import {Pipe, PipeTransform} from '@angular/core';
import {ContributorRevisionType} from "@app/shared/models/contributor-revision-type.enum";

@Pipe({name: 'contributorRevisionTypePipe'})
export class ContributorRevisionTypePipe implements PipeTransform {

    transform(value: ContributorRevisionType): any {
        if (!value) {
            return value;
        }

        switch (ContributorRevisionType[value.toString() as keyof typeof ContributorRevisionType]) {
            case ContributorRevisionType[ContributorRevisionType.OPEN_TO_DORMANT] : {
                return 'OPEN -> DORMANT';
            }
            case ContributorRevisionType[ContributorRevisionType.OPEN_TO_STOP] : {
                return 'OPEN -> STOP';
            }
            case ContributorRevisionType[ContributorRevisionType.DORMANT_TO_OPEN] : {
                return 'DORMANT -> OPEN';
            }
            case ContributorRevisionType[ContributorRevisionType.DORMANT_TO_STOP] : {
                return 'DORMANT -> STOP';
            }
            default: {
                return 'N/A';
                return value;
            }
        }
    }
}
