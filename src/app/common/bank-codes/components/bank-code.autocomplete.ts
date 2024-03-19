import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {lookupBankCodesAction} from '@app/common/bank-codes/store/bank-code.action';
import {BankCode} from '@app/shared/models/bank-code.model';
import {selectBankCodeChoices} from "@app/common/bank-codes/store/bank-code.selector";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => BankCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-bank-code-autocomplete',
    templateUrl: './bank-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class BankCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: BankCode[] = [];
    option: BankCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectBankCodeChoices))
            .subscribe((choices: BankCode[]) => {
                this.options = choices;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupBankCodesAction({filter: evt.query}));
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
