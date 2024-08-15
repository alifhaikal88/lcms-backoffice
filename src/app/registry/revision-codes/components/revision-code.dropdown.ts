import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {lookupRevisionCodesAction} from '@app/registry/revision-codes/store/revision-code.action';
import {RevisionCode} from '@app/shared/models/revision-code.model';
import {selectRevisionCodeChoices} from "@app/registry/revision-codes/store/revision-code.selector";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => RevisionCodeDropdown),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-revision-code-dropdown',
    templateUrl: './revision-code.dropdown.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class RevisionCodeDropdown implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: RevisionCode[] = [];
    option: RevisionCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.dispatch(lookupRevisionCodesAction({filter: ''})); // Fetch all data initially
        this.store.pipe(
            untilDestroyed(this),
            select(selectRevisionCodeChoices))
            .subscribe((choices: RevisionCode[]) => {
                this.options = choices;
            });
    }

    search(event: any) {
        this.store.dispatch(lookupRevisionCodesAction({filter: event.query}));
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
