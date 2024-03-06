import {MetaObject} from '@app/shared/models/meta-object.model';
import {ContributorBranch} from "@app/shared/models/contributor-branch.enum";

export interface PositionCode extends MetaObject {
    code: string;
    grade: string;
    description: string;
    contributorBranch: ContributorBranch;
    officer: boolean;
}

export interface PositionCodeResult {
    data: PositionCode[];
    totalSize: number;
    page: number;
}

export const initPositionCode: PositionCode = {
    contributorBranch: undefined, grade: "", officer: false,
    id: null,
    code: "",
    description: ""
};

export const initPositionCodes: PositionCode[] = [];

export const initPositionCodeResult: PositionCodeResult = {
    data: [], totalSize: 0, page: 0
};
