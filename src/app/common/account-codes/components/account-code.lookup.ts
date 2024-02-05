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
import {selectAccountCodes} from '@app/common/account-codes/state/account-code.selector';
import {findPagedAccountCodesAction} from '@app/common/account-codes/state/account-code.action';
import {AccountCode} from '@app/shared/models/account-code.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => AccountCodeLookup),
    multi: true
};

@Component({
    selector: 'lcms-account-code-lookup',
    templateUrl: './account-code.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class AccountCodeLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly:boolean = false;
    @Output() select: EventEmitter<AccountCode> = new EventEmitter<AccountCode>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('filterRef', {static: true}) filterEl!: ElementRef;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    accountCodes$: Observable<AccountCode[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl();
    accountCode: AccountCode | null = null;
    cols: any[] = [
        {field: 'code', header: 'Code', style: {width: '40%'}},
        {field: 'description', header: 'Description', style: {width: '40%'}},
        {field: 'action', header: '', style: {width: '4em', 'text-align': 'center'}}
    ];

    constructor(private store: Store<any>) {
        this.accountCodes$ = this.store.pipe(select(selectAccountCodes));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(findPagedAccountCodesAction({
            filter: this.filterCtl.value,
            page: 1,
        }));
        this.focusOnInput();
    }

    writeValue(accountCode: AccountCode): void {
        if (accountCode === null) {
            this.accountCode = null;
            this.control.reset();
        }

        if (this.accountCode !== accountCode) {
            this.accountCode = accountCode;
            // this.onChange(accountCode);
            if (accountCode) {
                this.control.setValue(accountCode.code + ' - ' + accountCode.description);
            }
        }
    }

    registerOnChange(fn: any): void {
        // this.onChange = (val: AccountCode) => {};
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(accountCode: AccountCode) {
        this.select.emit(accountCode);
        this.writeValue(accountCode);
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
        this.store.dispatch(findPagedAccountCodesAction({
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
        this.store.dispatch(findPagedAccountCodesAction({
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
