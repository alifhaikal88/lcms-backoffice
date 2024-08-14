import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {DormantCode} from '@app/shared/models/dormant-code.model';
import {lookupDormantCodesAction} from "@app/registry/dormant-codes/store/dormant-code.action";
import {selectDormantCodeChoices} from "@app/registry/dormant-codes/store/dormant-code.selector";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => DormantCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-dormant-code-autocomplete',
    templateUrl: './dormant-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class DormantCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: DormantCode[] = [];
    option: DormantCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectDormantCodeChoices))
            .subscribe((DormantCodes: DormantCode[]) => {
                this.options = DormantCodes;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupDormantCodesAction({filter: evt.query}));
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
