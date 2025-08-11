import React from "react";

export default function ModeSelection({ onAdmin, onStudent }) {
  return (
    <div className="text-center mb-8">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Pilih Mode</h2>
        <div className="space-y-4">
          <button onClick={onAdmin} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium">
            👨‍💼 Mode Admin
          </button>
          <button onClick={onStudent} className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium">
            👨‍🎓 Mode Siswa
          </button>
        </div>
      </div>
    </div>
  );
}
