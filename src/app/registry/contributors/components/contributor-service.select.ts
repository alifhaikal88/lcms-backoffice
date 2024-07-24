import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {MilitaryServicePipe} from "@app/shared/pipes/military-service.pipe";
import {MilitaryService} from "@app/shared/models/military-service.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributorServiceSelect),
    multi: true
};

@Component({
    selector: 'lcms-contributor-service-select',
    templateUrl: './contributor-service.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class ContributorServiceSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<MilitaryService> = new EventEmitter<MilitaryService>();
    options: any[] = [];
    option: any;

    constructor(private pipe: MilitaryServicePipe) {
    }

    ngOnInit(): void {
        for (let val in MilitaryService) {
            this.options.push({
                value: val,
                label: this.pipe.transform(MilitaryService[val.toString() as keyof typeof MilitaryService])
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
