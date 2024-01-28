import {Pipe, PipeTransform} from '@angular/core';
import {ContributorParticipation} from "@app/shared/models/contributor-participation.enum";

@Pipe({name: 'contributorParticipationPipe'})
export class ContributorParticipationPipe implements PipeTransform {

    transform(value: ContributorParticipation): any {
        if (!value) {
            return value;
        }

        switch (ContributorParticipation[value.toString() as keyof typeof ContributorParticipation]) {
            case ContributorParticipation[ContributorParticipation.COMPULSORY] : {
                return 'Compulsory';
            }
            case ContributorParticipation[ContributorParticipation.VOLUNTARY] : {
                return 'Voluntary';
            }
            default: {

                return value;
            }
        }
    }
}
