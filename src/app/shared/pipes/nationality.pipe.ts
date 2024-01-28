import {Pipe, PipeTransform} from '@angular/core';
import {Nationality} from "@app/shared/models/nationality.enum";

@Pipe({name: 'nationalityPipe'})
export class NationalityPipe implements PipeTransform {

    transform(value: Nationality): any {
        if (!value) {
            return value;
        }

        switch (Nationality[value.toString() as keyof typeof Nationality]) {
            case Nationality[Nationality.RESIDENT] : {
                return 'Resident';
            }
            case Nationality[Nationality.PERMANENT_RESIDENT] : {
                return 'PR';
            }
            case Nationality[Nationality.NON_RESIDENT] : {
                return 'Non Resident';
            }
            default: {

                return value;
            }
        }
    }
}
