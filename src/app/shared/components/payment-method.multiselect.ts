import {Component, forwardRef, Input, OnDestroy, OnInit} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {PaymentMethodPipe} from "@app/shared/pipes/payment-method.pipe";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => PaymentMethodMultiselect),
    multi: true
};

@Component({
    selector: 'lcms-voucher-status-multiselect',
    templateUrl: './payment-method.multiselect.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class PaymentMethodMultiselect implements OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    paymentMethodPipe: PaymentMethodPipe = new PaymentMethodPipe();
    options: any[] = [];
    option: any;

    private onChange(val) {

    }

    ngOnInit(): void {
        for (const key in PaymentMethod) {
            if (typeof PaymentMethod[key] === 'string') {
                if (key !== 'ALL') {
                    this.options.push({
                            label: this.paymentMethodPipe.transform(PaymentMethod[key]),
                            value: PaymentMethod[key]
                        }
                    );
                }
            }
        }
    }

    ngOnDestroy(): void {
    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    writeValue(obj: any): void {
        if (obj) {
            this.option = obj;
        }
        this.onChange(this.option);
    }

    displayFn(value: PaymentMethod) {
        return value;
    }
}
