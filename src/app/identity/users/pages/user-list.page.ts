import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {User, UserResult} from '@app/shared/models/user.model';
import {selectUserResult} from '@app/identity/users/store/user.selector';
import {
    findPagedUsersAction,
    registerUserAction,
    removeUserAction,
    updateUserAction
} from '@app/identity/users/store/user.action';
import {LIMIT} from '@app/app.constants';
import {UserDetail} from "@app/shared/models/user-registerer.model";
import {findPagedBankCodesAction} from "@app/common/bank-codes/store/bank-code.action";
import {FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-user-list-page',
    templateUrl: './user-list.page.html'
})
export class UserListPage implements OnInit {
    users$!: Observable<UserResult>;
    selected: User | null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService) {
        this.users$ = this.store.pipe(select(selectUserResult));
    }

    ngOnInit(): void {
        this.search();
        console.log(this.searchForm.value);  // Initial log to see what the form starts with

        this.searchForm.valueChanges.pipe(
            debounceTime(300) // debounce for 300 ms
        ).subscribe(() => {
            console.log(this.searchForm.value);  // Logs form values on every change after debouncing
            if (this.searchForm.valid) {
                this.search();
            }
        });
    }

    search() {
        this.store.dispatch(findPagedBankCodesAction({
            filter: this.searchForm.controls['filter'].value,
            limit: 100,
            page: 1
        }));
    }

    show() {
        this.display = true;
    }

    hide() {
        this.display = false;
    }

    add() {
        this.selected = null;
        this.show();
    }

    update(user: User) {
        this.selected = user;
        this.show();
    }

    view(user: User) {
        this.router.navigate(['/administration/users', user.name]);
    }

    loadUsers($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedUsersAction({filter: '', page: computedPage}));
    }

    onSave(user: UserDetail) {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save User',
            accept: () => {
                this.store.dispatch(registerUserAction(user));
                this.hide();
            }
        });
    }

    onUpdate(user: UserDetail) {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update User',
            accept: () => {
                this.store.dispatch(updateUserAction(user));
                this.hide();
            }
        });
    }

    onDelete(user: User) {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete User',
            accept: () => {
                this.store.dispatch(removeUserAction(user));
                this.hide();
            }
        });
    }
}
