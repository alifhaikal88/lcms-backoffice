import {NG_VALUE_ACCESSOR} from "@angular/forms";
import {Component, forwardRef, Input, OnDestroy, OnInit} from "@angular/core";
import {VoucherTypePipe} from "@app/shared/pipes/voucher-type.pipe";
import {VoucherType} from "@app/shared/models/voucher-type.enum";


export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => VoucherTypeMultiselect),
    multi: true
};

@Component({
    selector: 'lcms-voucher-type-multiselect',
    templateUrl: './voucher-type.multiselect.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class VoucherTypeMultiselect implements OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    voucherTypePipe: VoucherTypePipe = new VoucherTypePipe();
    options: any[] = [];
    option: any;

    private onChange(val) {

    }

    ngOnInit(): void {
        for (const key in VoucherType) {
            if (typeof VoucherType[key] === 'string') {
                if (key !== 'ALL') {
                    this.options.push({
                            label: this.voucherTypePipe.transform(VoucherType[key]),
                            value: VoucherType[key]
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

    displayFn(value: VoucherType) {
        return value;
    }
}
