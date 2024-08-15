import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {RevisionCode} from '@app/shared/models/revision-code.model';
import {lookupRevisionCodesAction} from "@app/registry/revision-codes/store/revision-code.action";
import {selectRevisionCodeChoices} from "@app/registry/revision-codes/store/revision-code.selector";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => RevisionCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-revision-code-autocomplete',
    templateUrl: './revision-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class RevisionCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: RevisionCode[] = [];
    option: RevisionCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectRevisionCodeChoices))
            .subscribe((RevisionCodes: RevisionCode[]) => {
                this.options = RevisionCodes;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupRevisionCodesAction({filter: evt.query}));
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
