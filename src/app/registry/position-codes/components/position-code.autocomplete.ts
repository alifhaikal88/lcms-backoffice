import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectPositionCodes} from '@app/registry/position-codes/state/position-code.selector';
import {findPositionCodesAction} from '@app/registry/position-codes/state/position-code.action';
import {PositionCode} from '@app/shared/models/position-code.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => PositionCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-position-code-autocomplete',
    templateUrl: './position-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class PositionCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: PositionCode[] = [];
    option: PositionCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectPositionCodes))
            .subscribe((PositionCodes: PositionCode[]) => {
                this.options = PositionCodes;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(findPositionCodesAction({filter: evt.query}));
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
