
import React, { useState, useMemo } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { Student, TeachingLog, MONTHS } from '../types';

interface MonthlyRecapTabProps {
  students: Student[];
  logs: TeachingLog[];
}

const MonthlyRecapTab: React.FC<MonthlyRecapTabProps> = ({ students, logs }) => {
  const now = new Date();
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [viewYear, setViewYear] = useState(now.getFullYear());

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    // 0 = Sun, 1 = Mon, ...
    let day = new Date(year, month, 1).getDay();
    // Adjust to 0 = Mon, 6 = Sun
    return day === 0 ? 6 : day - 1;
  };

  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const logDate = new Date(log.date);
      return (
        log.studentId === selectedStudentId &&
        logDate.getMonth() === viewMonth &&
        logDate.getFullYear() === viewYear
      );
    });
  }, [logs, selectedStudentId, viewMonth, viewYear]);

  const daysWithTeaching = useMemo(() => {
    const set = new Set();
    filteredLogs.forEach(log => set.add(new Date(log.date).getDate()));
    return set;
  }, [filteredLogs]);

  const totalMeetings = daysWithTeaching.size;

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(viewMonth, viewYear);
    const startOffset = getFirstDayOfMonth(viewMonth, viewYear);
    const calendarDays = [];

    // Empty slots
    for (let i = 0; i < startOffset; i++) {
      calendarDays.push(<div key={`empty-${i}`} className="h-12"></div>);
    }

    // Actual days
    for (let day = 1; day <= daysInMonth; day++) {
      const hasTeaching = daysWithTeaching.has(day);
      calendarDays.push(
        <div 
          key={day} 
          className={`h-12 flex flex-col items-center justify-center rounded-lg border border-gray-50 text-sm transition-all ${
            hasTeaching ? 'bg-blue-600 text-white font-bold shadow-md' : 'bg-white text-gray-700'
          }`}
        >
          {day}
          {hasTeaching && <div className="w-1 h-1 bg-white rounded-full mt-0.5" />}
        </div>
      );
    }

    return calendarDays;
  };

  const selectedStudentName = students.find(s => s.id === selectedStudentId)?.name || 'Pilih Siswa';

  return (
    <div className="space-y-6">
      <section className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
        <label className="block text-xs font-medium text-gray-500 mb-1">Pilih Siswa untuk Rekap</label>
        <select 
          value={selectedStudentId}
          onChange={(e) => setSelectedStudentId(e.target.value)}
          className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none bg-white mb-2"
        >
          <option value="">-- Pilih Siswa --</option>
          {students.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        {selectedStudentId && (
          <div className="text-center mt-2">
            <span className="text-blue-600 font-bold text-lg">{selectedStudentName}</span>
          </div>
        )}
      </section>

      {selectedStudentId ? (
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <button onClick={handlePrevMonth} className="p-2 bg-gray-50 rounded-full active:bg-gray-100">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="text-center">
              <h3 className="font-bold text-gray-800">{MONTHS[viewMonth]} {viewYear}</h3>
              <p className="text-xs text-blue-500 font-semibold">{totalMeetings} Pertemuan</p>
            </div>
            <button onClick={handleNextMonth} className="p-2 bg-gray-50 rounded-full active:bg-gray-100">
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((day, idx) => (
              <div key={idx} className="text-[10px] font-bold text-gray-400 py-1">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {renderCalendar()}
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-50">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Total Pertemuan Bulan Ini:</span>
              <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                {totalMeetings} Kali
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400 bg-white rounded-2xl border border-dashed border-gray-200">
          <CalendarIcon className="w-12 h-12 mb-3 opacity-20" />
          <p>Pilih siswa untuk melihat kalender mengajar</p>
        </div>
      )}
    </div>
  );
};

export default MonthlyRecapTab;
