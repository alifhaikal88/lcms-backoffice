import {
    Component,
    ElementRef,
    EventEmitter,
    forwardRef,
    Input,
    OnChanges,
    OnDestroy,
    OnInit,
    Output,
    SimpleChanges,
    ViewChild,
} from '@angular/core';
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {selectModules} from '@app/system/modules/state/module.selector';
import {Module} from '@app/shared/models/module.model';
import {findPagedModulesAction} from '@app/system/modules/state/module.action';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ModuleLookup),
    multi: true
};

@Component({
    selector: 'lcms-module-lookup',
    templateUrl: './module.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class ModuleLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly: boolean = false;
    @Output() select: EventEmitter<Module> = new EventEmitter<Module>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('filterRef', {static: true}) filterEl!: ElementRef;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    modules$: Observable<Module[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl('');
    module!: Module;
    cols: any[] = [
        {field: 'code', header: 'Code', style: {width: '40%'}},
        {field: 'description', header: 'Description', style: {width: '40%'}},
        {field: 'action', header: '', style: {width: '4em', 'text-align': 'center'}}
    ];

    constructor(private store: Store<any>) {
        this.modules$ = this.store.pipe(select(selectModules));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(findPagedModulesAction({
            filter: this.filterCtl.value,
            page: 1,
        }));
        this.focusOnInput();
    }

    writeValue(module: Module): void {
        if (module === null) {
            //this.module = null;
            this.control.reset();
        }

        if (this.module !== module) {
            this.module = module;
            // this.onChange(module);
            if (module) {
                this.control.setValue(module.code + ' - ' + module.description);
            }
        }
    }

    registerOnChange(fn: any): void {
        // this.onChange = (val: Module) => {};
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(module: Module) {
        this.select.emit(module);
        this.writeValue(module);
        this.hideDialog();
    }

    showDialog = () => {
        this.visible = true;
    };

    hideDialog = () => {
        this.visible = false;
    };

    onShowDialog() {
        setTimeout(() => {
            this.focusOnInput();
        }, 500);
    }

    search() {
        this.store.dispatch(findPagedModulesAction({
            filter: this.filterCtl.value,
            page: 1,
        }));
        this.focusOnInput();
    }

    reset() {
        this.filterCtl.reset('');
        this.focusOnInput();
    }

    loadData($event: any) {
        const limit = 10;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPagedModulesAction({
            filter: this.filterCtl.value,
            page,
        }));
    }

    ngOnDestroy(): void {
        this.select.unsubscribe();
    }

    private focusOnInput() {
        this.filterEl.nativeElement.focus();
    }
}
