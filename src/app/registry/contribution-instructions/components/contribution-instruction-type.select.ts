import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {ContributionInstructionType} from "@app/shared/models/contribution-instruction-type.enum";
import {ContributionInstructionTypePipe} from "@app/shared/pipes/contribution-instruction-type.pipe";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributionInstructionTypeSelect),
    multi: true
};

@Component({
    selector: 'lcms-contribution-instruction-type-select',
    templateUrl: './contribution-instruction-type.select.html',
    providers: [CONTROL_VALUE_ACCESSOR, ContributionInstructionTypePipe]
})

export class ContributionInstructionTypeSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<ContributionInstructionType> = new EventEmitter<ContributionInstructionType>();
    options: any[] = [];
    option: any;

    constructor(private pipe: ContributionInstructionTypePipe) {
    }

    ngOnInit(): void {
        for (let val in ContributionInstructionType) {
            this.options.push({
                value: val,
                label: this.pipe.transform(ContributionInstructionType[val.toString() as keyof typeof ContributionInstructionType])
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
