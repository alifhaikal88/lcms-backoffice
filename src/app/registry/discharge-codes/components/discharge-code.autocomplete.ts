import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectDischargeCodeChoices,} from '@app/registry/discharge-codes/store/discharge-code.selector';
import {lookupDischargeCodesAction} from '@app/registry/discharge-codes/store/discharge-code.action';
import {DischargeCode} from '@app/shared/models/discharge-code.model';
import {lookupEosCodesAction} from "@app/registry/eos-codes/store/eos-code.action";
import {selectEosCodeChoices} from "@app/registry/eos-codes/store/eos-code.selector";
import {EosCode} from "@app/shared/models/eos-code.model";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => DischargeCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-discharge-code-autocomplete',
    templateUrl: './discharge-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class DischargeCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: DischargeCode[] = [];
    option: DischargeCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    // ngOnInit() {
    //     this.store.pipe(
    //         untilDestroyed(this),
    //         select(selectDischargeCodeChoices))
    //         .subscribe((choices: DischargeCode[]) => {
    //             this.options = choices;
    //         });
    // }

    ngOnInit() {
        this.store.dispatch(lookupDischargeCodesAction({filter: ''})); // Fetch all data initially
        this.store.pipe(
            untilDestroyed(this),
            select(selectDischargeCodeChoices))
            .subscribe((choices: DischargeCode[]) => {
                this.options = choices;
            });
    }

    // search(evt: AutoCompleteCompleteEvent) {
    //     this.store.dispatch(lookupDischargeCodesAction({filter: evt.query}));
    // }

    search(event: any) {
        this.store.dispatch(lookupDischargeCodesAction({filter: event.query}));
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
