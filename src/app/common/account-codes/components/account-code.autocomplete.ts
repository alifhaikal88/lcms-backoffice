import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectAccountCodeChoices} from '@app/common/account-codes/store/account-code.selector';
import {AccountCode} from '@app/shared/models/account-code.model';
import {lookupAccountCodesAction} from "@app/common/account-codes/store/account-code.action";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => AccountCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-account-code-autocomplete',
    templateUrl: './account-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class AccountCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: AccountCode[] = [];
    option: AccountCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectAccountCodeChoices))
            .subscribe((AccountCodes: AccountCode[]) => {
                this.options = AccountCodes;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupAccountCodesAction({filter: evt.query}));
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
