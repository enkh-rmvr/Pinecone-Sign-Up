export const FirstStepCard = ({ handleOnChange }) => {
  return (
    <div>
      <input
        name="firstName"
        onChange={handleOnChange}
        className="border-2 border-white rounded-2xl p-4"
        type="text"
        placeholder="First Name"
      ></input>
    </div>
  );
};
