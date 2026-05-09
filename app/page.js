"use client";

import { useState, useEffect } from "react";

const studyPlan = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  subject1: [
    "Agronomy",
    "Soil Science",
    "Horticulture",
    "Plant Pathology",
    "Entomology",
  ][i % 5],
  subject2: [
    "Seed Technology",
    "Irrigation",
    "Crop Diseases",
    "Organic Farming",
    "Mock Revision",
  ][i % 5],
  done: false,
}));

const resources = [
  {
    title: "ICAR eCourses",
    link: "https://ecourses.icar.gov.in/",
  },
  {
    title: "TNAU Agriculture Notes",
    link: "https://agritech.tnau.ac.in/",
  },
  {
    title: "Agrimoon MCQs",
    link: "https://agrimoon.com/",
  },
  {
    title: "Testbook Mock Tests",
    link: "https://testbook.com/agriculture-officer",
  },
];

const mockTests = [
  {
    title: "Karnataka AO Full Mock Exam 2025",
    duration: 120,
    questions: Array.from({ length: 100 }, (_, i) => ({
      question: `Question ${i + 1}: Which nutrient is essential for plant growth?`,
      options: ["Nitrogen", "Plastic", "Glass", "Cement"],
      answer: "Nitrogen",
    })),
  },
  {
    title: "Karnataka AO Full Mock Exam 2024",
    duration: 120,
    questions: Array.from({ length: 100 }, (_, i) => ({
      question: `Question ${i + 1}: Which irrigation saves maximum water?`,
      options: ["Flood", "Drip", "Overflow", "Canal"],
      answer: "Drip",
    })),
  },
  {
    title: "Karnataka AO Full Mock Exam 2023",
    duration: 120,
    questions: Array.from({ length: 100 }, (_, i) => ({
      question: `Question ${i + 1}: Which crop is widely grown in Karnataka?`,
      options: ["Ragi", "Snow", "Tulip", "Pine"],
      answer: "Ragi",
    })),
  },
];

export default function AOPrepTracker() {
  const [activePage, setActivePage] = useState("dashboard");
  const [data, setData] = useState(studyPlan);

  const [selectedTest, setSelectedTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [timeLeft, setTimeLeft] = useState(7200);

  useEffect(() => {
    const saved = localStorage.getItem("ao-progress");

    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("ao-progress", JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    if (!selectedTest) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [selectedTest]);

  const toggleDone = (index) => {
    const updated = [...data];
    updated[index].done = !updated[index].done;
    setData(updated);
  };

  const progress = Math.round(
    (data.filter((d) => d.done).length / data.length) * 100
  );

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const submitTest = () => {
    if (!selectedTest) return;

    let total = 0;

    selectedTest.questions.forEach((q, idx) => {
      if (answers[idx] === q.answer) {
        total++;
      }
    });

    setScore(`${total} / ${selectedTest.questions.length}`);
  };

  return (
    <div className="min-h-screen bg-black text-white flex">

      {/* Sidebar */}
      <aside className="w-72 bg-[#0a0a0a] border-r border-gray-800 p-6 hidden md:block">

        <h1 className="text-2xl font-bold mb-10 text-green-400">
          🌱 AO Portal
        </h1>

        <nav className="space-y-3">

          <button
            onClick={() => setActivePage("dashboard")}
            className={`w-full text-left p-4 rounded-xl transition ${
              activePage === "dashboard"
                ? "bg-green-600"
                : "bg-[#111] hover:bg-gray-800"
            }`}
          >
            📊 Dashboard
          </button>

          <button
            onClick={() => setActivePage("study")}
            className={`w-full text-left p-4 rounded-xl transition ${
              activePage === "study"
                ? "bg-green-600"
                : "bg-[#111] hover:bg-gray-800"
            }`}
          >
            📅 Study Plan
          </button>

          <button
            onClick={() => setActivePage("mock")}
            className={`w-full text-left p-4 rounded-xl transition ${
              activePage === "mock"
                ? "bg-green-600"
                : "bg-[#111] hover:bg-gray-800"
            }`}
          >
            📝 Mock Exams
          </button>

          <button
            onClick={() => setActivePage("resources")}
            className={`w-full text-left p-4 rounded-xl transition ${
              activePage === "resources"
                ? "bg-green-600"
                : "bg-[#111] hover:bg-gray-800"
            }`}
          >
            📚 Resources
          </button>

        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 overflow-auto">

        <div className="max-w-7xl mx-auto">

          <h1 className="text-4xl font-bold mb-8">
            Karnataka AO Exam Dashboard
          </h1>

          {/* Dashboard */}
          {activePage === "dashboard" && (
            <>

              {/* Stats */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">

                <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6">
                  <p className="text-gray-400 mb-2">
                    Overall Progress
                  </p>

                  <h2 className="text-4xl font-bold text-green-400">
                    {progress}%
                  </h2>
                </div>

                <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6">
                  <p className="text-gray-400 mb-2">
                    Mock Exams
                  </p>

                  <h2 className="text-4xl font-bold text-blue-400">
                    3
                  </h2>
                </div>

                <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6">
                  <p className="text-gray-400 mb-2">
                    Study Days
                  </p>

                  <h2 className="text-4xl font-bold text-yellow-400">
                    30
                  </h2>
                </div>

              </div>

              {/* Quick Study Plan */}
              <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6 mb-8">

                <div className="flex justify-between items-center mb-6">

                  <h2 className="text-2xl font-bold">
                    📅 Today's Study Plan
                  </h2>

                  <button
                    onClick={() => setActivePage("study")}
                    className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl"
                  >
                    View Full Plan
                  </button>

                </div>

                <div className="grid gap-4">

                  {data.slice(0, 5).map((item, index) => (
                    <div
                      key={index}
                      className="border border-gray-800 rounded-xl p-4 flex items-center justify-between"
                    >

                      <div>
                        <p className="text-gray-400 text-sm">
                          {item.day}
                        </p>

                        <h3 className="text-lg font-semibold">
                          {item.subject1}
                        </h3>

                        <p className="text-gray-500">
                          {item.subject2}
                        </p>
                      </div>

                      <input
                        type="checkbox"
                        checked={item.done}
                        onChange={() => toggleDone(index)}
                        className="w-5 h-5 accent-green-500"
                      />

                    </div>
                  ))}

                </div>

              </div>

              {/* Quick Mock Tests */}
              <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6">

                <div className="flex justify-between items-center mb-6">

                  <h2 className="text-2xl font-bold">
                    📝 Quick Mock Exams
                  </h2>

                  <button
                    onClick={() => setActivePage("mock")}
                    className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl"
                  >
                    Open Exams
                  </button>

                </div>

                <div className="grid md:grid-cols-3 gap-4">

                  {mockTests.map((test, idx) => (
                    <div
                      key={idx}
                      className="border border-gray-800 rounded-xl p-5"
                    >

                      <h3 className="text-xl font-semibold mb-2">
                        {test.title}
                      </h3>

                      <p className="text-gray-400">
                        100 Questions • 2 Hours
                      </p>

                    </div>
                  ))}

                </div>

              </div>

            </>
          )}

          {/* Study Page */}
          {activePage === "study" && (
            <div className="overflow-auto border border-gray-800 rounded-2xl bg-[#0a0a0a]">

              <table className="w-full text-sm">

                <thead>
                  <tr className="bg-gray-900">
                    <th className="p-4">Day</th>
                    <th className="p-4">Subject 1</th>
                    <th className="p-4">Subject 2</th>
                    <th className="p-4">Done</th>
                  </tr>
                </thead>

                <tbody>
                  {data.map((item, index) => (
                    <tr
                      key={index}
                      className="border-t border-gray-800"
                    >
                      <td className="p-4">{item.day}</td>

                      <td className="p-4">{item.subject1}</td>

                      <td className="p-4">{item.subject2}</td>

                      <td className="p-4 text-center">
                        <input
                          type="checkbox"
                          checked={item.done}
                          onChange={() => toggleDone(index)}
                          className="w-5 h-5 accent-green-500"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>

            </div>
          )}

          {/* Resources */}
          {activePage === "resources" && (
            <div className="grid md:grid-cols-2 gap-4">

              {resources.map((resource, idx) => (
                <a
                  key={idx}
                  href={resource.link}
                  target="_blank"
                  className="border border-gray-700 rounded-2xl p-6 hover:bg-gray-900 transition"
                >
                  <h2 className="text-2xl font-semibold">
                    {resource.title}
                  </h2>
                </a>
              ))}

            </div>
          )}

          {/* Mock Tests */}
          {activePage === "mock" && (
            <>
              {!selectedTest && (
                <div className="grid md:grid-cols-3 gap-4">

                  {mockTests.map((test, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedTest(test);
                        setCurrentQuestion(0);
                        setAnswers({});
                        setScore(null);
                        setTimeLeft(test.duration * 60);
                      }}
                      className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6 text-left hover:border-green-500 transition"
                    >

                      <h2 className="text-2xl font-bold mb-2">
                        {test.title}
                      </h2>

                      <p className="text-gray-400">
                        100 Questions • 2 Hours
                      </p>

                    </button>
                  ))}

                </div>
              )}

              {selectedTest && (
                <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6">

                  <div className="flex justify-between items-center mb-8">

                    <h2 className="text-3xl font-bold">
                      {selectedTest.title}
                    </h2>

                    <div className="bg-red-600 px-4 py-2 rounded-xl font-bold">
                      ⏱ {formatTime(timeLeft)}
                    </div>

                  </div>

                  {/* Palette */}
                  <div className="grid grid-cols-5 md:grid-cols-10 gap-2 mb-8">

                    {selectedTest.questions.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentQuestion(idx)}
                        className={`p-2 rounded-lg ${
                          answers[idx]
                            ? "bg-green-600"
                            : "bg-gray-800"
                        }`}
                      >
                        {idx + 1}
                      </button>
                    ))}

                  </div>

                  {/* Question */}
                  <div className="mb-8">

                    <p className="text-xl font-semibold mb-6">
                      Q{currentQuestion + 1}.{" "}
                      {
                        selectedTest.questions[currentQuestion]
                          .question
                      }
                    </p>

                    <div className="grid gap-3">

                      {selectedTest.questions[
                        currentQuestion
                      ].options.map((opt, oIdx) => (
                        <label
                          key={oIdx}
                          className="border border-gray-700 rounded-xl p-4 hover:bg-gray-900 cursor-pointer"
                        >

                          <input
                            type="radio"
                            name={`question-${currentQuestion}`}
                            value={opt}
                            checked={
                              answers[currentQuestion] === opt
                            }
                            onChange={() =>
                              setAnswers({
                                ...answers,
                                [currentQuestion]: opt,
                              })
                            }
                            className="mr-3"
                          />

                          {opt}

                        </label>
                      ))}

                    </div>

                  </div>

                  {/* Navigation */}
                  <div className="flex flex-wrap gap-3">

                    <button
                      onClick={() =>
                        setCurrentQuestion((prev) =>
                          Math.max(prev - 1, 0)
                        )
                      }
                      className="bg-gray-700 px-5 py-3 rounded-xl"
                    >
                      Previous
                    </button>

                    <button
                      onClick={() =>
                        setCurrentQuestion((prev) =>
                          Math.min(
                            prev + 1,
                            selectedTest.questions.length - 1
                          )
                        )
                      }
                      className="bg-blue-600 px-5 py-3 rounded-xl"
                    >
                      Next
                    </button>

                    <button
                      onClick={submitTest}
                      className="bg-green-600 px-5 py-3 rounded-xl"
                    >
                      Submit Test
                    </button>

                  </div>

                  {score && (
                    <div className="mt-8 border border-green-700 rounded-2xl p-6 bg-green-950">

                      <h3 className="text-3xl font-bold text-green-400 mb-3">
                        ✅ Exam Completed
                      </h3>

                      <p className="text-xl">
                        Score: {score}
                      </p>

                    </div>
                  )}

                </div>
              )}
            </>
          )}

        </div>

      </main>

    </div>
  );
}