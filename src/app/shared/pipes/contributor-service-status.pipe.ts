import {Pipe, PipeTransform} from '@angular/core';
import {ContributorServiceStatus} from "@app/shared/models/contributor-service-status.enum";

@Pipe({name: 'contributorServiceStatusPipe'})
export class ContributorServiceStatusPipe implements PipeTransform {

    transform(value: ContributorServiceStatus): any {
        if (!value) {
            return value;
        }

        switch (ContributorServiceStatus[value.toString() as keyof typeof ContributorServiceStatus]) {
            case ContributorServiceStatus[ContributorServiceStatus.ENLISTED] : {
                return 'Enlisted';
            }
            case ContributorServiceStatus[ContributorServiceStatus.COMMISSIONED] : {
                return 'Commissioned';
            }
            case ContributorServiceStatus[ContributorServiceStatus.DISCHARGED] : {
                return 'Discharge';
            }
            default: {

                return value;
            }
        }
    }
}
