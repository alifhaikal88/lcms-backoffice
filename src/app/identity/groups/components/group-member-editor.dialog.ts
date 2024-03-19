import {Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild} from "@angular/core";
import {Store} from "@ngrx/store";
import {FormBuilder, FormGroup} from "@angular/forms";
import {Group} from "@app/shared/models/group.model";
import {GroupMember} from "@app/shared/models/group-member.model";
import {addGroupMemberAction, updateGroupMemberAction} from "@app/identity/groups/store/group.action";

@Component({
    selector: 'lcms-group-member-editor-dialog',
    templateUrl: './group-member-editor.dialog.html'
})
export class GroupMemberEditorDialog implements OnInit {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @Input() group: Group;
    @Input() groupMember: GroupMember;
    @Input() showDialog: boolean;
    @Output() onSaveAndNew: EventEmitter<GroupMember> = new EventEmitter<GroupMember>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();
    @Output() onDelete: EventEmitter<GroupMember> = new EventEmitter<GroupMember>();
    @ViewChild('descRef') descRef: ElementRef;

    constructor(public fb: FormBuilder,
                private store: Store<any>) {
    }

    ngOnInit(): void {
        this.editorForm = this.fb.group({
            user: [null],
        });
    }

    createData() {
        return {
            user: null,
        }
    }

    onShow() {
        this.editorForm.patchValue(this.createData());
        // this.focusOnInput();
    }

    focusOnInput() {
        setTimeout(() => {
            this.descRef.nativeElement.focus();
        }, 0);
    }

    onHide() {
        this.onClose.emit(false);
        this.hideDialog();
    }

    hideDialog() {
        this.showDialog = false;
    }

    saveAndNew() {
        let user = this.editorForm.controls['user'].value;
        this.store.dispatch(addGroupMemberAction({group: this.group, member: {principal: user}}));
        this.editorForm.reset();
        this.focusOnInput();
    }

    save() {
        let user = this.editorForm.controls['user'].value;
        this.store.dispatch(addGroupMemberAction({group: this.group, member: {principal: user}}));
        this.hideDialog();
        this.editorForm.reset();
    }

    update() {
        let groupMember = this.editorForm.value;
        this.store.dispatch(updateGroupMemberAction({group: this.group, member: groupMember}));
        this.hideDialog();
    }

    ngOnDestroy() {
        this.onClose.unsubscribe();
    }

}
