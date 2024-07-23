import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectEosCodeChoices,} from '@app/registry/eos-codes/store/eos-code.selector';
import {lookupEosCodesAction} from '@app/registry/eos-codes/store/eos-code.action';
import {EosCode} from '@app/shared/models/eos-code.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => EosCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-eos-code-autocomplete',
    templateUrl: './eos-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class EosCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: EosCode[] = [];
    option: EosCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    // ngOnInit() {
    //     this.store.pipe(
    //         untilDestroyed(this),
    //         select(selectEosCodeChoices))
    //         .subscribe((choices: EosCode[]) => {
    //             this.options = choices;
    //         });
    // }

    ngOnInit() {
        this.store.dispatch(lookupEosCodesAction({filter: ''})); // Fetch all data initially
        this.store.pipe(
            untilDestroyed(this),
            select(selectEosCodeChoices))
            .subscribe((choices: EosCode[]) => {
                this.options = choices;
            });
    }

    // search(evt: AutoCompleteCompleteEvent) {
    //     this.store.dispatch(lookupEosCodesAction({filter: evt.query}));
    // }

    search(event: any) {
        this.store.dispatch(lookupEosCodesAction({filter: event.query}));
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
