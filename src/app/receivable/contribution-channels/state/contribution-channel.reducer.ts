import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedContributionChannelsSuccessAction, findContributionChannelByIdSuccessAction
} from "@app/receivable/contribution-channels/state/contribution-channel.action";
import {initState, ContributionChannelState} from "@app/receivable/contribution-channels/state/contribution-channel.state";


const reducer = createReducer(
    initState,
    on(findPagedContributionChannelsSuccessAction, (state, result) => {
        return {...state, contributionChannelResult: result};
    }),
    on(findContributionChannelByIdSuccessAction, (state, channel) => {
        return {...state, contributionChannel: {...channel}};
    }),
);

export function contributionChannelReducer(state: ContributionChannelState | undefined, action: Action) {
    return reducer(state, action);
}
