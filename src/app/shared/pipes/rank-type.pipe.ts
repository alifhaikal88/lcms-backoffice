import {Pipe, PipeTransform} from '@angular/core';
import {RankType} from '@app/shared/models/rank-type.enum';

@Pipe({name: 'rankTypePipe'})
export class RankTypePipe implements PipeTransform {

    transform(value: RankType): any {
        if (!value) {
            return value;
        }

        switch (RankType[value.toString() as keyof typeof RankType]) {
            case RankType[RankType.NON_OFFICER] : {
                return 'LLP';
            }
            case RankType[RankType.OFFICER] : {
                return 'Pegawai';
            }
            default: {

                return value;
            }
        }
    }
}
