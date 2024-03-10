import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {PaymentMethodPipe} from "@app/shared/pipes/payment-method.pipe";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => PaymentMethodSelect),
    multi: true
};

@Component({
    selector: 'lcms-payment-method-select',
    templateUrl: './payment-method.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class PaymentMethodSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<PaymentMethod> = new EventEmitter<PaymentMethod>();
    options: any[] = [];
    option: any;

    constructor(private pipe: PaymentMethodPipe) {
    }

    ngOnInit(): void {
        for (let val in PaymentMethod) {
            this.options.push({
                value: val,
                label: this.pipe.transform(PaymentMethod[val.toString() as keyof typeof PaymentMethod])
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
