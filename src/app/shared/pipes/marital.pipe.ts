import {Pipe, PipeTransform} from '@angular/core';
import {Marital} from "@app/shared/models/marital.enum";

@Pipe({name: 'maritalPipe'})
export class MaritalPipe implements PipeTransform {

    transform(value: Marital): any {
        if (!value) {
            return value;
        }

        switch (Marital[value.toString() as keyof typeof Marital]) {
            case Marital[Marital.UNKNOWN] : {
                return 'Tiada Maklumat';
            }
            case Marital[Marital.SINGLE] : {
                return 'Bujang';
            }
            case Marital[Marital.MARRIED] : {
                return 'Berkahwin';
            }
            case Marital[Marital.DIVORCED] : {
                return 'Bercerai';
            }
            case Marital[Marital.WIDOWED] : {
                return 'Duda/Janda';
            }
            default: {

                return value;
            }
        }
    }
}
