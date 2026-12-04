import { FirstStep2 } from "./FirstStep2";
import { FirstStepCard } from "./FirstStepCard";
import { FourthStepCard } from "./FourthStepCard";
import { SecondStep2 } from "./SecondStep2";
import { SecondStepCard } from "./SecondStepCard";
import { ThirdStep2 } from "./ThirdStep2";
import { ThirdStepCard } from "./ThirdStepCard";

export const FormContainer = ({ step, handleOnChange, goal, setGoal }) => {
  return (
    <div>
      <div className="flex gap-4 mb-4">
        {step === 1 && <FirstStepCard handleOnChange={handleOnChange} />}
        {step === 1 && <SecondStepCard handleOnChange={handleOnChange} />}
      </div>
      <div className="flex flex-col gap-4">
        {step === 1 && <ThirdStepCard handleOnChange={handleOnChange} />}
        {step === 1 && <FourthStepCard handleOnChange={handleOnChange} />}
      </div>
      <div className="flex gap-4">
        {step === 2 && <FirstStep2 handleOnChange={handleOnChange} />}
        {step === 2 && <SecondStep2 handleOnChange={handleOnChange} />}
      </div>
      <div className="mt-4">
        {step === 2 && <ThirdStep2 goal={goal} setGoal={setGoal} />}
      </div>
    </div>
  );
};
