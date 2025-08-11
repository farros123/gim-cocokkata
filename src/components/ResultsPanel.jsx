import React from "react";

export default function ResultsPanel({ studentResults, onBack }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 Hasil Peserta Didik</h2>
      <div className="space-y-4">
        {studentResults.length === 0 ? (
          <div className="text-center text-gray-500 py-8">Belum ada hasil.</div>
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

      <div className="mt-6 text-center">
        <button onClick={onBack} className="bg-indigo-600 text-white px-6 py-2 rounded-lg">🔄 Kembali ke Menu</button>
      </div>
    </div>
  );
}
