import "./App.scss";
import { Stepper } from "./components";

const stepsData = [
    { name: "Select campaign settings", completed: false },
    { name: "Create an ad group", completed: false },
    { name: "Launch campaign", completed: false },
    { name: "Select campaign settings", completed: false },
    { name: "Create an ad group", completed: false },
];

function App() {
    return (
        <div className="app">
            <Stepper stepsData={stepsData} />
        </div>
    );
}

export default App;
