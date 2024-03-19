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
import {selectDepartments} from '@app/common/departments/store/department.selector';
import {Department} from '@app/shared/models/department.model';
import {findPagedDepartmentsAction} from '@app/common/departments/store/department.action';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => DepartmentLookup),
    multi: true
};

@Component({
    selector: 'lcms-department-lookup',
    templateUrl: './department.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class DepartmentLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly: boolean = false;
    @Output() select: EventEmitter<Department> = new EventEmitter<Department>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('filterRef', {static: true}) filterEl!: ElementRef;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    departments$: Observable<Department[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl('');
    department!: Department;
    cols: any[] = [
        {field: 'code', header: 'Code', style: {width: '40%'}},
        {field: 'description', header: 'Description', style: {width: '40%'}},
        {field: 'action', header: '', style: {width: '4em', 'text-align': 'center'}}
    ];

    constructor(private store: Store<any>) {
        this.departments$ = this.store.pipe(select(selectDepartments));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(findPagedDepartmentsAction({
            filter: this.filterCtl.value,
            page: 1,
        }));
        this.focusOnInput();
    }

    writeValue(department: Department): void {
        if (department === null) {
            //this.department = null;
            this.control.reset();
        }

        if (this.department !== department) {
            this.department = department;
            // this.onChange(department);
            if (department) {
                this.control.setValue(department.code + ' - ' + department.description);
            }
        }
    }

    registerOnChange(fn: any): void {
        // this.onChange = (val: Department) => {};
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(department: Department) {
        this.select.emit(department);
        this.writeValue(department);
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
        this.store.dispatch(findPagedDepartmentsAction({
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
        this.store.dispatch(findPagedDepartmentsAction({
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
