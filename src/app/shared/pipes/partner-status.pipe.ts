import {Pipe, PipeTransform} from '@angular/core';
import {PartnerStatus} from "@app/shared/models/partner-status.enum";

@Pipe({name: 'partnerStatusPipe'})
export class PartnerStatusPipe implements PipeTransform {

    transform(value: PartnerStatus): any {
        if (!value) {
            return value;
        }

        switch (PartnerStatus[value.toString() as keyof typeof PartnerStatus]) {
            case PartnerStatus[PartnerStatus.INACTIVE] : {
                return 'Inactive';
            }
            case PartnerStatus[PartnerStatus.ACTIVE] : {
                return 'Active';
            }
            default: {

                return value;
            }
        }
    }
}
