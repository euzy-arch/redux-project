import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {
    type CounterId,
    selectCounter,
    useAppSelector,
    incrementAction,
    decrementAction,
    useAppDispatch,
    type CounterState, type AppDispatch
} from "./assets/store.ts";
import {bindActionCreators} from "@reduxjs/toolkit";

function App() {
    return (
        <>
            <div>
                <a href="https://vite.dev" target="_blank">
                    <img src={viteLogo} className="logo" alt="Vite logo" />
                </a>
                <a href="https://react.dev" target="_blank">
                    <img src={reactLogo} className="logo react" alt="React logo" />
                </a>
            </div>
            <h1>Vite + React</h1>
            <div className="card">
                <Counter counterId={'first'}/>
                <Counter counterId={'second'}/>
                <p>
                    Edit <code>src/App.tsx</code> and save to test HMR
                </p>
            </div>
            <p className="read-the-docs">
                Click on the Vite and React logos to learn more
            </p>
        </>
    )
}

export function Counter({ counterId }: {counterId: CounterId}) {
    const dispatch: AppDispatch = useAppDispatch();
    const counterState: CounterState | undefined = useAppSelector((state) => selectCounter(state, counterId));
    console.log('render counter', counterId);

    const actions: { incrementAction: typeof incrementAction;
        decrementAction: typeof decrementAction } = bindActionCreators({
        incrementAction,
        decrementAction
    }, dispatch);

    return <>
        Counter: { counterState?.counter }
        <button onClick={() => actions.incrementAction({counterId})}>
            increment
        </button>
        <button onClick={() => actions.decrementAction({counterId})}>
            decrement
        </button>
    </>
}

export default App
