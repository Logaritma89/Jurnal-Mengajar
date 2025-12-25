
import React from 'react';
import { Clock, User, Calendar as CalendarIcon } from 'lucide-react';
import { Student, WeeklySchedule, DAYS } from '../types';

interface WeeklyScheduleTabProps {
  students: Student[];
  schedules: WeeklySchedule[];
}

const WeeklyScheduleTab: React.FC<WeeklyScheduleTabProps> = ({ students, schedules }) => {
  const getStudentName = (id: string) => {
    return students.find(s => s.id === id)?.name || 'Siswa dihapus';
  };

  // Group schedules by day
  const groupedSchedules = DAYS.reduce((acc, day) => {
    const daySchedules = schedules
      .filter(s => s.day === day)
      .sort((a, b) => a.time.localeCompare(b.time));
    acc[day] = daySchedules;
    return acc;
  }, {} as Record<string, WeeklySchedule[]>);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <CalendarIcon className="w-5 h-5 text-blue-500" />
        <h2 className="text-xl font-bold text-gray-800">Jadwal Mingguan</h2>
      </div>

      <div className="space-y-4">
        {DAYS.map(day => (
          <div key={day} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-blue-50 px-4 py-3 border-b border-blue-100">
              <h3 className="font-bold text-blue-700">{day}</h3>
            </div>
            
            <div className="divide-y divide-gray-50">
              {groupedSchedules[day].length === 0 ? (
                <div className="p-4 text-xs text-gray-400 italic">
                  Tidak ada jadwal mengajar di hari {day}
                </div>
              ) : (
                groupedSchedules[day].map(item => (
                  <div key={item.id} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 bg-gray-100 px-2 py-1 rounded-md text-[11px] font-bold text-gray-600">
                        <Clock className="w-3 h-3" />
                        {item.time}
                      </div>
                      <div className="font-medium text-gray-800">
                        {getStudentName(item.studentId)}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyScheduleTab;
