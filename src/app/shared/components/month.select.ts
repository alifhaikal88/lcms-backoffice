import { Component, forwardRef, Input, OnInit } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => MonthSelect),
    multi: true
};

@Component({
    selector: 'lcms-month-select',
    templateUrl: 'month.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class MonthSelect implements ControlValueAccessor, OnInit {
    @Input() hideFloatLabel = true;
    options: any[] = [];
    option: any;

    constructor() {
    }

    ngOnInit() {
        // Array of month names for display
        const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN",
            "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
        // Generating month options
        monthNames.forEach((month, index) => {
            this.options.push({
                label: month, // Display month name
                value: index + 1 // Corresponding month number
            });
        });
        // Default selected month
        this.writeValue({
            label: monthNames[new Date().getMonth()], // Current month name
            value: new Date().getMonth() + 1 // Current month number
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
