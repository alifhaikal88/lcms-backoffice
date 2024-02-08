import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectUnitCodes} from '@app/registry/unit-codes/state/unit-code.selector';
import {findUnitCodesAction} from '@app/registry/unit-codes/state/unit-code.action';
import {UnitCode} from '@app/shared/models/unit-code.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => UnitCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-unit-code-autocomplete',
    templateUrl: './unit-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class UnitCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: UnitCode[] = [];
    option: UnitCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectUnitCodes))
            .subscribe((UnitCodes: UnitCode[]) => {
                this.options = UnitCodes;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(findUnitCodesAction({filter: evt.query}));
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
