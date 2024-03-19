import {ChangeDetectorRef, Component, OnInit} from "@angular/core";
import {ConfirmationService, MessageService, TreeNode} from "primeng/api";
import {select, Store} from "@ngrx/store";
import {ActivatedRoute} from "@angular/router";
import {Location} from "@angular/common";
import {FormBuilder} from '@angular/forms';
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {Group} from "@app/shared/models/group.model";
import {GrantedModule} from "@app/shared/models/granted-module.model";
import {
    findGrantedModulesAction,
    updateGrantedModulesAction
} from "@app/system/grant-modules/store/granted-module.action";
import {grantedModules} from "@app/system/grant-modules/store/granted-module.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-granted-module-list-page',
    templateUrl: './granted-module-list.page.html',
    styles: [`
        .ui-button-toolbar-mr > * {
            margin-right: 5px;
        }

        :host ::ng-deep .customStyle {
            background-color: #d50000;
        }

        :host ::ng-deep .customStyle.ui-togglebutton.ui-button.ui-state-active {
            background-color: #4cae4c;
        }
    `]
})

export class GrantedModuleListPage implements OnInit {
    title = 'User Permission';
    selectedGroup: Group;
    treeNode: TreeNode[];
    updatedGrantedModules: GrantedModule[];

    constructor(public messageService: MessageService,
                public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<any>,
                public cdr: ChangeDetectorRef,
                public route: ActivatedRoute,
                public location: Location) {

    }

    ngOnInit() {
        this.store.pipe(select(grantedModules), untilDestroyed(this)).subscribe(grantedModules => {
            this.treeNode = [];
            if (grantedModules) {

              var childs: GrantedModule[] = grantedModules.filter(s => s.module.parent.id);

                for (let grantedModule of grantedModules) {
                    if (null === grantedModule.module.parent.id) {
                        this.treeNode.push({data: grantedModule, children: [], expanded: true});
                    }
                }

                for (let tree of this.treeNode) {
                    this.findChilds(tree,childs);
                }
            }
        });
    }

    private findChilds(root: TreeNode, childs: GrantedModule[]) {
        var childrens = childs.filter(s => s.module.parent.id == root.data.module.id);
        for (let child of childrens) {
            var item: TreeNode = {data: child, children: [], expanded: true};
            root.children.push(item);
            this.findChilds(item,childs);
        }
    }

    selectGroup(group: Group) {
        this.selectedGroup = group;
        this.store.dispatch(findGrantedModulesAction(group));
    }

    goBack() {
        this.location.back();
    }

    update() {
        this.updatedGrantedModules = [];
        this.flattenTreeNode(this.treeNode);
        if (this.validate()) {
            this.store.dispatch(updateGrantedModulesAction({
                principal: this.selectedGroup,
                grantedModules: this.updatedGrantedModules
            }));
        }
    }

    ngOnDestroy(): void {
    }

    private validate() {
        if (null == this.selectedGroup) return false;
        return true;
    }

    private flattenTreeNode(nodes: TreeNode[]) {
        for (let node of nodes) {
            this.updatedGrantedModules.push(node.data);
            if (node.children.length > 0) this.flattenTreeNode(node.children);
        }
    }
}


