export const ThirdStep2 = ({ goal, setGoal }) => {
  const goals = [
    { id: "💼 Become a programmer", name: "💼 Become a programmer" },
    { id: "🚀 Start my own business", name: "🚀 Start my own business" },
    { id: "🎮 Just for fun", name: "🎮 Just for fun" },
  ];

  return (
    <div>
      <h2 className="ml-2 font-bold mb-1">Goal</h2>

      <div className=" flex flex-col gap-4 ">
        {goals.map((item) => (
          <label
            key={item.id}
            className="border-2 flex items-center rounded-2xl  p-3 cursor-pointer"
          >
            <input
              name="goal"
              type="radio"
              value={item.id}
              onChange={() => setGoal(item.id)}
              checked={goal === item.id}
            />

            <p>{item.name}</p>
          </label>
        ))}
      </div>
    </div>
  );
};
