
import React, { useState } from 'react';
import { Plus, Trash2, Users, Calendar, Clock, UserPlus } from 'lucide-react';
import { Student, WeeklySchedule, DAYS } from '../types';

interface SettingsTabProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  schedules: WeeklySchedule[];
  setSchedules: React.Dispatch<React.SetStateAction<WeeklySchedule[]>>;
}

const SettingsTab: React.FC<SettingsTabProps> = ({ 
  students, 
  setStudents, 
  schedules, 
  setSchedules 
}) => {
  const [newStudentName, setNewStudentName] = useState('');
  const [newSchedule, setNewSchedule] = useState({
    studentId: '',
    day: DAYS[0],
    time: '08:00'
  });

  const handleAddStudent = () => {
    if (!newStudentName.trim()) return;
    const student: Student = {
      id: crypto.randomUUID(),
      name: newStudentName.trim()
    };
    setStudents([...students, student]);
    setNewStudentName('');
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm('Hapus siswa ini? Ini juga akan menghapus jadwal terkait.')) {
      setStudents(students.filter(s => s.id !== id));
      setSchedules(schedules.filter(s => s.studentId !== id));
    }
  };

  const handleAddSchedule = () => {
    if (!newSchedule.studentId) return;
    const schedule: WeeklySchedule = {
      id: crypto.randomUUID(),
      ...newSchedule
    };
    setSchedules([...schedules, schedule]);
  };

  const handleDeleteSchedule = (id: string) => {
    setSchedules(schedules.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Student Management */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-500" /> Kelola Siswa
        </h3>
        
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-2">
          <input 
            type="text"
            placeholder="Nama Siswa Baru"
            value={newStudentName}
            onChange={(e) => setNewStudentName(e.target.value)}
            className="flex-1 p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button 
            onClick={handleAddStudent}
            className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 active:scale-95"
          >
            <UserPlus className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-2">
          {students.map(student => (
            <div key={student.id} className="bg-white p-3 px-4 rounded-xl border border-gray-100 flex items-center justify-between">
              <span className="font-medium text-gray-700">{student.name}</span>
              <button 
                onClick={() => handleDeleteStudent(student.id)}
                className="text-red-400 p-2"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          {students.length === 0 && <p className="text-center text-xs text-gray-400 py-4">Belum ada siswa.</p>}
        </div>
      </section>

      {/* Schedule Management */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-500" /> Kelola Jadwal
        </h3>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-3">
          <select 
            value={newSchedule.studentId}
            onChange={(e) => setNewSchedule({...newSchedule, studentId: e.target.value})}
            className="w-full p-3 rounded-xl border border-gray-200 outline-none bg-white"
          >
            <option value="">Pilih Siswa</option>
            {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          
          <div className="grid grid-cols-2 gap-2">
            <select 
              value={newSchedule.day}
              onChange={(e) => setNewSchedule({...newSchedule, day: e.target.value})}
              className="p-3 rounded-xl border border-gray-200 outline-none bg-white"
            >
              {DAYS.map(day => <option key={day} value={day}>{day}</option>)}
            </select>
            <input 
              type="time"
              value={newSchedule.time}
              onChange={(e) => setNewSchedule({...newSchedule, time: e.target.value})}
              className="p-3 rounded-xl border border-gray-200 outline-none"
            />
          </div>

          <button 
            onClick={handleAddSchedule}
            disabled={!newSchedule.studentId}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold disabled:opacity-50"
          >
            Tambah Jadwal
          </button>
        </div>

        <div className="space-y-2">
          {schedules.map(item => (
            <div key={item.id} className="bg-white p-3 px-4 rounded-xl border border-gray-100 flex items-center justify-between">
              <div>
                <span className="font-bold text-blue-600 text-xs mr-2">{item.day} {item.time}</span>
                <span className="text-gray-700 font-medium">
                  {students.find(s => s.id === item.studentId)?.name}
                </span>
              </div>
              <button 
                onClick={() => handleDeleteSchedule(item.id)}
                className="text-red-400 p-2"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          {schedules.length === 0 && <p className="text-center text-xs text-gray-400 py-4">Belum ada jadwal mingguan.</p>}
        </div>
      </section>
    </div>
  );
};

export default SettingsTab;
