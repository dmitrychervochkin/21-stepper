import { useState } from "react";

interface Step {
    name: string;
    completed: boolean;
}

export function useStepper(initialSteps: Step[]) {
    const [steps, setSteps] = useState(
        initialSteps.map((s, idx) => ({
            ...s,
            completed: idx === 0 ? false : false,
        }))
    );

    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        if (currentIndex < steps.length - 1) {
            const newIndex = currentIndex + 1;
            setSteps((prevSteps) =>
                prevSteps.map((step, idx) => ({
                    ...step,
                    completed: idx < newIndex,
                }))
            );
            setCurrentIndex(newIndex);
        }
    };

    const previous = () => {
        if (currentIndex > 0) {
            const newIndex = currentIndex - 1;
            setSteps((prevSteps) =>
                prevSteps.map((step, idx) => ({
                    ...step,
                    completed: idx < newIndex,
                }))
            );
            setCurrentIndex(newIndex);
        }
    };

    return {
        steps,
        currentIndex,
        currentStep: steps[currentIndex],
        next,
        previous,
    };
}
