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
import {selectContributionCodes} from '@app/registry/contribution-codes/store/contribution-code.selector';
import {findPagedContributionCodesAction} from '@app/registry/contribution-codes/store/contribution-code.action';
import {ContributionCode} from '@app/shared/models/contribution-code.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributionCodeLookup),
    multi: true
};

@Component({
    selector: 'lcms-contribution-code-lookup',
    templateUrl: './contribution-code.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class ContributionCodeLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly:boolean = false;
    @Output() select: EventEmitter<ContributionCode> = new EventEmitter<ContributionCode>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('filterRef', {static: true}) filterEl!: ElementRef;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    contributionCodes$: Observable<ContributionCode[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl();
    contributionCode: ContributionCode | null = null;
    cols: any[] = [
        {field: 'code', header: 'Code', style: {width: '40%'}},
        {field: 'description', header: 'Description', style: {width: '40%'}},
        {field: 'action', header: '', style: {width: '4em', 'text-align': 'center'}}
    ];

    constructor(private store: Store<any>) {
        this.contributionCodes$ = this.store.pipe(select(selectContributionCodes));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(findPagedContributionCodesAction({
            filter: this.filterCtl.value,
            page: 1,
        }));
        this.focusOnInput();
    }

    writeValue(contributionCode: ContributionCode): void {
        if (contributionCode === null) {
            this.contributionCode = null;
            this.control.reset();
        }

        if (this.contributionCode !== contributionCode) {
            this.contributionCode = contributionCode;
            // this.onChange(contributionCode);
            if (contributionCode) {
                this.control.setValue(contributionCode.code + ' - ' + contributionCode.description);
            }
        }
    }

    registerOnChange(fn: any): void {
        // this.onChange = (val: ContributionCode) => {};
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(contributionCode: ContributionCode) {
        this.select.emit(contributionCode);
        this.writeValue(contributionCode);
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
        this.store.dispatch(findPagedContributionCodesAction({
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
        this.store.dispatch(findPagedContributionCodesAction({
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
