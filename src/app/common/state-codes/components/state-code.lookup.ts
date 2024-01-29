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
import {selectStateCodes} from '@app/common/state-codes/state/state-code.selector';
import {StateCode} from '@app/shared/models/state-code.model';
import {findPagedStateCodesAction} from '@app/common/state-codes/state/state-code.action';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => StateCodeLookup),
    multi: true
};

@Component({
    selector: 'lcms-state-code-lookup',
    templateUrl: './state-code.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class StateCodeLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly: boolean = false;
    @Output() select: EventEmitter<StateCode> = new EventEmitter<StateCode>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('filterRef', {static: true}) filterEl!: ElementRef;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    stateCodes$: Observable<StateCode[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl('');
    stateCode!: StateCode;
    cols: any[] = [
        {field: 'code', header: 'Code', style: {width: '40%'}},
        {field: 'description', header: 'Description', style: {width: '40%'}},
        {field: 'action', header: '', style: {width: '4em', 'text-align': 'center'}}
    ];

    constructor(private store: Store<any>) {
        this.stateCodes$ = this.store.pipe(select(selectStateCodes));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(findPagedStateCodesAction({
            filter: this.filterCtl.value,
            page: 1,
        }));
        this.focusOnInput();
    }

    writeValue(stateCode: StateCode): void {
        if (stateCode === null) {
            //this.stateCode = null;
            this.control.reset();
        }

        if (this.stateCode !== stateCode) {
            this.stateCode = stateCode;
            // this.onChange(stateCode);
            if (stateCode) {
                this.control.setValue(stateCode.code + ' - ' + stateCode.description);
            }
        }
    }

    registerOnChange(fn: any): void {
        // this.onChange = (val: StateCode) => {};
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(stateCode: StateCode) {
        this.select.emit(stateCode);
        this.writeValue(stateCode);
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
        this.store.dispatch(findPagedStateCodesAction({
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
        this.store.dispatch(findPagedStateCodesAction({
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
