import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedContributionChannelsSuccessAction,
    findContributionChannelByIdSuccessAction,
    lookupContributionChannelsSuccessAction
} from "@app/deposit/contribution-channels/state/contribution-channel.action";
import {initState, ContributionChannelState} from "@app/deposit/contribution-channels/state/contribution-channel.state";


const reducer = createReducer(
    initState,
    on(findPagedContributionChannelsSuccessAction, (state, result) => {
        return {...state, contributionChannelResult: result};
    }),
    on(lookupContributionChannelsSuccessAction, (state, {choices}) => {
        return {...state, contributionChannelChoices: choices};
    }),
    on(findContributionChannelByIdSuccessAction, (state, channel) => {
        return {...state, contributionChannel: {...channel}};
    }),
);

export function contributionChannelReducer(state: ContributionChannelState | undefined, action: Action) {
    return reducer(state, action);
}
