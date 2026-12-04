"use client";

import { useState } from "react";
import { FormContainer } from "./Components/FormContainer";

const INITIAL_INFO = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  age: "",
  city: "",
};

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [personalInfo, setPersonalInfo] = useState(INITIAL_INFO);
  const [goal, setGoal] = useState("");
  const [isFinished, setIsFinished] = useState(false);
  const [errors, setErrors] = useState({});

  const handleOnChange = (event) => {
    const { value, name } = event.target;

    setPersonalInfo((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = (step, form) => {
    const newErrors = {};
    if (step === 1) {
      if (!form.firstName.trim()) {
        newErrors.firstName = "First name is required";
      }
      if (!form.lastName.trim()) {
        newErrors.lastName = "Last name is required";
      }
      if (!form.email.includes("@")) {
        newErrors.email = "Email must contain an @ symbol";
      }
      if (form.phoneNumber.length !== 8) {
        newErrors.phoneNumber = "Phone number must be exactly 8 digits";
      }
    }
    if (step === 2) {
      const age = Number(personalInfo.age);
      if (!form.age || age < 10 || age > 60) {
        newErrors.age = "Age must be between 10 and 60";
      }
    }
    return errors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = validateForm(step, form);
    setErrors;

    if (step === 2) {
      setIsFinished(true);
    } else {
      setStep((prev) => prev + 1);
    }
  };
  console.log(errors);

  return (
    <div className="flex flex-col flex-1 items-center justify-center gap-2">
      <h1>Sign Up to Pinecone</h1>
      <h2>3 Steps | 2 Minutes</h2>

      <form onSubmit={handleSubmit}>
        {isFinished === false ? (
          <FormContainer
            step={step}
            handleOnChange={handleOnChange}
            goal={goal}
            setGoal={setGoal}
            personalInfo={personalInfo}
            errors={errors}
          />
        ) : (
          <div className="gap-4 flex flex-col">
            <div className="border-2 rounded-xl p-4">
              <h1 className="font-bold">
                {personalInfo.firstName} {personalInfo.lastName}
              </h1>

              <h1>
                📞 {personalInfo.phoneNumber} | 📧 {personalInfo.email}
              </h1>
            </div>

            <div className="border-2 rounded-xl p-4">
              <h1 className="font-bold">{goal}</h1>
              <h1>
                🎂 {personalInfo.age} | 📍 {personalInfo.city}
              </h1>
            </div>
          </div>
        )}

        {!isFinished && (
          <button
            className="border-2 p-3 mt-4 border-green-800 bg-green-700 rounded-2xl cursor-pointer shadow-md"
            type="submit"
          >
            {step === 2 ? "Finish" : "Next"}
          </button>
        )}
      </form>
    </div>
  );
}
