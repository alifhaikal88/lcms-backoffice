import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {ContributionRevisionAction} from "@app/shared/models/contribution-revision-action.enum";
import {ContributionRevisionActionPipe} from "@app/shared/pipes/contribution-revision-action.pipe";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributionRevisionActionSelect),
    multi: true
};

@Component({
    selector: 'lcms-contribution-revision-action-select',
    templateUrl: './contribution-revision-action.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class ContributionRevisionActionSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<ContributionRevisionAction> = new EventEmitter<ContributionRevisionAction>();
    options: any[] = [];
    option: any;

    constructor(private pipe: ContributionRevisionActionPipe) {
    }

    ngOnInit(): void {
        for (let val in ContributionRevisionAction) {
            this.options.push({
                value: val,
                label: this.pipe.transform(ContributionRevisionAction[val.toString() as keyof typeof ContributionRevisionAction])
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
