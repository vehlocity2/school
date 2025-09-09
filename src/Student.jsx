import React, { useState } from 'react';
import {
  GraduationCap,
  Calendar,
  Check,
  X,
  Clock,
  Star,
  Trophy,
  BookOpen,
  Bell,
} from 'lucide-react';

const StudentDashboard = () => {
  const [studentName] = useState('Alex Johnson');
  const [grade] = useState('5th Grade');

  // Sample student data
  const grades = [
    { subject: 'Mathematics', scores: [85, 92, 78, 88], average: 86, grade: 'B+' },
    { subject: 'English Language Arts', scores: [90, 88, 94, 87], average: 90, grade: 'A-' },
    { subject: 'Science', scores: [82, 85, 79, 86], average: 83, grade: 'B' },
    { subject: 'Social Studies', scores: [88, 91, 85, 89], average: 88, grade: 'B+' },
    { subject: 'Art', scores: [95, 92, 96, 94], average: 94, grade: 'A' },
    { subject: 'Physical Education', scores: [100, 95, 98, 97], average: 98, grade: 'A+' },
  ];

  const attendance = {
    present: 142,
    absent: 3,
    tardy: 2,
    total: 147,
  };

  const upcomingEvents = [
    {
      id: 1,
      title: 'Science Fair',
      date: '2025-09-22',
      time: '10:00 AM',
      type: 'event',
      description: 'Show off your amazing science projects!',
    },
    {
      id: 2,
      title: 'Fall Sports Day',
      date: '2025-09-28',
      time: '9:00 AM',
      type: 'event',
      description: 'Fun athletic activities and team games',
    },
    {
      id: 3,
      title: 'Parent-Teacher Conference',
      date: '2025-10-05',
      time: '2:00 PM',
      type: 'event',
      description: 'Your parents will meet with your teachers',
    },
    {
      id: 4,
      title: 'New Lunch Menu Available',
      date: '2025-09-08',
      type: 'announcement',
      description: 'Check out the new healthy and delicious meal options!',
    },
    {
      id: 5,
      title: 'Library Hours Extended',
      date: '2025-09-07',
      type: 'announcement',
      description: 'The library is now open until 5 PM on weekdays',
    },
  ];

  const getGradeColor = (average) => {
    if (average >= 90) return 'text-green-600 bg-green-100';
    if (average >= 80) return 'text-blue-600 bg-blue-100';
    if (average >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getAttendancePercentage = () => {
    return Math.round((attendance.present / attendance.total) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-4">
            
            <GraduationCap className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome back, {studentName}!
          </h1>
          <p className="text-xl text-gray-600">{grade} • Lincoln Elementary School</p>
        </div>

        {/* My Results Section */}
        <div className="mb-8">
          <div className="flex items-center mb-6">
            <Trophy className="h-8 w-8 text-yellow-500 mr-3" />
            <h2 className="text-3xl font-bold text-gray-800">My Results</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grades.map((subject, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-400 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <BookOpen className="h-6 w-6 text-purple-500" />
                  <div
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${getGradeColor(
                      subject.average
                    )}`}
                  >
                    {subject.grade}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  {subject.subject}
                </h3>

                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Average</span>
                    <span className="text-2xl font-bold text-gray-800">
                      {subject.average}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${
                        subject.average >= 90
                          ? 'bg-green-500'
                          : subject.average >= 80
                          ? 'bg-blue-500'
                          : subject.average >= 70
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${subject.average}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-2">Recent Scores:</p>
                  <div className="flex gap-2">
                    {subject.scores.slice(-4).map((score, i) => (
                      <div key={i} className="flex-1 text-center">
                        <div className="text-sm font-medium text-gray-700">{score}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance Record Section */}
        <div className="mb-8">
          <div className="flex items-center mb-6">
            <Calendar className="h-8 w-8 text-blue-500 mr-3" />
            <h2 className="text-3xl font-bold text-gray-800">My Attendance</h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-400 to-blue-500 rounded-full mb-4">
                <span className="text-3xl font-bold text-white">
                  {getAttendancePercentage()}%
                </span>
              </div>
              <p className="text-xl font-semibold text-gray-800">Attendance Rate</p>
              <p className="text-gray-600">Great job showing up to school!</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-green-50 rounded-xl border-2 border-green-200">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500 rounded-full mb-3">
                  <Check className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {attendance.present}
                </div>
                <div className="text-green-700 font-medium">Present Days</div>
              </div>

              <div className="text-center p-6 bg-red-50 rounded-xl border-2 border-red-200">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-red-500 rounded-full mb-3">
                  <X className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-red-600 mb-1">{attendance.absent}</div>
                <div className="text-red-700 font-medium">Absent Days</div>
              </div>

              <div className="text-center p-6 bg-yellow-50 rounded-xl border-2 border-yellow-200">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-500 rounded-full mb-3">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-yellow-600 mb-1">{attendance.tardy}</div>
                <div className="text-yellow-700 font-medium">Tardy Days</div>
              </div>
            </div>

            <div className="text-center mt-6 p-4 bg-blue-50 rounded-xl">
              <p className="text-blue-800 font-medium">
                {attendance.present >= 140 ? (
                  <>🌟 Excellent attendance! Keep up the great work!</>
                ) : attendance.present >= 120 ? (
                  <>👍 Good attendance! Try to come to school every day!</>
                ) : (
                  <>📚 Remember: Coming to school every day helps you learn more!</>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Upcoming Events Section */}
        <div>
          <div className="flex items-center mb-6">
            <Bell className="h-8 w-8 text-orange-500 mr-3" />
            <h2 className="text-3xl font-bold text-gray-800">What's Coming Up</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingEvents.map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-2xl shadow-lg p-6 border-l-4 hover:shadow-xl transition-shadow ${
                  item.type === 'event' ? 'border-blue-400' : 'border-orange-400'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`p-2 rounded-full ${
                      item.type === 'event' ? 'bg-blue-100' : 'bg-orange-100'
                    }`}
                  >
                    {item.type === 'event' ? (
                      <Calendar
                        className={`h-5 w-5 ${
                          item.type === 'event' ? 'text-blue-500' : 'text-orange-500'
                        }`}
                      />
                    ) : (
                      <Bell className="h-5 w-5 text-orange-500" />
                    )}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                      item.type === 'event'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-orange-100 text-orange-700'
                    }`}
                  >
                    {item.type}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{item.description}</p>

                {item.date && (
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>
                      {new Date(item.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                      {item.time && ` at ${item.time}`}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-8 p-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl">
            <Star className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <p className="text-purple-800 font-semibold text-lg">
              Don't forget to ask your parents about upcoming events!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
