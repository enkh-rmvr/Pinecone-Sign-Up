export const FourthStepCard = ({ handleOnChange }) => {
  return (
    <div>
      <input
        name="phoneNumber"
        onChange={handleOnChange}
        className="border-2 w-105 border-white rounded-2xl p-4"
        type="text"
        placeholder="Phone Number"
      ></input>
    </div>
  );
};
