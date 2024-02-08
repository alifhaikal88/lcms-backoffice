import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {ContributorJournalCategoryPipe} from "@app/shared/pipes/contributor-journal-category.pipe";
import {ContributorJournalCategory} from "@app/shared/models/contributor-journal-category.enum";
import {ContributionChannelCategory} from "@app/shared/models/contribution-channel-category.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributorJournalCategorySelect),
    multi: true
};

@Component({
    selector: 'lcms-contributor-journal-category-select',
    templateUrl: './contributor-journal-category.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class ContributorJournalCategorySelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<ContributorJournalCategory> = new EventEmitter<ContributorJournalCategory>();
    options: any[] = [];
    option: any;

    constructor(private pipe: ContributorJournalCategoryPipe) {
    }

    ngOnInit(): void {
        for (let val in ContributorJournalCategory) {
            this.options.push({
                value: val,
                label: this.pipe.transform(ContributorJournalCategory[val.toString() as keyof typeof ContributorJournalCategory])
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
