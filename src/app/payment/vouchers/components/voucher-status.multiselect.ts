import {Component, forwardRef, Input, OnDestroy, OnInit} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {VoucherStatusPipe} from "@app/shared/pipes/voucher-status.pipe";
import {VoucherStatus} from "@app/shared/models/voucher-status.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => VoucherStatusMultiselect),
    multi: true
};

@Component({
    selector: 'lcms-voucher-status-multiselect',
    templateUrl: './voucher-status.multiselect.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class VoucherStatusMultiselect implements OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    voucherStatusPipe: VoucherStatusPipe = new VoucherStatusPipe();
    options: any[] = [];
    option: any;

    private onChange(val) {

    }

    ngOnInit(): void {
        for (const key in VoucherStatus) {
            if (typeof VoucherStatus[key] === 'string') {
                if (key !== 'ALL') {
                    this.options.push({
                            label: this.voucherStatusPipe.transform(VoucherStatus[key]),
                            value: VoucherStatus[key]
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

    displayFn(value: VoucherStatus) {
        return value;
    }
}
