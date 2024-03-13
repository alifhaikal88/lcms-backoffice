export interface HajjWithdrawalTaskStarter {
    militaryId: string;
    fromDate: Date;
    toDate: Date;
}


export const initHajjWithdrawalDrafter: HajjWithdrawalTaskStarter = {
    fromDate: undefined, toDate: undefined,
    militaryId: ""
};

