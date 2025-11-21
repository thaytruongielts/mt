import React, { useState, useMemo, useCallback } from 'react';
import { Check, X, RotateCcw, GraduationCap, BookOpen, Trophy, Info } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { EXERCISE_SECTIONS } from './constants';
import { Section, UserAnswers } from './types';

// --- Helper Components ---

const Input = ({ 
  value, 
  onChange, 
  status, 
  placeholder = "...",
  className = ""
}: { 
  value: string; 
  onChange: (val: string) => void; 
  status: 'idle' | 'correct' | 'incorrect';
  placeholder?: string;
  className?: string;
}) => {
  let borderColor = "border-gray-300 focus:border-primary focus:ring-primary";
  let bgColor = "bg-white";

  if (status === 'correct') {
    borderColor = "border-green-500 text-green-700";
    bgColor = "bg-green-50";
  } else if (status === 'incorrect') {
    borderColor = "border-red-500 text-red-700";
    bgColor = "bg-red-50";
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`mx-1.5 inline-block w-16 text-center border-b-2 border-t-0 border-l-0 border-r-0 focus:ring-0 outline-none rounded-none transition-colors text-lg font-medium ${borderColor} ${bgColor} ${className}`}
      placeholder={placeholder}
      autoComplete="off"
    />
  );
};

const ResultIcon = ({ status }: { status: 'correct' | 'incorrect' | 'idle' }) => {
  if (status === 'idle') return null;
  return status === 'correct' ? (
    <Check className="w-5 h-5 text-green-600 inline align-middle ml-1" />
  ) : (
    <X className="w-5 h-5 text-red-600 inline align-middle ml-1" />
  );
};

// --- Main App ---

function App() {
  const [activeSectionId, setActiveSectionId] = useState(EXERCISE_SECTIONS[0].id);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [submittedSections, setSubmittedSections] = useState<Record<string, boolean>>({});
  const [showSummary, setShowSummary] = useState(false);

  const handleAnswerChange = useCallback((sectionId: string, questionId: number, blankIndex: number, value: string) => {
    if (submittedSections[sectionId]) return; // Prevent editing after submit

    setUserAnswers(prev => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        [questionId]: {
          ...prev[sectionId]?.[questionId],
          [blankIndex]: value
        }
      }
    }));
  }, [submittedSections]);

  const handleSubmitSection = (sectionId: string) => {
    setSubmittedSections(prev => ({ ...prev, [sectionId]: true }));
  };

  const handleResetSection = (sectionId: string) => {
    setSubmittedSections(prev => {
      const next = { ...prev };
      delete next[sectionId];
      return next;
    });
    setUserAnswers(prev => {
      const next = { ...prev };
      delete next[sectionId];
      return next;
    });
  };

  const activeSection = EXERCISE_SECTIONS.find(s => s.id === activeSectionId) || EXERCISE_SECTIONS[0];
  const isSubmitted = !!submittedSections[activeSectionId];

  // Calculate Stats for Summary
  const stats = useMemo(() => {
    let totalCorrect = 0;
    let totalQuestions = 0;
    let attempted = 0;

    EXERCISE_SECTIONS.forEach(section => {
      section.questions.forEach(q => {
        q.answers.forEach((ans, index) => {
          totalQuestions++;
          const userAns = userAnswers[section.id]?.[q.id]?.[index]?.trim().toLowerCase();
          if (userAns) attempted++;
          if (submittedSections[section.id]) {
            if (userAns === ans.toLowerCase()) {
              totalCorrect++;
            }
          }
        });
      });
    });
    return { totalCorrect, totalQuestions, attempted };
  }, [userAnswers, submittedSections]);
  
  // Calculate Stats for Active Section (Score out of 10)
  const activeSectionStats = useMemo(() => {
    let correct = 0;
    let total = 0;
    
    if (activeSection) {
        activeSection.questions.forEach(q => {
            q.answers.forEach((ans, idx) => {
                total++;
                const userAns = userAnswers[activeSection.id]?.[q.id]?.[idx]?.trim().toLowerCase();
                if (submittedSections[activeSection.id] && userAns === ans.toLowerCase()) {
                    correct++;
                }
            });
        });
    }

    const score = total === 0 ? 0 : (correct / total) * 10;
    return { correct, total, score };
  }, [activeSection, userAnswers, submittedSections]);


  const pieData = [
    { name: 'Correct', value: stats.totalCorrect, color: '#10B981' },
    { name: 'Incorrect', value: (stats.totalQuestions - stats.totalCorrect), color: '#EF4444' }
  ];

  // Render Question Helper
  const renderQuestion = (section: Section, q: any, idx: number) => {
    const isSectionSubmitted = !!submittedSections[section.id];
    
    return (
      <div key={q.id} className="mb-8 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-start gap-3">
          <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-blue-50 text-blue-600 rounded-full font-bold text-sm mt-1">
            {q.id}
          </span>
          <div className="flex-grow leading-loose text-lg text-gray-800">
            {q.segments.map((segment: string, segIdx: number) => {
              // Logic to handle blank mapping
              const blankIndex = segIdx;
              
              // Should we render an input after this segment?
              if (blankIndex >= q.answers.length) {
                return <span key={segIdx}>{segment}</span>;
              }

              const currentAns = userAnswers[section.id]?.[q.id]?.[blankIndex] || '';
              const correctAns = q.answers[blankIndex];
              const explanation = q.explanations[blankIndex];
              
              let status: 'idle' | 'correct' | 'incorrect' = 'idle';
              if (isSectionSubmitted) {
                status = currentAns.trim().toLowerCase() === correctAns.toLowerCase() ? 'correct' : 'incorrect';
              }

              return (
                <React.Fragment key={segIdx}>
                  <span>{segment}</span>
                  <span className="relative inline-block group">
                    <Input
                      value={currentAns}
                      onChange={(val) => handleAnswerChange(section.id, q.id, blankIndex, val)}
                      status={status}
                    />
                    <ResultIcon status={status} />
                    
                    {/* Tooltip Feedback for submitted answers - UPDATED: No correct answer text */}
                    {isSectionSubmitted && status === 'incorrect' && (
                      <div className="absolute z-10 bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 bg-gray-800 text-white text-xs rounded px-2 py-1 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="font-bold text-red-400">Incorrect</span>
                        <br/>
                        <span className="italic opacity-75">{explanation}</span>
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
                      </div>
                    )}
                  </span>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Detailed Explanation Box - UPDATED: No correct answer text */}
        {isSectionSubmitted && (
          <div className="mt-3 ml-11 p-3 bg-gray-50 rounded-lg text-sm border border-gray-200">
            <div className="font-semibold text-gray-700 mb-1 flex items-center gap-2">
               <Info size={16} /> Explanation:
            </div>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              {q.explanations.map((exp: string, i: number) => (
                <li key={i}>
                  Blank {i + 1}: {exp}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Article Master</h1>
              <p className="text-xs text-gray-500 font-medium">a / an / the / Ø</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setShowSummary(true)}
              className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors"
            >
              <Trophy size={18} />
              Progress
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-4xl mx-auto w-full px-4 py-8">
        
        {/* Summary View */}
        {showSummary ? (
          <div className="space-y-6 animate-in fade-in duration-300">
             <button 
                onClick={() => setShowSummary(false)}
                className="mb-4 text-sm text-gray-500 hover:text-gray-900 underline"
              >
                &larr; Back to Exercises
              </button>

            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <h2 className="text-2xl font-bold mb-2">Your Performance</h2>
              <p className="text-gray-500">Overall accuracy across all sections</p>
              
              <div className="h-64 w-full mt-4">
                 {stats.totalQuestions > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" height={36}/>
                    </PieChart>
                  </ResponsiveContainer>
                 ) : (
                   <div className="h-full flex items-center justify-center text-gray-400">No data yet</div>
                 )}
              </div>
              <div className="mt-4 text-3xl font-bold text-gray-800">
                 {stats.totalCorrect} <span className="text-gray-400 text-xl">/ {stats.totalQuestions}</span>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl">
               <h3 className="font-bold text-blue-900 mb-2">Tips & Tricks</h3>
               <ul className="list-disc pl-5 text-blue-800 space-y-2">
                 <li><strong>A/An:</strong> Used for non-specific, singular countable nouns. 'An' before vowel *sounds*.</li>
                 <li><strong>The:</strong> Used for specific items, unique items (Sun, Moon), or second mentions.</li>
                 <li><strong>Ø (No Article):</strong> Used for plural general nouns, uncountable nouns (water, milk), and most proper nouns.</li>
               </ul>
            </div>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="flex overflow-x-auto pb-4 mb-6 gap-2 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
              {EXERCISE_SECTIONS.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSectionId(section.id)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeSectionId === section.id
                      ? 'bg-primary text-white shadow-md transform scale-105'
                      : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  {section.title.split(':')[0]}
                  {submittedSections[section.id] && <Check className="inline ml-1 w-3 h-3" />}
                </button>
              ))}
            </div>

            {/* Active Section Header */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800">{activeSection.title}</h2>
              {activeSection.subtitle && <p className="text-gray-500 mt-1">{activeSection.subtitle}</p>}
              <div className="mt-4 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg flex items-start gap-3">
                <BookOpen className="text-indigo-600 w-5 h-5 mt-0.5" />
                <p className="text-indigo-900 text-sm font-medium">{activeSection.instruction}</p>
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-2">
              {activeSection.questions.map((q, idx) => renderQuestion(activeSection, q, idx))}
            </div>

            {/* Action Bar */}
            <div className="sticky bottom-6 mt-8 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex justify-between items-center z-40">
              <div className="text-sm font-medium text-gray-500">
                {isSubmitted ? (
                  <div className="flex items-center gap-4">
                     <span className="text-green-600 flex items-center gap-1">
                      <Check size={16} /> Section Completed
                    </span>
                    <span className="text-lg font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-100">
                      Score: {parseFloat(activeSectionStats.score.toFixed(1))} / 10
                    </span>
                  </div>
                ) : (
                  <span>Complete all blanks to check</span>
                )}
              </div>
              
              <div className="flex gap-3">
                {isSubmitted && (
                  <button
                    onClick={() => handleResetSection(activeSectionId)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 font-medium transition-colors"
                  >
                    <RotateCcw size={18} />
                    Retry
                  </button>
                )}
                
                {!isSubmitted && (
                  <button
                    onClick={() => handleSubmitSection(activeSectionId)}
                    className="flex items-center gap-2 px-6 py-2 rounded-lg bg-primary hover:bg-indigo-700 text-white font-medium shadow-lg shadow-indigo-200 transition-all active:scale-95"
                  >
                    Check Answers
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;