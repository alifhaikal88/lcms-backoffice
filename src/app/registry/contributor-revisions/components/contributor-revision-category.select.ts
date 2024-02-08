import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {ContributorRevisionCategoryPipe} from "@app/shared/pipes/contributor-revision-category.pipe";
import {ContributorRevisionCategory} from "@app/shared/models/contributor-revision-category.enum";
import {ContributionChannelCategory} from "@app/shared/models/contribution-channel-category.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributorRevisionCategorySelect),
    multi: true
};

@Component({
    selector: 'lcms-contributor-revision-category-select',
    templateUrl: './contributor-revision-category.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class ContributorRevisionCategorySelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<ContributorRevisionCategory> = new EventEmitter<ContributorRevisionCategory>();
    options: any[] = [];
    option: any;

    constructor(private pipe: ContributorRevisionCategoryPipe) {
    }

    ngOnInit(): void {
        for (let val in ContributorRevisionCategory) {
            this.options.push({
                value: val,
                label: this.pipe.transform(ContributorRevisionCategory[val.toString() as keyof typeof ContributorRevisionCategory])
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
