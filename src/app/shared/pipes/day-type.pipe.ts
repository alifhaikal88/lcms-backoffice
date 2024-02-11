import {Pipe, PipeTransform} from '@angular/core';
import {DayType} from "@app/shared/models/day-type.enum";

@Pipe({name: 'dayTypePipe'})
export class DayTypePipe implements PipeTransform {

    transform(value: DayType): any {
        if (!value) {
            return value;
        }

        switch (DayType[value.toString() as keyof typeof DayType]) {
            case DayType[DayType.WEEKDAY] : {
                return 'Weekday';
            }
            case DayType[DayType.WEEKEND] : {
                return 'Weekend';
            }
            case DayType[DayType.PUBLIC_HOLIDAY] : {
                return 'Public';
            }
            default: {

                return value;
            }
        }
    }
}
