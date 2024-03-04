import {Pipe, PipeTransform} from '@angular/core';
import {BusinessDayType} from "@app/shared/models/business-day-type.enum";

@Pipe({name: 'businessDayTypePipe'})
export class BusinessDayTypePipePipe implements PipeTransform {

    transform(value: BusinessDayType): any {
        if (!value) {
            return value;
        }

        switch (BusinessDayType[value.toString() as keyof typeof BusinessDayType]) {
            case BusinessDayType[BusinessDayType.WEEKDAY] : {
                return 'Weekday';
            }
            case BusinessDayType[BusinessDayType.WEEKEND] : {
                return 'Weekend';
            }
            case BusinessDayType[BusinessDayType.PUBLIC_HOLIDAY] : {
                return 'Public';
            }
            default: {

                return value;
            }
        }
    }
}
