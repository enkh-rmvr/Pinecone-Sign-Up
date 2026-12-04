export const SecondStep2 = ({ handleOnChange }) => {
  return (
    <div>
      <input
        name="city"
        onChange={handleOnChange}
        className="border-2 border-white rounded-2xl p-4"
        type="text"
        placeholder="City"
      ></input>
    </div>
  );
};
