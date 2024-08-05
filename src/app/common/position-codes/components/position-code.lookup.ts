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
import {selectPositionCodesChoices} from '@app/common/position-codes/store/position-code.selector';
import {PositionCode} from '@app/shared/models/position-code.model';
import {
    findPagedPositionCodesAction,
    lookupPositionCodesAction
} from '@app/common/position-codes/store/position-code.action';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => PositionCodeLookup),
    multi: true
};

@Component({
    selector: 'lcms-position-code-lookup',
    templateUrl: './position-code.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class PositionCodeLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly: boolean = false;
    @Output() select: EventEmitter<PositionCode> = new EventEmitter<PositionCode>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('filterRef', {static: true}) filterEl!: ElementRef;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    positionCodes$: Observable<PositionCode[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl('');
    positionCode!: PositionCode;

    constructor(private store: Store<any>) {
        this.positionCodes$ = this.store.pipe(select(selectPositionCodesChoices));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(lookupPositionCodesAction({
            filter: this.filterCtl.value,
        }));
        this.focusOnInput();
    }

    writeValue(positionCode: PositionCode): void {
        if (positionCode === null) {
            //this.positionCode = null;
            this.control.reset();
        }

        if (this.positionCode !== positionCode) {
            this.positionCode = positionCode;
            // this.onChange(positionCode);
            if (positionCode) {
                this.control.setValue(positionCode.code + ' - ' + positionCode.description);
            }
        }
    }

    registerOnChange(fn: any): void {
        // this.onChange = (val: PositionCode) => {};
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(positionCode: PositionCode) {
        this.select.emit(positionCode);
        this.writeValue(positionCode);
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
        this.store.dispatch(lookupPositionCodesAction({
            filter: this.filterCtl.value,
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
        this.store.dispatch(findPagedPositionCodesAction({
            filter: this.filterCtl.value,
            limit: 100,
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
