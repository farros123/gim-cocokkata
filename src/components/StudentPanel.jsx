import React, { useState, useEffect } from "react";

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function StudentPanel({ questions, setStudentResults, setCurrentView, currentStudentName, setCurrentStudentName, isAdminLoggedIn }) {
  const [name, setName] = useState(currentStudentName || "");
  const [started, setStarted] = useState(false);
  const [shuffledTerms, setShuffledTerms] = useState([]);
  const [shuffledDefs, setShuffledDefs] = useState([]);
  const [currentMatches, setCurrentMatches] = useState({}); // {definition: term}
  const [score, setScore] = useState(0);

  useEffect(()=>{
    setScore(Object.values(currentMatches).reduce((acc, termMatched)=> {
      // calculate current correct
      return acc;
    }, 0));
  }, [currentMatches]);

  function startAnswering() {
    if (!name.trim()) {
      alert("Mohon masukkan nama terlebih dahulu");
      return;
    }
    setCurrentStudentName(name);
    setStarted(true);
    const sQ = shuffle(questions);
    const sD = shuffle(questions);
    setShuffledTerms(sQ);
    setShuffledDefs(sD);
    setCurrentMatches({});
    setScore(0);
  }

  function dragStart(e, term) {
    e.dataTransfer.setData("text/plain", term);
  }

  function dragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add("drag-over");
  }

  function dragLeave(e) {
    e.currentTarget.classList.remove("drag-over");
  }

  function drop(e, defObj) {
    e.preventDefault();
    e.currentTarget.classList.remove("drag-over");
    const draggedTerm = e.dataTransfer.getData("text/plain");
    const definition = defObj.definition;
    const correctTerm = defObj.term;

    setCurrentMatches(prev => {
      // if some definition already had a match, restore it (display handled by rendering)
      const newMatches = { ...prev, [definition]: draggedTerm };
      // update score
      const correctCount = Object.keys(newMatches).reduce((acc, def) => {
        const matched = newMatches[def];
        const correctForDef = questions.find(q => q.definition === def)?.term;
        if (matched === correctForDef) return acc + 1;
        return acc;
      }, 0);
      setScore(correctCount);
      return newMatches;
    });

    // hide the dragged term visually by filtering in render
  }

  function submitAnswers() {
    if (Object.keys(currentMatches).length < questions.length) {
      if (!confirm("Anda belum mencocokkan semua soal. Yakin ingin menyelesaikan?")) return;
    }

    let correct = 0;
    const total = questions.length;
    const details = questions.map(q => {
      const userAnswer = currentMatches[q.definition] || "Tidak dijawab";
      const isCorrect = userAnswer === q.term;
      if (isCorrect) correct++;
      return {
        term: q.term,
        definition: q.definition,
        userAnswer,
        isCorrect
      };
    });

    const scorePercent = Math.round((correct / total) * 100);

    const result = {
      name: name.trim(),
      score: scorePercent,
      correct,
      total,
      details,
      timestamp: new Date().toLocaleString('id-ID')
    };

    setStudentResults(prev => [result, ...prev]);

    // if admin logged in, nothing else needed — admin panel reads from shared state
    setCurrentView("results");
  }

  function resetToMenu() {
    setCurrentView("menu");
  }

  return (
    <div>
      {!started ? (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <button onClick={resetToMenu} className="bg-gray-500 text-white px-4 py-2 rounded-lg">← Kembali ke Menu</button>
          </div>
          <h2 className="text-2xl font-bold mb-4">👨‍🎓 Informasi Peserta</h2>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
              <input value={name} onChange={e=>setName(e.target.value)} onKeyDown={(e)=>{ if(e.key==='Enter') startAnswering();}} className="w-full px-3 py-2 border rounded-lg" placeholder="Masukkan nama Anda..." />
            </div>
            <button onClick={startAnswering} className="bg-blue-600 text-white px-6 py-2 rounded-lg">Mulai Mengerjakan</button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">🎮 Area Permainan</h2>
            <div className="text-right">
              <div className="text-sm text-gray-600">Peserta: <span className="font-medium">{name}</span></div>
              <div className="text-sm text-gray-600">Skor: <span className="font-bold text-indigo-600">{score}</span></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">📚 Istilah</h3>
              <div className="space-y-3">
                {shuffledTerms.map((q, idx) => {
                  // hide if matched
                  const alreadyMatched = Object.values(currentMatches).includes(q.term);
                  return (
                    <div key={idx} draggable={!alreadyMatched} onDragStart={(e)=>dragStart(e, q.term)} className={`drag-item bg-blue-100 border-2 border-blue-300 rounded-lg p-4 cursor-move hover:shadow-md ${alreadyMatched ? 'opacity-30 pointer-events-none' : ''}`}>
                      <div className="font-medium text-blue-800">{q.term}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">📖 Definisi</h3>
              <div className="space-y-3">
                {shuffledDefs.map((q, idx) => {
                  const matchedTerm = currentMatches[q.definition];
                  const isCorrect = matchedTerm === q.term;
                  return (
                    <div key={idx}
                         onDragOver={dragOver}
                         onDrop={(e)=>drop(e, q)}
                         onDragLeave={dragLeave}
                         className={`drop-zone bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-4 min-h-[60px] flex items-center justify-between ${matchedTerm ? (isCorrect ? 'matched' : 'wrong') : ''}`}
                    >
                      <div className="text-gray-600">{q.definition}</div>
                      <div className="ml-4">
                        {matchedTerm ? <span className="ml-2 px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-medium">{matchedTerm}</span> : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button onClick={submitAnswers} className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg">✅ Selesai & Lihat Hasil</button>
          </div>
        </div>
      )}
    </div>
  );
}
