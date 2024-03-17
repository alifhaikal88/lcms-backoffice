import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {
    selectUniversityCodeChoices,
} from '@app/withdrawal/university-codes/state/university-code.selector';
import {
    lookupUniversityCodesAction
} from '@app/withdrawal/university-codes/state/university-code.action';
import {UniversityCode} from '@app/shared/models/university-code.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => UniversityCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-university-code-autocomplete',
    templateUrl: './university-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class UniversityCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: UniversityCode[] = [];
    option: UniversityCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectUniversityCodeChoices))
            .subscribe((choices: UniversityCode[]) => {
                this.options = choices;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupUniversityCodesAction({filter: evt.query}));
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
