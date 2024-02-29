import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {ContributionRevisionCategoryPipe} from "@app/shared/pipes/contribution-revision-category.pipe";
import {ContributionRevisionType} from "@app/shared/models/contribution-revision-type.enum";
import {ContributionChannelCategory} from "@app/shared/models/contribution-channel-category.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributionRevisionCategorySelect),
    multi: true
};

@Component({
    selector: 'lcms-contribution-revision-category-select',
    templateUrl: './contribution-revision-category.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class ContributionRevisionCategorySelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<ContributionRevisionType> = new EventEmitter<ContributionRevisionType>();
    options: any[] = [];
    option: any;

    constructor(private pipe: ContributionRevisionCategoryPipe) {
    }

    ngOnInit(): void {
        for (let val in ContributionRevisionType) {
            this.options.push({
                value: val,
                label: this.pipe.transform(ContributionRevisionType[val.toString() as keyof typeof ContributionRevisionType])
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
