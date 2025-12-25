
import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  BookOpen, 
  Clock, 
  Settings, 
  Plus,
  Trash2,
  ChevronLeft,
  ChevronRight,
  User,
  GraduationCap
} from 'lucide-react';
import { Student, WeeklySchedule, TeachingLog, TabType } from './types';
import DailyLogTab from './tabs/DailyLogTab';
import MonthlyRecapTab from './tabs/MonthlyRecapTab';
import WeeklyScheduleTab from './tabs/WeeklyScheduleTab';
import SettingsTab from './tabs/SettingsTab';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('harian');
  const [students, setStudents] = useState<Student[]>([]);
  const [schedules, setSchedules] = useState<WeeklySchedule[]>([]);
  const [logs, setLogs] = useState<TeachingLog[]>([]);

  // Load data from Local Storage
  useEffect(() => {
    const savedStudents = localStorage.getItem('students');
    const savedSchedules = localStorage.getItem('schedules');
    const savedLogs = localStorage.getItem('logs');

    if (savedStudents) setStudents(JSON.parse(savedStudents));
    if (savedSchedules) setSchedules(JSON.parse(savedSchedules));
    if (savedLogs) setLogs(JSON.parse(savedLogs));
  }, []);

  // Save data to Local Storage whenever state changes
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('schedules', JSON.stringify(schedules));
  }, [schedules]);

  useEffect(() => {
    localStorage.setItem('logs', JSON.stringify(logs));
  }, [logs]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'harian':
        return (
          <DailyLogTab 
            students={students} 
            logs={logs} 
            setLogs={setLogs} 
          />
        );
      case 'rekap':
        return (
          <MonthlyRecapTab 
            students={students} 
            logs={logs} 
          />
        );
      case 'jadwal':
        return (
          <WeeklyScheduleTab 
            students={students} 
            schedules={schedules} 
          />
        );
      case 'pengaturan':
        return (
          <SettingsTab 
            students={students} 
            setStudents={setStudents}
            schedules={schedules}
            setSchedules={setSchedules}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 max-w-md mx-auto relative shadow-xl ring-1 ring-gray-200">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          <GraduationCap className="w-8 h-8" />
          <h1 className="text-xl font-bold tracking-tight">Journal Mengajar</h1>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 pb-24 overflow-y-auto px-4 py-6 hide-scrollbar">
        {renderTabContent()}
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-1 flex justify-around items-center z-50 max-w-md mx-auto">
        <NavButton 
          active={activeTab === 'harian'} 
          onClick={() => setActiveTab('harian')} 
          icon={<BookOpen className="w-6 h-6" />} 
          label="Harian" 
        />
        <NavButton 
          active={activeTab === 'rekap'} 
          onClick={() => setActiveTab('rekap')} 
          icon={<Calendar className="w-6 h-6" />} 
          label="Rekap" 
        />
        <NavButton 
          active={activeTab === 'jadwal'} 
          onClick={() => setActiveTab('jadwal')} 
          icon={<Clock className="w-6 h-6" />} 
          label="Jadwal" 
        />
        <NavButton 
          active={activeTab === 'pengaturan'} 
          onClick={() => setActiveTab('pengaturan')} 
          icon={<Settings className="w-6 h-6" />} 
          label="Data" 
        />
      </nav>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full transition-all duration-200 ${
      active ? 'text-blue-600 scale-110' : 'text-gray-400'
    }`}
  >
    {icon}
    <span className="text-[10px] mt-1 font-medium">{label}</span>
  </button>
);

export default App;
