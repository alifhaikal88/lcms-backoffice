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
import {User} from "@app/shared/models/user.model";
import {findPagedUsersAction, lookupUsersAction} from "@app/identity/users/store/user.action";
import {selectUserChoices} from "@app/identity/users/store/user.selector";
import {Contributor} from "@app/shared/models/contributor.model";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => UserLookup),
    multi: true
};

@Component({
    selector: 'lcms-user-lookup',
    templateUrl: './user-lookup.component.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class UserLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly:boolean = false;
    @Output() onSelect: EventEmitter<User> = new EventEmitter<User>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('filterRef', {static: true}) filterEl!: ElementRef;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    users$: Observable<User[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl();
    user: User | null = null;
    private onChange: (value: User) => void;


    constructor(private store: Store<any>) {
        this.users$ = this.store.pipe(select(selectUserChoices));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(lookupUsersAction({
            filter: this.filterCtl.value,
        }));
        this.focusOnInput();
    }

    writeValue(user: User): void {
        if (user === null) {
            this.user = null;
            this.control.reset();
        }

        if (this.user !== user) {
            this.user = user;
            // this.onChange(user);
            if (user) {
                this.control.setValue(user.name + ' - ' + user.email);
            }
        }
    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(user: User) {
        this.onSelect.emit(user);
        this.writeValue(user);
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
        this.store.dispatch(lookupUsersAction({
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
        this.store.dispatch(findPagedUsersAction({
            filter: this.filterCtl.value,
            page,
        }));
    }

    ngOnDestroy(): void {
        this.onSelect.unsubscribe();
    }

    private focusOnInput() {
        this.filterEl.nativeElement.focus();
    }
}
