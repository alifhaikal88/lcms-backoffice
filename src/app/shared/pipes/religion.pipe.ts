import {Pipe, PipeTransform} from '@angular/core';
import {Religion} from "@app/shared/models/religion.enum";

@Pipe({name: 'religionPipe'})
export class ReligionPipe implements PipeTransform {

    transform(value: Religion): any {
        if (!value) {
            return value;
        }

        switch (Religion[value.toString() as keyof typeof Religion]) {
            case Religion[Religion.UNKNOWN] : {
                return 'Tiada Maklumat';
            }
            case Religion[Religion.ISLAM] : {
                return 'Islam';
            }
            case Religion[Religion.BUDDHA] : {
                return 'Buddha';
            }
            case Religion[Religion.HINDU] : {
                return 'Hindu';
            }
            case Religion[Religion.KRISTIAN] : {
                return 'Kristian';
            }
            case Religion[Religion.SIKH] : {
                return 'Sikh';
            }
            case Religion[Religion.CONFUCIUS] : {
                return 'Confucius';
            }
            case Religion[Religion.OTHER] : {
                return 'Other';
            }
            default: {

                return value;
            }
        }
    }
}
