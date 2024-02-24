import {Component, forwardRef, Input, OnInit} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => YearSelect),
    multi: true
};

@Component({
    selector: 'lcms-year-select',
    templateUrl: 'year.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class YearSelect implements ControlValueAccessor, OnInit {
    @Input() hideFloatLabel = true;
    options: any[] = [];
    option: any;

    constructor() {
    }

    ngOnInit() {
        const currentYear = new Date().getFullYear();
        const fromYear= 2021;
        const gap = 1;
        for (let i = (currentYear + gap); i >= fromYear; i--) {
            this.options.push({
                label: i,
                value: i
            });
        }
        this.writeValue({
            label: currentYear,
            value: currentYear
        });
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
        this.onChange(obj);
    }

    private onChange(val) {

    }

}
