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
import {ContributorJournal, ContributorJournalTaskSummary} from '@app/shared/models/contributor-journal.model';
import {MaintenanceService} from '@app/services/registry.service';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {
    addContributorJournalMaterialAction,
    assignContributorJournalAction, closeContributorJournalAction,
    deleteContributorJournalMaterialAction,
    openContributorJournalAction, postContributorJournalThreadAction,
    reassignContributorJournalAction,
    updateContributorJournalAction,
    updateContributorJournalMaterialAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';
import {ContributorJournalThread} from '@app/shared/models/contributor-journal-thread.model';
import {ContributorJournalMaterial} from '@app/shared/models/contributor-journal-material.model';
import {ContributorJournalAssigner} from '@app/shared/models/contributor-journal-assigner.model';
import {ContributorJournalReassigner} from '@app/shared/models/contributor-journal-reassigner.model';
import {ContributorJournalPhoto} from '@app/shared/models/contributor-journal-photo.model';
import {ContributorJournalOpener} from '@app/shared/models/contributor-journal-opener.model';
import {ContributorJournalCloser} from '@app/shared/models/contributor-journal-closer.model';
import {Galleria} from 'primeng/galleria';
import {ContributorJournalThreadPoster} from "@app/shared/models/contributor-journal-thread-poster.model";
import {ContributorJournalDocument} from "@app/shared/models/contributor-journal-document.model";
import {ContributorJournalPlan} from "@app/shared/models/contributor-journal-plan.model";

@UntilDestroy()
@Component({
    selector: 'fm-contributor-journal-page',
    template: ''
})
export class ContributorJournalPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() ContributorJournalTask: ContributorJournalTaskSummary;
    @ViewChild('galleria') galleria: Galleria;
    @ViewChild('descRef') descElm: ElementRef;
    @ViewChild('uploader1') uploader1: FileUpload;
    @ViewChild('uploader2') uploader2: FileUpload;
    @ViewChild('uploader3') uploader3: FileUpload;
    @ViewChild('uploader4') uploader4: FileUpload;
    mainForm: FormGroup;
    totalAmount = 0;
    ContributorJournal$: Observable<ContributorJournal>;
    ContributorJournal: ContributorJournal;
    ContributorJournalThreads$: Observable<ContributorJournalThread[]>;
    ContributorJournalMaterials$: Observable<ContributorJournalMaterial[]>;
    ContributorJournalPlans$: Observable<ContributorJournalPlan[]>;
    ContributorJournalPhotos$: Observable<ContributorJournalPhoto[]>;
    ContributorJournalDocuments$: Observable<ContributorJournalDocument[]>;
    displayEditorDialog = false;
    displayOpenerDialog = false;
    displayCloserDialog = false;
    displayAssignerDialog = false;
    displayReassignerDialog = false;
    displayThreadPosterDialog = false;
    displayMaterialEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    selectedMaterial: ContributorJournalMaterial;
    photos = [];
    _activeIndex = 0;
    isPageDirty$: Observable<boolean>;
    actionMenuItems: MenuItem[];
    printMenuItems: MenuItem[];

    constructor(public confirmationService: ConfirmationService,
                public maintenanceService: MaintenanceService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
    }

    ngOnInit() {
    }

    createForm() {
        this.mainForm = this.fb.group({
            id: [null],
            referenceNo: [null],
            sourceNo: [null],
            description: [null],
            remarks: [null],
            requestedDate: [null],
        });
    }


    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryContributorJournalTaskAction({
        //         taskId: this.ContributorJournalTask.taskId,
        //         body: {queryComment: val.queryComment, flowStateCandidate: val.flowStateCandidate}
        //     })
        // );
    }


    // handleUploadOtherFile(event: any) {
    //     let file = event.files[0];
    //     this.maintenanceService.uploadOtherFile(this.ContributorJournalTask.referenceNo, file)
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
    //     this.maintenanceService.downloadAttachementFile(this.ContributorJournalTask.referenceNo, filename);
    // }


    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(order: ContributorJournal) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateContributorJournalAction(order));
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

    showOpenerDialog() {
        this.displayOpenerDialog = true;
    }

    hideOpenerDialog() {
        this.displayOpenerDialog = false;
    }

    onOpen(opener: ContributorJournalOpener): void {
        this.store.dispatch(openContributorJournalAction({ContributorJournal: this.ContributorJournal, opener}));
    }

    showCloserDialog() {
        this.displayCloserDialog = true;
    }

    hideCloserDialog() {
        this.displayCloserDialog = false;
    }

    onClose(closer: ContributorJournalCloser): void {
        this.store.dispatch(closeContributorJournalAction({ContributorJournal: this.ContributorJournal, closer}));
    }

    showAssignerDialog() {
        this.displayAssignerDialog = true;
    }

    hideAssignerDialog() {
        this.displayAssignerDialog = false;
    }

    onAssign(assigner: ContributorJournalAssigner): void {
        this.store.dispatch(assignContributorJournalAction({ContributorJournal: this.ContributorJournal, assigner}));
    }

    showReassignerDialog() {
        this.displayReassignerDialog = true;
    }

    hideReassignerDialog() {
        this.displayReassignerDialog = false;
    }

    onReassign(reassigner: ContributorJournalReassigner): void {
        this.store.dispatch(reassignContributorJournalAction({ContributorJournal: this.ContributorJournal, reassigner}));
    }

    showThreadPosterDialog() {
        this.displayThreadPosterDialog = true;
    }

    hideThreadPosterDialog() {
        this.displayThreadPosterDialog = false;
    }

    onPost(poster: ContributorJournalThreadPoster): void {
        this.store.dispatch(postContributorJournalThreadAction({ContributorJournal: this.ContributorJournal, poster}));
    }

    addMaterial() {
        this.selectedMaterial = null;
        this.showMaterialEditor();
    }

    editMaterial(material: ContributorJournalMaterial) {
        this.selectedMaterial = material;
        this.showMaterialEditor();
    }

    showMaterialEditor(): void {
        this.displayMaterialEditorDialog = true;
    }

    hideMaterialEditor(): void {
        this.displayMaterialEditorDialog = false;
    }

    onAddMaterial(material: ContributorJournalMaterial): void {
        this.store.dispatch(addContributorJournalMaterialAction({ContributorJournal: this.ContributorJournal, material}));
    }

    onUpdateMaterial(material: ContributorJournalMaterial): void {
        this.store.dispatch(updateContributorJournalMaterialAction({ContributorJournal: this.ContributorJournal, material}));
    }

    onDeleteMaterial(material: ContributorJournalMaterial): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Promotion',
            accept: () => {
                console.log('confirm');
                this.store.dispatch(deleteContributorJournalMaterialAction({ContributorJournal: this.ContributorJournal, material}));
                this.hideMaterialEditor();
            }
        });
    }

    concatPhotos(imgUrl: string) {
        this.photos = [...this.photos, imgUrl];
    }

    get activeIndex(): number {
        return this._activeIndex;
    }

    set activeIndex(newValue) {
        if (this.photos && 0 <= newValue && newValue <= (this.photos.length - 1)) {
            this._activeIndex = newValue;
        }
    }


    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['maintenance/contributor-journals/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

