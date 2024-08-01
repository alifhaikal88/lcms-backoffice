import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {BankruptcyStatus} from "@app/shared/models/bankruptcy-status.enum";
import {BankruptcyStatusPipe} from "@app/shared/pipes/bankruptcy-status.pipe";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => BankruptcyStatusSelect),
    multi: true
};

@Component({
    selector: 'lcms-bankruptcy-status-select',
    templateUrl: './bankruptcy-status.select.html',
    providers: [CONTROL_VALUE_ACCESSOR, BankruptcyStatusPipe]
})

export class BankruptcyStatusSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<BankruptcyStatus> = new EventEmitter<BankruptcyStatus>();
    options: any[] = [];
    option: any;

    constructor(private pipe: BankruptcyStatusPipe) {
    }

    ngOnInit(): void {
        for (let val in BankruptcyStatus) {
            this.options.push({
                value: val,
                label: this.pipe.transform(BankruptcyStatus[val.toString() as keyof typeof BankruptcyStatus])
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
