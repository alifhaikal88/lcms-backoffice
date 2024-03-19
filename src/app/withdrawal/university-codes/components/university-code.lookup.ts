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
import {selectUniversityCodeChoices} from '@app/withdrawal/university-codes/store/university-code.selector';
import {
    findPagedUniversityCodesAction,
    lookupUniversityCodesAction
} from '@app/withdrawal/university-codes/store/university-code.action';
import {UniversityCode} from '@app/shared/models/university-code.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => UniversityCodeLookup),
    multi: true
};

@Component({
    selector: 'lcms-university-code-lookup',
    templateUrl: './university-code.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class UniversityCodeLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly: boolean = false;
    @Output() select: EventEmitter<UniversityCode> = new EventEmitter<UniversityCode>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('filterRef', {static: true}) filterEl!: ElementRef;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    universityCodes$: Observable<UniversityCode[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl();
    universityCode: UniversityCode | null = null;
    cols: any[] = [
        {field: 'code', header: 'Code', style: {width: '40%'}},
        {field: 'description', header: 'Description', style: {width: '40%'}},
        {field: 'action', header: '', style: {width: '4em', 'text-align': 'center'}}
    ];

    constructor(private store: Store<any>) {
        this.universityCodes$ = this.store.pipe(select(selectUniversityCodeChoices));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(lookupUniversityCodesAction({
            filter: this.filterCtl.value,
        }));
        this.focusOnInput();
    }

    writeValue(universityCode: UniversityCode): void {
        if (universityCode === null) {
            this.universityCode = null;
            this.control.reset();
        }

        if (this.universityCode !== universityCode) {
            this.universityCode = universityCode;
            // this.onChange(universityCode);
            if (universityCode) {
                this.control.setValue(universityCode.code + ' - ' + universityCode.description);
            }
        }
    }

    registerOnChange(fn: any): void {
        // this.onChange = (val: UniversityCode) => {};
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(universityCode: UniversityCode) {
        this.select.emit(universityCode);
        this.writeValue(universityCode);
        this.hideDialog();
    }

    showDialog = () => {
        this.visible = true;
    }

    hideDialog = () => {
        this.visible = false;
    }

    onShowDialog() {
        setTimeout(() => {
            this.focusOnInput();
        }, 500);
    }

    search() {
        this.store.dispatch(lookupUniversityCodesAction({
            filter: this.filterCtl.value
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
        this.store.dispatch(findPagedUniversityCodesAction({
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
