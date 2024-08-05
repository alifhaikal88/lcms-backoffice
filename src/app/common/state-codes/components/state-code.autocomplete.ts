import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {StateCode} from '@app/shared/models/state-code.model';
import {selectStateCodesChoices} from "@app/common/state-codes/store/state-code.selector";
import {lookupStateCodesAction} from "@app/common/state-codes/store/state-code.action";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => StateCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-state-code-autocomplete',
    templateUrl: './state-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class StateCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @Input() dropdown: boolean = true;
    @Input() readOnly: boolean = false;
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: StateCode[] = [];
    option: StateCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectStateCodesChoices))
            .subscribe((stateCodes: StateCode[]) => {
                this.options = stateCodes;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupStateCodesAction({filter: evt.query}));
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
