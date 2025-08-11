import React, { useState } from "react";
import ModeSelection from "./components/ModeSelection";
import AdminLogin from "./components/AdminLogin";
import AdminPanel from "./components/AdminPanel";
import StudentPanel from "./components/StudentPanel";
import ResultsPanel from "./components/ResultsPanel";

export default function App() {
  const [questions, setQuestions] = useState([
    { term: "Fotosintesis", definition: "Proses pembuatan makanan oleh tumbuhan menggunakan cahaya matahari" },
    { term: "Gravitasi", definition: "Gaya tarik bumi yang menyebabkan benda jatuh ke bawah" },
    { term: "Ekosistem", definition: "Hubungan timbal balik antara makhluk hidup dengan lingkungannya" }
  ]);

  const [studentResults, setStudentResults] = useState([]);
  const [isGamePublished, setIsGamePublished] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState("menu"); // menu | adminLogin | adminPanel | studentPanel | results
  const [currentStudentName, setCurrentStudentName] = useState("");

  const adminCredentials = { username: "admin", password: "guru123" };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="container mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-800 mb-2">🎯 Game Pencocokan Kosakata</h1>
          <p className="text-gray-600">Cocokkan istilah dengan definisi yang tepat</p>
        </header>

        {currentView === "menu" && (
          <ModeSelection
            onAdmin={() => setCurrentView("adminLogin")}
            onStudent={() => {
              if (!isGamePublished) {
                alert("Game belum dipublikasikan oleh admin. Silakan hubungi guru Anda.");
                return;
              }
              setCurrentView("studentPanel");
            }}
          />
        )}

        {currentView === "adminLogin" && (
          <AdminLogin
            adminCredentials={adminCredentials}
            onSuccess={() => {
              setIsAdminLoggedIn(true);
              setCurrentView("adminPanel");
            }}
            onBack={() => setCurrentView("menu")}
          />
        )}

        {currentView === "adminPanel" && (
          <AdminPanel
            questions={questions}
            setQuestions={setQuestions}
            studentResults={studentResults}
            setIsGamePublished={setIsGamePublished}
            onLogout={() => {
              setIsAdminLoggedIn(false);
              setCurrentView("menu");
            }}
          />
        )}

        {currentView === "studentPanel" && (
          <StudentPanel
            questions={questions}
            setStudentResults={setStudentResults}
            setCurrentView={setCurrentView}
            currentStudentName={currentStudentName}
            setCurrentStudentName={setCurrentStudentName}
            isAdminLoggedIn={isAdminLoggedIn}
          />
        )}

        {currentView === "results" && (
          <ResultsPanel
            studentResults={studentResults}
            onBack={() => setCurrentView("menu")}
          />
        )}
      </div>
    </div>
  );
}
