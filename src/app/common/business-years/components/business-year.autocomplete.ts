import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {BusinessYear} from '@app/shared/models/business-year.model';
import {selectBusinessYearChoices,} from "@app/common/business-years/store/business-year.selector";
import {lookupBusinessYearsAction} from "@app/common/business-years/store/business-year.action";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => BusinessYearAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-business-year-autocomplete',
    templateUrl: './business-year.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class BusinessYearAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: BusinessYear[] = [];
    option: BusinessYear | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectBusinessYearChoices))
            .subscribe((BusinessYears: BusinessYear[]) => {
                this.options = BusinessYears;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupBusinessYearsAction({filter: evt.query}));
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

    onChange(val: any) {
    }

    ngOnDestroy() {
    }
}
