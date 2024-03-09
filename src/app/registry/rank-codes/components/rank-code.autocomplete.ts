import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectRankCodes} from '@app/registry/rank-codes/state/rank-code.selector';
import {findRankCodesAction} from '@app/registry/rank-codes/state/rank-code.action';
import {RankCode} from '@app/shared/models/rank-code.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => RankCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-rank-code-autocomplete',
    templateUrl: './rank-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class RankCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: RankCode[] = [];
    option: RankCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectRankCodes))
            .subscribe((RankCodes: RankCode[]) => {
                this.options = RankCodes;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(findRankCodesAction({filter: evt.query}));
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
