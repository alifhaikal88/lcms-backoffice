import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Group, GroupResult} from '@app/shared/models/group.model';
import {selectGroupResult} from '@app/identity/groups/store/group.selector';
import {findPagedGroupsAction, removeGroupAction, updateGroupAction} from '@app/identity/groups/store/group.action';
import {LIMIT} from '@app/app.constants';
import {GroupRegisterer} from "@app/shared/models/group-registerer.model";
import {findPagedBankCodesAction} from "@app/common/bank-codes/store/bank-code.action";
import {FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-group-list-page',
    templateUrl: './group-list.page.html'
})
export class GroupListPage implements OnInit {
    groups$!: Observable<GroupResult>;
    selected: Group | null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService) {
        this.groups$ = this.store.pipe(select(selectGroupResult));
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

    update(group: Group) {
        console.log('selected: {}', group);
        this.selected = group;
        this.show();
    }

    view(group: Group) {
        this.router.navigate(['/identity/groups', group.name]);
    }

    loadGroups($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedGroupsAction({filter: '', page: computedPage}));
    }

    onSave(group: GroupRegisterer) {
        // this.confirmationService.confirm({
        //     message: 'Are you sure that you want to perform this action?',
        //     header: 'Save Group',
        //     accept: () => {
        //         this.store.dispatch(registerGroupAction(group));
        //         this.hide();
        //     }
        // });
    }

    onUpdate(group: Group) {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Group',
            accept: () => {
                this.store.dispatch(updateGroupAction(group));
                this.hide();
            }
        });
    }

    onDelete(group: Group) {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Group',
            accept: () => {
                this.store.dispatch(removeGroupAction(group));
                this.hide();
            }
        });
    }
}
