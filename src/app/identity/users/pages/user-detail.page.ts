import {Component, OnDestroy, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {BreadcrumbService} from '@app/services/breadcrumb.service';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {ActivatedRoute, Router} from '@angular/router';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {ConfirmationService} from 'primeng/api';
import {selectUserForm} from '@app/identity/users/state/user.selector';
import {findUserFormByUsernameAction} from '@app/identity/users/state/user.action';
import {filter} from 'rxjs/operators';
import {UserRegisterer} from "@app/shared/models/user-registerer.model";

@UntilDestroy()
@Component({
    selector: 'lcms-user-detail-page',
    templateUrl: './user-detail.page.html'
})
export class UserDetailPage implements OnInit, OnDestroy {
    user$: Observable<UserRegisterer>;
    user: UserRegisterer;
    mainForm: FormGroup;
    breadcrumbs = [
        {label: 'Home'},
        {label: 'Administration', routerLink: ['/administration']},
        {
            label: 'Users',
            routerLink: ['/administration/users']
        }
    ];

    constructor(
        private fb: FormBuilder,
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private breadcrumbService: BreadcrumbService,
        private confirmationService: ConfirmationService) {
        this.breadcrumbService.setItems(this.breadcrumbs);
        this.user$ = this.store.pipe(select(selectUserForm));
    }

    ngOnInit(): void {
        this.route.params.pipe(
            untilDestroyed(this))
            .subscribe((params: { username: string }) => {
                this.store.dispatch(findUserFormByUsernameAction({name: params.username}));
            });

        this.mainForm = this.fb.group({
            name: [null, Validators.required],
            realName: [null, Validators.required],
            email: [null, Validators.required],
            identityNo: [null, Validators.required],
        });

        this.store.pipe(
            untilDestroyed(this),
            select(selectUserForm),
            filter(userForm => userForm.name != null))
            .subscribe(userForm => {
                this.user = userForm;
                this.mainForm.patchValue(this.user);
            });
    }

    cancel() {
        this.confirmationService.confirm({
            message: 'Are you sure you want to leave this page?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.router.navigate(['/catalog/pack-offerings']);
            }
        });
    }

    ngOnDestroy(): void {
    }
}
