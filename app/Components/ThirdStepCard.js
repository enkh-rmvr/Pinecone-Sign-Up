export const ThirdStepCard = ({ handleOnChange }) => {
  return (
    <div>
      <input
        name="email"
        onChange={handleOnChange}
        className="border-2 w-105 border-white rounded-2xl p-4"
        type="text"
        placeholder="Email"
      ></input>
    </div>
  );
};
