import {Pipe, PipeTransform} from '@angular/core';
import {MilitaryService} from "@app/shared/models/military-service.enum";

@Pipe({name: 'militaryServicePipe'})
export class MilitaryServicePipe implements PipeTransform {

    transform(value: MilitaryService): any {
        if (!value) {
            return value;
        }

        switch (MilitaryService[value.toString() as keyof typeof MilitaryService]) {
            case MilitaryService[MilitaryService.TDM] : {
                return 'TDM';
            }
            case MilitaryService[MilitaryService.TLDM] : {
                return 'TLDM';
            }
            case MilitaryService[MilitaryService.TUDM] : {
                return 'TUDM';
            }
            default: {

                return value;
            }
        }
    }
}
