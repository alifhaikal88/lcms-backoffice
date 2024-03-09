import {MetaObject} from '@app/shared/models/meta-object.model';
import {MilitaryService} from "@app/shared/models/military-service.enum";

export interface RankCode extends MetaObject {
    code: string;
    grade: string;
    description: string;
    militaryService: MilitaryService;
    officer: boolean;
}

export interface RankCodeResult {
    data: RankCode[];
    totalSize: number;
    page: number;
}

export const initRankCode: RankCode = {
    militaryService: undefined, grade: "", officer: false,
    id: null,
    code: "",
    description: ""
};

export const initRankCodes: RankCode[] = [];

export const initRankCodeResult: RankCodeResult = {
    data: [], totalSize: 0, page: 0
};
