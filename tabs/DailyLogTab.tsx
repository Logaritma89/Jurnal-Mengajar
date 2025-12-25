
import React, { useState } from 'react';
import { Plus, Trash2, Calendar as CalendarIcon, User } from 'lucide-react';
import { Student, TeachingLog } from '../types';

interface DailyLogTabProps {
  students: Student[];
  logs: TeachingLog[];
  setLogs: React.Dispatch<React.SetStateAction<TeachingLog[]>>;
}

const DailyLogTab: React.FC<DailyLogTabProps> = ({ students, logs, setLogs }) => {
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const handleAddLog = () => {
    if (!selectedStudent) return;
    
    const newLog: TeachingLog = {
      id: crypto.randomUUID(),
      studentId: selectedStudent,
      date: selectedDate,
    };

    setLogs([newLog, ...logs]);
    setSelectedStudent('');
  };

  const handleDeleteLog = (id: string) => {
    setLogs(logs.filter(log => log.id !== id));
  };

  const getStudentName = (id: string) => {
    return students.find(s => s.id === id)?.name || 'Siswa dihapus';
  };

  const logsToday = logs.filter(log => log.date === selectedDate);

  return (
    <div className="space-y-6">
      <section className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
          <Plus className="w-5 h-5 text-blue-500" /> Catat Mengajar
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Tanggal</label>
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Nama Siswa</label>
            <select 
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            >
              <option value="">Pilih Siswa</option>
              {students.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <button 
            onClick={handleAddLog}
            disabled={!selectedStudent}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-blue-100 active:scale-95 disabled:opacity-50 transition-all"
          >
            Simpan Catatan
          </button>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
          Log Hari Ini ({selectedDate})
        </h3>
        
        <div className="space-y-3">
          {logsToday.length === 0 ? (
            <div className="text-center py-10 text-gray-400 bg-white rounded-2xl border border-dashed border-gray-200">
              Belum ada catatan untuk hari ini
            </div>
          ) : (
            logsToday.map(log => (
              <div key={log.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    {getStudentName(log.studentId).charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{getStudentName(log.studentId)}</p>
                    <p className="text-xs text-gray-400">Selesai mengajar</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleDeleteLog(log.id)}
                  className="p-2 text-gray-300 hover:text-red-500 active:scale-90 transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default DailyLogTab;
