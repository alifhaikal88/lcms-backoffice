import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {PaymentTypePipe} from "@app/shared/pipes/payment-type.pipe";
import {PaymentType} from "@app/shared/models/payment-type.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => PaymentTypeSelect),
    multi: true
};

@Component({
    selector: 'lcms-payment-type-select',
    templateUrl: './payment-type.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class PaymentTypeSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<PaymentType> = new EventEmitter<PaymentType>();
    options: any[] = [];
    option: any;

    constructor(private pipe: PaymentTypePipe) {
    }

    ngOnInit(): void {
        for (let val in PaymentType) {
            this.options.push({
                value: val,
                label: this.pipe.transform(PaymentType[val.toString() as keyof typeof PaymentType])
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
