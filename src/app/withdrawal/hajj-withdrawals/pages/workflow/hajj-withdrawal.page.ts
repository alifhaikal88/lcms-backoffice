import {
    AfterViewInit,
    ChangeDetectorRef,
    Component,
    ElementRef,
    Input,
    OnDestroy,
    OnInit,
    ViewChild
} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {FileUpload} from 'primeng/fileupload';
import {
    HajjWithdrawal,
    HajjWithdrawalTaskSummary,
    initHajjWithdrawal
} from '@app/shared/models/hajj-withdrawal.model';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {
    updateHajjWithdrawalAction,
} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action';

@UntilDestroy()
@Component({
    selector: 'lcms-hajj-withdrawal-page',
    template: ''
})
export class HajjWithdrawalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() hajjWithdrawalTask!: HajjWithdrawalTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    hajjWithdrawal$: Observable<HajjWithdrawal>;
    hajjWithdrawal: HajjWithdrawal | null;
    displayEditorDialog = false;
    displayEntryEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];

    constructor(public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.mainForm = this.fb.group({
            sourceNo: [null],
            description: [null],
            remarks: [null],
            requestedDate: [null],
        });
        this.hajjWithdrawal = null;
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryHajjWithdrawalTaskAction({
        //         taskId: this.HajjWithdrawalTask.taskId,
        //         body: {queryComment: val.queryComment, flowStateCandidate: val.flowStateCandidate}
        //     })
        // );
    }


    // handleUploadOtherFile(event: any) {
    //     let file = event.files[0];
    //     this.withdrawalService.uploadOtherFile(this.HajjWithdrawalTask.referenceNo, file)
    //         .toPromise()
    //         .then(value => {
    //             this.mainForm.patchValue({otherFile: value.filename});
    //             this.uploader4.clear();
    //         })
    //         .catch(err => {
    //             this.store.dispatch(new ToastErrorOpen({
    //                 detail: `Upload error`
    //             }));
    //         });
    // }

    // downloadFile(filename: string) {
    //     this.withdrawalService.downloadAttachementFile(this.HajjWithdrawalTask.referenceNo, filename);
    // }


    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(withdrawal: HajjWithdrawal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateHajjWithdrawalAction(withdrawal));
            }
        });
    }


    showAboutDialog() {
        this.displayAboutDialog = true;
    }

    hideAboutDialog() {
        this.displayAboutDialog = false;
    }

    showRemoveDialog() {
        this.displayRemoveDialog = true;
    }

    hideRemoveDialog() {
        this.displayRemoveDialog = false;
    }

    showQueryDialog() {
        this.displayQueryDialog = true;
    }

    hideQueryDialog() {
        this.displayQueryDialog = false;
    }


    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['withdrawal/hajj-withdrawals/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

