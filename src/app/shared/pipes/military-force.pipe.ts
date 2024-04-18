import {Pipe, PipeTransform} from '@angular/core';
import {MilitaryForce} from "@app/shared/models/military-force.enum";

@Pipe({name: 'militaryForcePipe'})
export class MilitaryForcePipe implements PipeTransform {

    transform(value: MilitaryForce): any {
        if (!value) {
            return value;
        }

        switch (MilitaryForce[value.toString() as keyof typeof MilitaryForce]) {
            case MilitaryForce[MilitaryForce.REGULAR_FORCES] : {
                return 'TETAP';
            }
            case MilitaryForce[MilitaryForce.VOLUNTEER_FORCES] : {
                return 'SUKARELA';
            }
            default: {
                return value;
            }
        }
    }
}
