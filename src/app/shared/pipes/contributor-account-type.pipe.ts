import {Pipe, PipeTransform} from '@angular/core';
import {ContributorAccountType} from "@app/shared/models/contributor-account-type.enum";

@Pipe({name: 'contributorAccountTypePipe'})
export class ContributorAccountTypePipe implements PipeTransform {

    transform(value: ContributorAccountType): any {
        if (!value) {
            return value;
        }

        switch (ContributorAccountType[value.toString() as keyof typeof ContributorAccountType]) {
            case ContributorAccountType[ContributorAccountType.COMPULSORY] : {
                return 'Compulsory';
            }
            case ContributorAccountType[ContributorAccountType.VOLUNTARY] : {
                return 'Voluntary';
            }
            default: {

                return value;
            }
        }
    }
}
