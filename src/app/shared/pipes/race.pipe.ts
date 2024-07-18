import {Pipe, PipeTransform} from '@angular/core';
import {Race} from "@app/shared/models/race.enum";

@Pipe({name: 'racePipe'})
export class RacePipe implements PipeTransform {

    transform(value: Race): any {
        if (!value) {
            return value;
        }

        switch (Race[value.toString() as keyof typeof Race]) {
            case Race[Race.UNKNOWN] : {
                return 'Tiada Maklumat';
            }
            case Race[Race.MALAY] : {
                return 'Melayu';
            }
            case Race[Race.CHINESE] : {
                return 'Cina';
            }
            case Race[Race.INDIAN] : {
                return 'India';
            }
            case Race[Race.OTHERS] : {
                return 'Lain-Lain';
            }
            default: {

                return value;
            }
        }
    }
}
