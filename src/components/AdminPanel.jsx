import React, { useState, useEffect } from "react";

export default function AdminPanel({ questions, setQuestions, studentResults, setIsGamePublished, onLogout }) {
  const [term, setTerm] = useState("");
  const [definition, setDefinition] = useState("");
  const [gameStatus, setGameStatus] = useState(false);

  useEffect(()=> {
    setIsGamePublished(gameStatus);
  }, [gameStatus, setIsGamePublished]);

  function addQuestion() {
    if (!term.trim() || !definition.trim()) {
      alert("Mohon isi kedua field: istilah dan definisi");
      return;
    }
    setQuestions(prev => [...prev, { term: term.trim(), definition: definition.trim() }]);
    setTerm(""); setDefinition("");
  }

  function clearQuestions() {
    if (!confirm("Yakin ingin menghapus semua soal?")) return;
    setQuestions([]);
  }

  function publishGame() {
    if (questions.length < 2) {
      alert("Minimal harus ada 2 soal untuk mempublikasikan game");
      return;
    }
    setGameStatus(true);
    alert("Game berhasil dipublikasikan! Siswa sekarang dapat mengakses game.");
  }

  function unpublishGame() {
    setGameStatus(false);
    alert("Game dibatalkan publikasinya.");
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">📝 Panel Admin - Buat Soal</h2>
          <button onClick={onLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg">🚪 Logout</button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Istilah/Term</label>
            <input value={term} onChange={e=>setTerm(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="Masukkan istilah..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Definisi</label>
            <input value={definition} onChange={e=>setDefinition(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="Masukkan definisi..." onKeyDown={(e)=>{ if(e.key==='Enter') addQuestion();}} />
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          <button onClick={addQuestion} className="bg-indigo-600 text-white px-6 py-2 rounded-lg">➕ Tambah Soal</button>
          <button onClick={clearQuestions} className="bg-red-600 text-white px-6 py-2 rounded-lg">🗑️ Hapus Semua</button>
          {!gameStatus ? (
            <button onClick={publishGame} className="bg-green-600 text-white px-6 py-2 rounded-lg">🚀 Publikasikan Game</button>
          ) : (
            <button onClick={unpublishGame} className="bg-yellow-500 text-white px-6 py-2 rounded-lg">⏸ Batalkan Publikasi</button>
          )}
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-medium text-gray-700 mb-2">Soal yang Sudah Dibuat:</h3>
          <div className="text-sm text-gray-600">
            {questions.length === 0 ? "Belum ada soal. Tambahkan soal terlebih dahulu." : (
              questions.map((q,i)=> (
                <div key={i} className="mb-2 p-2 bg-white rounded border">
                  <strong>{i+1}. {q.term}</strong> → {q.definition}
                </div>
              ))
            )}
          </div>
        </div>

        <div className={gameStatus ? "bg-green-50 border border-green-200 rounded-lg p-4" : "bg-yellow-50 border border-yellow-200 rounded-lg p-4"}>
          <div className="flex items-center">
            <span className={gameStatus ? "text-green-600 mr-2" : "text-yellow-600 mr-2"}>{gameStatus ? "✅" : "⚠️"}</span>
            <span className={gameStatus ? "text-green-800 font-medium" : "text-yellow-800 font-medium"}>
              {gameStatus ? "Game sudah dipublikasikan. Siswa dapat mengakses." : "Game belum dipublikasikan. Siswa belum bisa mengakses."}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 Hasil Peserta Didik</h2>
        <div className="space-y-4">
          {studentResults.length === 0 ? (
            <div className="text-center text-gray-500 py-8">Belum ada peserta yang mengerjakan soal</div>
          ) : (
            studentResults.map((result, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 border">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{result.name}</h3>
                    <p className="text-sm text-gray-600">Dikerjakan: {result.timestamp}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${result.score >= 70 ? 'text-green-600' : result.score >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {result.score}%
                    </div>
                    <div className="text-sm text-gray-600">{result.correct}/{result.total} benar</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-700">Detail Jawaban:</h4>
                  {result.details.map((detail, i) => (
                    <div key={i} className={`flex items-center justify-between p-2 rounded ${detail.isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
                      <div className="flex-1">
                        <strong>{detail.term}</strong> → {detail.definition}
                      </div>
                      <div className="text-sm">
                        Jawaban: <span className="font-medium">{detail.userAnswer}</span> {detail.isCorrect ? '✅' : '❌'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
