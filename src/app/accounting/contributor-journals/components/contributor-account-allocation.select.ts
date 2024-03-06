import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {ContributorAccountAllocationPipe} from "@app/shared/pipes/contributor-account-allocation.pipe";
import {ContributorAccountAllocation} from "@app/shared/models/contributor-account-allocation.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributorAccountAllocationSelect),
    multi: true
};

@Component({
    selector: 'lcms-contributor-account-allocation-select',
    templateUrl: './contributor-account-allocation.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class ContributorAccountAllocationSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<ContributorAccountAllocation> = new EventEmitter<ContributorAccountAllocation>();
    options: any[] = [];
    option: any;

    constructor(private pipe: ContributorAccountAllocationPipe) {
    }

    ngOnInit(): void {
        for (let val in ContributorAccountAllocation) {
            this.options.push({
                value: val,
                label: this.pipe.transform(ContributorAccountAllocation[val.toString() as keyof typeof ContributorAccountAllocation])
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
