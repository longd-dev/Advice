import React from "react";

const AdviceList = () => {
  const adviceItems = [
    {
      id: 1,
      title: "Consistent Routines",
      description:
        "Children thrive with consistent daily routines that provide stability and security.",
    },
    {
      id: 2,
      title: "Active Listening",
      description:
        "Listen attentively to your child's thoughts and feelings to strengthen your bond and understanding.",
    },
    {
      id: 3,
      title: "Positive Reinforcement",
      description:
        "Encourage good behavior by praising and rewarding your child, fostering confidence and self-esteem.",
    },
    {
      id: 4,
      title: "Set Boundaries",
      description:
        "Clear rules help children understand expectations and develop self-discipline.",
    },
    {
      id: 5,
      title: "Quality Time",
      description:
        "Spend meaningful time together to build trust, love, and emotional connection.",
    },
    {
      id: 6,
      title: "Model Behavior",
      description:
        "Children learn by observing. Demonstrate the values and behavior you want them to adopt.",
    },
    {
      id: 7,
      title: "Encourage Independence",
      description:
        "Allow children to make choices and take responsibility to build confidence and problem-solving skills.",
    },
    {
      id: 8,
      title: "Stay Patient",
      description:
        "Parenting can be challenging; patience helps you respond thoughtfully rather than react impulsively.",
    },
  ];

  return (
    <div className='min-h-screen bg-slate-100 py-12 px-6'>
      <h1 className='text-4xl font-bold text-center text-slate-900 mb-8'>
        Parenting Advice
      </h1>
      <div className='max-w-4xl mx-auto grid gap-6 md:grid-cols-2'>
        {adviceItems.map((item) => (
          <div
            key={item.id}
            className='bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow'
          >
            <h2 className='text-2xl font-semibold mb-2'>{item.title}</h2>
            <p className='text-slate-700'>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdviceList;
