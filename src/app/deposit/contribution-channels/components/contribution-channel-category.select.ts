import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {ContributionChannelCategoryPipe} from "@app/shared/pipes/contribution-channel-category.pipe";
import {ContributionChannelCategory} from "@app/shared/models/contribution-channel-category.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributionChannelCategorySelect),
    multi: true
};

@Component({
    selector: 'lcms-contribution-channel-category-select',
    templateUrl: './contribution-channel-category.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class ContributionChannelCategorySelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<ContributionChannelCategory> = new EventEmitter<ContributionChannelCategory>();
    options: any[] = [];
    option: any;

    constructor(private pipe: ContributionChannelCategoryPipe) {
    }

    ngOnInit(): void {
        for (let val in ContributionChannelCategory) {
            this.options.push({
                value: val,
                label: this.pipe.transform(ContributionChannelCategory[val.toString() as keyof typeof ContributionChannelCategory])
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
