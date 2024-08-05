import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from "@angular/forms";
import {ContributionTypePipe} from "@app/shared/pipes/contribution-type.pipe";
import {ContributionType} from "@app/shared/models/contribution-type.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributionTypeSelect),
    multi: true
};

@Component({
    selector: 'lcms-contribution-type-select',
    templateUrl: './contribution-type.select.html',
    providers: [CONTROL_VALUE_ACCESSOR, ContributionTypePipe]
})

export class ContributionTypeSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<ContributionType> = new EventEmitter<ContributionType>();
    options: any[] = [];
    option: any;

    constructor(private pipe: ContributionTypePipe) {
    }

    ngOnInit(): void {
        for (let val in ContributionType) {
            this.options.push({
                value: val,
                label: this.pipe.transform(ContributionType[val.toString() as keyof typeof ContributionType])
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
