import "./stepper.scss";
import { useStepper } from "../../hooks";

type Step = {
    name: string;
    completed: boolean;
};

interface StepperProps {
    stepsData: Step[];
}

export const Stepper = ({ stepsData }: StepperProps) => {
    const { steps, currentIndex, next, previous } = useStepper(stepsData);
    const progressPercent = ((currentIndex + 1) / steps.length) * 100;

    return (
        <div className="stepper">
            <div className="stepper__container">
                {steps.map(({ name, completed }, idx) => (
                    <div
                        key={name}
                        className={`step 
                            ${completed ? "active" : "inactive"}
                            ${idx === currentIndex ? "current" : ""}
                            `}
                    >
                        <div className="number">{idx + 1}</div>
                        <div className="name">{name}</div>
                    </div>
                ))}
            </div>
            <div className="stepper__line">
                {" "}
                <div
                    className="stepper__line--progress"
                    style={{ width: `${progressPercent}%` }}
                />
            </div>

            <div className="stepper__actions">
                <button onClick={previous} disabled={currentIndex === 0}>
                    Назад
                </button>
                <button
                    onClick={next}
                    disabled={currentIndex === steps.length - 1}
                >
                    Вперёд
                </button>
            </div>
        </div>
    );
};
