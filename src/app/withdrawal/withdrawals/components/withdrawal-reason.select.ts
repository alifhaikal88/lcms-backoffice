import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {WithdrawalReasonPipe} from "@app/shared/pipes/withdrawal-reason.pipe";
import {WithdrawalReason} from "@app/shared/models/withdrawal-reason.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => WithdrawalReasonSelect),
    multi: true
};

@Component({
    selector: 'lcms-withdrawal-reason-select',
    templateUrl: './withdrawal-reason.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class WithdrawalReasonSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<WithdrawalReason> = new EventEmitter<WithdrawalReason>();
    options: any[] = [];
    option: any;

    constructor(private pipe: WithdrawalReasonPipe) {
    }

    ngOnInit(): void {
        for (let val in WithdrawalReason) {
            this.options.push({
                value: val,
                label: this.pipe.transform(WithdrawalReason[val.toString() as keyof typeof WithdrawalReason])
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
