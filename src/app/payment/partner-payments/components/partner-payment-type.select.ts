import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {PartnerPaymentType} from "@app/shared/models/partner-payment-type.enum";
import {PartnerPaymentTypePipe} from "@app/shared/pipes/partner-payment-type.pipe";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => PartnerPaymentTypeSelect),
    multi: true
};

@Component({
    selector: 'lcms-partner-payment-type-select',
    templateUrl: './partner-payment-type.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class PartnerPaymentTypeSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<PartnerPaymentType> = new EventEmitter<PartnerPaymentType>();
    options: any[] = [];
    option: any;

    constructor(private pipe: PartnerPaymentTypePipe) {
    }

    ngOnInit(): void {
        for (let val in PartnerPaymentType) {
            this.options.push({
                value: val,
                label: this.pipe.transform(PartnerPaymentType[val.toString() as keyof typeof PartnerPaymentType])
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
