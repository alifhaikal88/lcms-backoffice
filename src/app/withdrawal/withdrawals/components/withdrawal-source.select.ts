import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {WithdrawalSourcePipe} from "@app/shared/pipes/withdrawal-source.pipe";
import {WithdrawalSource} from "@app/shared/models/withdrawal-source.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => WithdrawalSourceSelect),
    multi: true
};

@Component({
    selector: 'lcms-withdrawal-source-select',
    templateUrl: './withdrawal-source.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class WithdrawalSourceSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<WithdrawalSource> = new EventEmitter<WithdrawalSource>();
    options: any[] = [];
    option: any;

    constructor(private pipe: WithdrawalSourcePipe) {
    }

    ngOnInit(): void {
        const allowedValues = ['MAIL', 'WALK_IN'];
        for (let val in WithdrawalSource) {
            if (allowedValues.includes(val)) {
                this.options.push({
                    value: val,
                    label: this.pipe.transform(WithdrawalSource[val as keyof typeof WithdrawalSource])
                });
            }
        }
    }

    // ngOnInit(): void {
    //     for (let val in WithdrawalSource) {
    //         this.options.push({
    //             value: val,
    //             label: this.pipe.transform(WithdrawalSource[val.toString() as keyof typeof WithdrawalSource])
    //         })
    //     }
    // }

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
