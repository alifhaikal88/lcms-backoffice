import {ChangeDetectorRef, Component, OnInit} from "@angular/core";
import {ConfirmationService, MessageService} from "primeng/api";
import {select, Store} from "@ngrx/store";
import {AppState} from "@app/core/core.state";
import {ActivatedRoute} from "@angular/router";
import {Location} from "@angular/common";
import {Observable} from "rxjs";
import {GroupMember} from "@app/shared/models/group-member.model";
import {Group} from "@app/shared/models/group.model";
import {FormBuilder} from "@angular/forms";
import {untilDestroyed} from "@ngneat/until-destroy";
import {selectGroup, selectGroupMembers} from "@app/identity/groups/state/group.selector";
import {
    findGroupByIdAction,
    findGroupMembersAction,
    removeGroupMemberAction
} from "@app/identity/groups/state/group.action";

@Component({
    selector: 'lcms-group-detail-page',
    templateUrl: './group-detail.page.html'
})

export class GroupDetailPage implements OnInit {
    title = 'Butiran Kumpulan Pengguna';
    groupMembers$: Observable<GroupMember[]>;
    groupMember: GroupMember;
    group: Group;
    displayDialog: boolean = false;

    constructor(public messageService: MessageService,
                public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public route: ActivatedRoute,
                public location: Location) {
        this.groupMembers$ = this.store.pipe(select(selectGroupMembers));

    }

    ngOnInit() {
        this.route.params.pipe(untilDestroyed(this)).subscribe(params => {
            const id = +params['id'];
            this.store.dispatch(findGroupByIdAction({id: id}));
        });

        this.store.pipe(select(selectGroup), untilDestroyed(this)).subscribe(group => {
            if (group.name) {
                this.group = group;
                this.store.dispatch(findGroupMembersAction(group));
            }
        });
    }

    update() {
        this.showDialog();
    }

    goBack() {
        this.location.back();
    }

    onRowSelect(groupMember: GroupMember) {
        this.displayDialog = true;
        this.groupMember = groupMember;

    }

    addGroupMember() {
        this.displayDialog = true;
    }

    removeGroupMember(rowData: GroupMember) {
        this.confirmationService.confirm({
            message: 'Anda pasti semua maklumat yang dimasukkan adalah tepat?',
            acceptLabel: 'Ya',
            rejectLabel: 'Tidak',
            accept: () => {
                this.store.dispatch(removeGroupMemberAction({group: this.group, member: rowData}));
            }
        })
    }

    showDialog() {
        this.displayDialog = true;
    }

    hideDialog() {
        this.displayDialog = false;
    }

    ngOnDestroy(): void {
    }
}


