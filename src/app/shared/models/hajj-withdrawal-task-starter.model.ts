export interface HajjWithdrawalTaskStarter {
    militaryNo: string;
    fromDate: Date;
    toDate: Date;
}


export const initHajjWithdrawalDrafter: HajjWithdrawalTaskStarter = {
    fromDate: undefined, toDate: undefined,
    militaryNo: ""
};

