import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {BusinessMonth} from '@app/shared/models/business-month.model';
import {
    selectBusinessMonthChoices,
} from "@app/common/business-months/state/business-month.selector";
import {lookupBusinessMonthsAction} from "@app/common/business-months/state/business-month.action";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => BusinessMonthAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-business-month-autocomplete',
    templateUrl: './business-month.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class BusinessMonthAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: BusinessMonth[] = [];
    option: BusinessMonth | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectBusinessMonthChoices))
            .subscribe((BusinessMonths: BusinessMonth[]) => {
                this.options = BusinessMonths;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupBusinessMonthsAction({filter: evt.query}));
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
