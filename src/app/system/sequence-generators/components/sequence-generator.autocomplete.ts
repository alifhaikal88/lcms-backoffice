import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectSequenceGenerators} from '@app/system/sequence-generators/store/sequence-generator.selector';
import {findSequenceGeneratorsAction} from '@app/system/sequence-generators/store/sequence-generator.action';
import {SequenceGenerator} from '@app/shared/models/sequence-generator.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => SequenceGeneratorAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-sequence-generator-autocomplete',
    templateUrl: './sequence-generator.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class SequenceGeneratorAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @Input() dropdown: boolean = true;
    @Input() readOnly: boolean = false;
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: SequenceGenerator[] = [];
    option: SequenceGenerator | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectSequenceGenerators))
            .subscribe((sequenceGenerators: SequenceGenerator[]) => {
                this.options = sequenceGenerators;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(findSequenceGeneratorsAction({filter: evt.query}));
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

    onChange(val:any) {
    }

    ngOnDestroy() {
    }
}
