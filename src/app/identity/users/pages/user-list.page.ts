import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {BreadcrumbService} from '@app/services/breadcrumb.service';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {User, UserResult} from '@app/shared/models/user.model';
import {selectUserResult} from '@app/identity/users/state/user.selector';
import {
    findPagedUsersAction,
    removeUserAction,
    registerUserAction,
    updateUserAction
} from '@app/identity/users/state/user.action';
import {LIMIT} from '@app/app.constants';
import {UserRegisterer} from "@app/shared/models/user-registerer.model";

@Component({
    selector: 'lcms-user-list-page',
    templateUrl: './user-list.page.html'
})
export class UserListPage implements OnInit {
    users$!: Observable<UserResult>;
    selected: User | null;
    display: boolean = false;
    breadcrumbs = [
        {label: 'Home'},
        {label: 'Administration', routerLink: ['/administration']},
        {
            label: 'Users',
            routerLink: ['/administration/users']
        }
    ];

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService,
        private breadcrumbService: BreadcrumbService) {
        this.breadcrumbService.setItems(this.breadcrumbs);
        this.users$ = this.store.pipe(select(selectUserResult));
    }

    ngOnInit(): void {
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
        console.log('selected: {}', user);
        this.selected = user;
        this.show();
    }

    view(user: User) {
        this.router.navigate(['/administration/user', user.name]);
    }

    loadUsers($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedUsersAction({filter: '', page: computedPage}));
    }

    onSave(user: UserRegisterer) {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save User',
            accept: () => {
                this.store.dispatch(registerUserAction(user));
                this.hide();
            }
        });
    }

    onUpdate(user: UserRegisterer) {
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
