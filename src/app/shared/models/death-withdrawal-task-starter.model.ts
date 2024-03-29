import {UniversityCode} from "@app/shared/models/university-code.model";

export interface DeathWithdrawalTaskStarter {
    militaryId: string;
}


export const initDeathWithdrawalDrafter: DeathWithdrawalTaskStarter = {
    militaryId: ""
};

