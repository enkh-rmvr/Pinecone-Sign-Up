export const FirstStep2 = ({ handleOnChange }) => {
  return (
    <div>
      <input
        name="age"
        onChange={handleOnChange}
        className="border-2 border-white rounded-2xl p-4"
        type="text"
        placeholder="Age"
      ></input>
    </div>
  );
};
