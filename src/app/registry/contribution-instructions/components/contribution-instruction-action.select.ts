import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {ContributionInstructionActionPipe} from "@app/shared/pipes/contribution-instruction-action.pipe";
import {ContributionInstructionAction} from "@app/shared/models/contribution-instruction-action.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributionInstructionActionSelect),
    multi: true
};

@Component({
    selector: 'lcms-contribution-instruction-action-select',
    templateUrl: './contribution-instruction-action.select.html',
    providers: [CONTROL_VALUE_ACCESSOR, ContributionInstructionActionPipe]
})

export class ContributionInstructionActionSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<ContributionInstructionAction> = new EventEmitter<ContributionInstructionAction>();
    options: any[] = [];
    option: any;

    constructor(private pipe: ContributionInstructionActionPipe) {
    }

    ngOnInit(): void {
        for (let val in ContributionInstructionAction) {
            this.options.push({
                value: val,
                label: this.pipe.transform(ContributionInstructionAction[val.toString() as keyof typeof ContributionInstructionAction])
            })
        }
    }

    private onChange(val) {

    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    writeValue(obj: any): void {
        this.option = obj;
        this.onChange(this.option);
        this.onSelect.emit(obj);
    }

    ngOnDestroy(): void {
    }
}
