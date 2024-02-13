import {Pipe, PipeTransform} from '@angular/core';
import {ContributorRevisionType} from "@app/shared/models/contributor-revision-type.enum";

@Pipe({name: 'contributorRevisionTypePipe'})
export class ContributorRevisionTypePipe implements PipeTransform {

    transform(value: ContributorRevisionType): any {
        if (!value) {
            return value;
        }

        switch (ContributorRevisionType[value.toString() as keyof typeof ContributorRevisionType]) {
            case ContributorRevisionType[ContributorRevisionType.DORMANT] : {
                return 'DORMANT';
            }
            case ContributorRevisionType[ContributorRevisionType.REACTIVATE] : {
                return 'REACTIVATE';
            }
            default: {

                return value;
            }
        }
    }
}
