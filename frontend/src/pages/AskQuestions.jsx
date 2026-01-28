import React, { useState } from "react";

const AskQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [newQuestion, setNewQuestion] = useState("");
  const [responses, setResponses] = useState({});

  const handleAddQuestion = () => {
    if (newQuestion.trim() === "") return;
    const id = Date.now();
    setQuestions([...questions, { id, text: newQuestion }]);
    setNewQuestion("");
  };

  const handleAddResponse = (questionId, responseText) => {
    if (!responseText || responseText.trim() === "") return;
    setResponses({
      ...responses,
      [questionId]: [...(responses[questionId] || []), responseText],
    });
  };

  return (
    <div className='min-h-screen bg-slate-100 py-12 px-6'>
      <h1 className='text-4xl font-bold text-center mb-8 text-slate-900'>
        Ask Questions
      </h1>

      {/* Add Question Form */}
      <div className='max-w-2xl mx-auto mb-8'>
        <textarea
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
          placeholder='Type your parenting question here...'
          className='w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-4'
        />
        <button
          onClick={handleAddQuestion}
          className='px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors'
        >
          Submit Question
        </button>
      </div>

      {/* Questions List */}
      <div className='max-w-4xl mx-auto grid gap-6'>
        {questions.map((q) => (
          <div key={q.id} className='bg-white rounded-lg shadow-md p-6'>
            <p className='font-semibold text-lg mb-2'>{q.text}</p>

            {/* Responses */}
            <div className='mb-2'>
              {responses[q.id] && responses[q.id].length > 0 ? (
                <ul className='pl-4 list-disc text-slate-700'>
                  {responses[q.id].map((resp, index) => (
                    <li key={index}>{resp}</li>
                  ))}
                </ul>
              ) : (
                <p className='text-slate-400 italic'>No responses yet</p>
              )}
            </div>

            {/* Add Response Form */}
            <ResponseForm questionId={q.id} onAddResponse={handleAddResponse} />
          </div>
        ))}
      </div>
    </div>
  );
};

const ResponseForm = ({ questionId, onAddResponse }) => {
  const [responseText, setResponseText] = useState("");

  const handleSubmit = () => {
    onAddResponse(questionId, responseText);
    setResponseText("");
  };

  return (
    <div className='mt-2 flex gap-2'>
      <input
        type='text'
        value={responseText}
        onChange={(e) => setResponseText(e.target.value)}
        placeholder='Type your response...'
        className='flex-1 p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400'
      />
      <button
        onClick={handleSubmit}
        className='px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors'
      >
        Respond
      </button>
    </div>
  );
};

export default AskQuestions;
