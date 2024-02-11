import {Pipe, PipeTransform} from '@angular/core';
import {EventType} from "@app/shared/models/event-type.enum";

@Pipe({name: 'eventTypePipe'})
export class EventTypePipe implements PipeTransform {

    transform(value: EventType): any {
        if (!value) {
            return value;
        }

        switch (EventType[value.toString() as keyof typeof EventType]) {
            case EventType[EventType.DOMAIN] : {
                return 'Domain';
            }
            case EventType[EventType.WORKFLOW] : {
                return 'Workflow';
            }
            case EventType[EventType.APPLICATION] : {
                return 'Application';
            }
            default: {

                return value;
            }
        }
    }
}
