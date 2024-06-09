import {Component, Input, SimpleChanges} from '@angular/core';
import {FlowState} from "@app/shared/models/flow-state.enum";

@Component({
    selector: 'lcms-flow-state-badge',
    templateUrl: './flow-state.badge.html'
})
export class FlowStateBadge {

    @Input() states: FlowState[] = [];
    @Input() currentState: FlowState = null;

    constructor() {
    }

    // ngOnChanges(changes: SimpleChanges) {
    //     if (changes['states']) {
    //         console.log('States changed:', changes['states'].currentValue);
    //     }
    //     if (changes['currentState']) {
    //         console.log('CurrentState changed:', changes['currentState'].currentValue);
    //     }
    // }
}
