import { combineReducers, configureStore, createAction, createReducer } from '@reduxjs/toolkit';
import { useDispatch, useSelector, useStore } from "react-redux";

export type CounterId = string;

export type CounterState = {
    counter: number;
};

type UserId = string;

type User = {
    id: UserId;
    name: string;
    description: string;
};

const users: User[] = Array.from({ length: 3000 }, (_, index) => ({
    id: `user${index + 11}`,
    name: `User ${index + 11}`,
    description: `Description for User${index + 11}`,
}));

type UserState = {
    entities: Record<UserId, User>;
    ids: UserId[];
    selectedUserId: UserId | undefined;
};

const initialUserState: UserState = {
    entities: {},
    ids: [],
    selectedUserId: undefined,
};

export const incrementAction = createAction<{ counterId: CounterId }>('counters/increment');
export const decrementAction = createAction<{ counterId: CounterId }>('counters/decrement');
export const userSelected = createAction<UserId>('users/selected');
export const userRemoveSelected = createAction('users/removeSelected');
export const usersStored = createAction<User[]>('users/stored');

export type CountersState = Record<CounterId, CounterState | undefined>;

const initialCounterState: CounterState = { counter: 0 };

const initialCountersState: CountersState = {};

const usersReducer = createReducer(initialUserState, (builder) => {
    builder
        .addCase(usersStored, (state, action) => {
            const users = action.payload;
            state.entities = users.reduce((acc, user) => {
                acc[user.id] = user;
                return acc;
            }, {} as Record<UserId, User>);
            state.ids = users.map((user) => user.id);
        })
        .addCase(userSelected, (state, action) => {
            state.selectedUserId = action.payload;
        })
        .addCase(userRemoveSelected, (state) => {
            state.selectedUserId = undefined;
        });
});

export const countersReducer = createReducer(initialCountersState, (builder) => {
    builder
        .addCase(incrementAction, (state, action) => {
            const { counterId } = action.payload;
            const currentCounter = state[counterId] ?? initialCounterState;
            state[counterId] = {
                ...currentCounter,
                counter: currentCounter.counter + 1,
            };
        })
        .addCase(decrementAction, (state, action) => {
            const { counterId } = action.payload;
            const currentCounter = state[counterId] ?? initialCounterState;
            state[counterId] = {
                ...currentCounter,
                counter: currentCounter.counter - 1,
            };
        });
});


const reducer = combineReducers({
    users: usersReducer,
    counters: countersReducer,
});

export const store = configureStore({
    reducer: reducer,
});

store.dispatch(usersStored(users));

export const selectCounter =
    (state: AppState, counterId: CounterId): CounterState | undefined => state.counters[counterId];

export type AppState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppSelector = useSelector.withTypes<AppState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppStore = useStore.withTypes<typeof store>();
