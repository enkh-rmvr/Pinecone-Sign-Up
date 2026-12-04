export const SecondStepCard = ({ handleOnChange }) => {
  return (
    <div>
      <input
        name="lastName"
        onChange={handleOnChange}
        className="border-2 border-white rounded-2xl p-4"
        type="text"
        placeholder="Last Name"
      ></input>
    </div>
  );
};
