import {UniversityCode} from "@app/shared/models/university-code.model";

export interface EosWithdrawalTaskStarter {
    militaryId: string;
}


export const initEosWithdrawalDrafter: EosWithdrawalTaskStarter = {
    militaryId: ""
};

