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
import {Group} from "@app/shared/models/group.model";
import {findPagedGroupsAction} from "@app/identity/groups/store/group.action";
import {selectGroups} from "@app/identity/groups/store/group.selector";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => GroupLookup),
    multi: true
};

@Component({
    selector: 'lcms-group-lookup',
    templateUrl: './group-lookup.component.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class GroupLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly:boolean = false;
    @Output() select: EventEmitter<Group> = new EventEmitter<Group>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('filterRef', {static: true}) filterEl!: ElementRef;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    groups$: Observable<Group[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl();
    group: Group | null = null;
    cols: any[] = [
        {field: 'code', header: 'Code', style: {width: '40%'}},
        {field: 'description', header: 'Description', style: {width: '40%'}},
        {field: 'action', header: '', style: {width: '4em', 'text-align': 'center'}}
    ];

    constructor(private store: Store<any>) {
        this.groups$ = this.store.pipe(select(selectGroups));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(findPagedGroupsAction({
            filter: this.filterCtl.value,
            page: 1,
        }));
        this.focusOnInput();
    }

    writeValue(group: Group): void {
        if (group === null) {
            this.group = null;
            this.control.reset();
        }

        if (this.group !== group) {
            this.group = group;
            // this.onChange(group);
            if (group) {
                this.control.setValue(group.name + ' - ' + group.description);
            }
        }
    }

    registerOnChange(fn: any): void {
        // this.onChange = (val: Group) => {};
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(group: Group) {
        this.select.emit(group);
        this.writeValue(group);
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
        this.store.dispatch(findPagedGroupsAction({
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
        this.store.dispatch(findPagedGroupsAction({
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
