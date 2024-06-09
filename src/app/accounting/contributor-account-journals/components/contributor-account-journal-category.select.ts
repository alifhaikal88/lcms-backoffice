import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {ContributorAccountJournalCategoryPipe} from "@app/shared/pipes/contributor-account-journal-category.pipe";
import {ContributorAccountJournalCategory} from "@app/shared/models/contributor-account-journal-category.enum";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributorAccountJournalCategorySelect),
    multi: true
};

@Component({
    selector: 'lcms-contributor-account-journal-category-select',
    templateUrl: './contributor-account-journal-category.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class ContributorAccountJournalCategorySelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<ContributorAccountJournalCategory> = new EventEmitter<ContributorAccountJournalCategory>();
    options: any[] = [];
    option: any;

    constructor(private pipe: ContributorAccountJournalCategoryPipe) {
    }

    ngOnInit(): void {
        for (let val in ContributorAccountJournalCategory) {
            this.options.push({
                value: val,
                label: this.pipe.transform(ContributorAccountJournalCategory[val.toString() as keyof typeof ContributorAccountJournalCategory])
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
