import {Pipe, PipeTransform} from '@angular/core';
import {Relation} from "@app/shared/models/relation.enum";

@Pipe({name: 'relationPipe'})
export class RelationPipe implements PipeTransform {

    transform(value: Relation): any {
        if (!value) {
            return value;
        }

        switch (Relation[value.toString() as keyof typeof Relation]) {
            case "HUSBAND":
                return 'Suami';
            case "WIFE":
                return 'Isteri';
            case "EX_HUSBAND":
                return 'Bekas Suami';
            case "EX_WIFE":
                return 'Bekas Isteri';
            case "BIOLOGICAL_CHILD":
                return 'Anak Kandung';
            case "STEP_CHILD":
                return 'Anak Tiri';
            case "ADOPTED_CHILD":
                return 'Anak Angkat';
            case "ILLEGITIMATE_CHILD":
                return 'Anak Tidak Sah';
            case "DISABLED_CHILD":
                return 'Anak OKU';
            case "BIOLOGICAL_FATHER":
                return 'Bapa Kandung';
            case "BIOLOGICAL_MOTHER":
                return 'Ibu Kandung';
            case "ADOPTIVE_FATHER":
                return 'Bapa Angkat';
            case "ADOPTIVE_MOTHER":
                return 'Ibu Angkat';
            case "GUARDIAN":
                return 'Ibu Angkat';
            case "BROTHER":
                return 'Abang';
            case "SISTER":
                return 'Kakak';
            case "GRANDMOTHER":
                return 'Nenek';
            case "GRANDFATHER":
                return 'Datuk';
            case "AUNT":
                return 'Makcik';
            case "UNCLE":
                return 'Pakcik';
            default: {

                return value;
            }
        }
    }
}
