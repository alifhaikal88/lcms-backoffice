import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectCountryCodes} from '@app/common/country-codes/state/country-code.selector';
import {findCountryCodesAction} from '@app/common/country-codes/state/country-code.action';
import {CountryCode} from '@app/shared/models/country-code.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CountryCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-country-code-autocomplete',
    templateUrl: './country-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class CountryCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: CountryCode[] = [];
    option: CountryCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectCountryCodes))
            .subscribe((CountryCodes: CountryCode[]) => {
                this.options = CountryCodes;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(findCountryCodesAction({filter: evt.query}));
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
