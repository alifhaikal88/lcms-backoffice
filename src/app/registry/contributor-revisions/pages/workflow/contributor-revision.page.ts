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
    ContributorRevision,
    ContributorRevisionTaskSummary,
    initContributorRevision
} from '@app/shared/models/contributor-revision.model';
import {RegistryService} from '@app/services/registry.service';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {
    updateContributorRevisionAction,
} from '@app/registry/contributor-revisions/store/contributor-revision.action';
import {selectContributorRevisionItems} from "@app/registry/contributor-revisions/store/contributor-revision.selector";
import {
    addContributorRevisionItemAction, deleteContributorRevisionItemAction,
    updateContributorRevisionItemAction
} from "@app/registry/contributor-revisions/store/contributor-revision.action";
import {ContributorRevisionItem} from "@app/shared/models/contributor-revision-item.model";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-revision-page',
    template: ''
})
export class ContributorRevisionPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() contributorRevisionTask!: ContributorRevisionTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    contributorRevision$!: Observable<ContributorRevision>;
    contributorRevision: ContributorRevision | null;
    contributorRevisionItems$!: Observable<ContributorRevisionItem[]>;
    displayEditorDialog = false;
    displayItemEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    selectedItem: ContributorRevisionItem | null = null;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];

    constructor(public confirmationService: ConfirmationService,
                public registryService: RegistryService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.contributorRevision = null;
        this.contributorRevisionItems$ = this.store.pipe(select(selectContributorRevisionItems));
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryContributorRevisionTaskAction({
        //         taskId: this.ContributorRevisionTask.taskId,
        //         body: {queryComment: val.queryComment, flowStateCandidate: val.flowStateCandidate}
        //     })
        // );
    }


    // handleUploadOtherFile(event: any) {
    //     let file = event.files[0];
    //     this.registryService.uploadOtherFile(this.ContributorRevisionTask.referenceNo, file)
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
    //     this.registryService.downloadAttachementFile(this.ContributorRevisionTask.referenceNo, filename);
    // }


    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(revision: ContributorRevision) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateContributorRevisionAction(revision));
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


    addItem() {
        this.selectedItem = null;
        this.showItemEditor();
    }

    editItem(item: ContributorRevisionItem) {
        this.selectedItem = item;
        this.showItemEditor();
    }

    showItemEditor(): void {
        this.displayItemEditorDialog = true;
    }

    hideItemEditor(): void {
        this.displayItemEditorDialog = false;
    }

    onAddItem(item: ContributorRevisionItem): void {
        this.store.dispatch(addContributorRevisionItemAction({revision: this.contributorRevision, item: item}));
    }

    onUpdateItem(item: ContributorRevisionItem): void {
        this.store.dispatch(updateContributorRevisionItemAction({revision: this.contributorRevision, item: item}));
    }

    onDeleteItem(item: ContributorRevisionItem): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete item',
            accept: () => {
                this.store.dispatch(deleteContributorRevisionItemAction({
                    revision: this.contributorRevision,
                    item
                }));
                this.hideItemEditor();
            }
        });
    }

    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['registry/contributor-revisions/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

