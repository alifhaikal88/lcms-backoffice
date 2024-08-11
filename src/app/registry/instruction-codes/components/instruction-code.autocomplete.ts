import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectInstructionCodes} from '@app/registry/instruction-codes/store/instruction-code.selector';
import {InstructionCode} from '@app/shared/models/instruction-code.model';
import {lookupInstructionCodesAction} from "@app/registry/instruction-codes/store/instruction-code.action";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => InstructionCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-instruction-code-autocomplete',
    templateUrl: './instruction-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class InstructionCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: InstructionCode[] = [];
    option: InstructionCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectInstructionCodes))
            .subscribe((InstructionCodes: InstructionCode[]) => {
                this.options = InstructionCodes;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupInstructionCodesAction({filter: evt.query}));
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
