import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectModules} from '@app/system/modules/store/module.selector';
import {findModulesAction} from '@app/system/modules/store/module.action';
import {Module} from '@app/shared/models/module.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ModuleAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-module-autocomplete',
    templateUrl: './module.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class ModuleAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @Input() dropdown: boolean = true;
    @Input() readOnly: boolean = false;
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: Module[] = [];
    option: Module | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectModules))
            .subscribe((modules: Module[]) => {
                this.options = modules;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(findModulesAction({filter: evt.query}));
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
