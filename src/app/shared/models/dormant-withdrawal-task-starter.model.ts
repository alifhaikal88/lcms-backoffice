import {UniversityCode} from "@app/shared/models/university-code.model";

export interface DormantWithdrawalTaskStarter {
    militaryId: string;
}


export const initDormantWithdrawalDrafter: DormantWithdrawalTaskStarter = {
    militaryId: ""
};

