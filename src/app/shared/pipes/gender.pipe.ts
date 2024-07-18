import {Pipe, PipeTransform} from '@angular/core';
import {Gender} from "@app/shared/models/gender.enum";

@Pipe({name: 'genderPipe'})
export class GenderPipe implements PipeTransform {

    transform(value: Gender): any {
        if (!value) {
            return value;
        }

        switch (Gender[value.toString() as keyof typeof Gender]) {
            case Gender[Gender.UNKNOWN] : {
                return 'Tiada Maklumat';
            }
            case Gender[Gender.MALE] : {
                return 'Male';
            }
            case Gender[Gender.FEMALE] : {
                return 'Female';
            }
            default: {

                return value;
            }
        }
    }
}
