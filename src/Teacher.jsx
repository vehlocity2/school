import React, { useState } from 'react';
import {
  Users,
  BookOpen,
  Calendar,
  Edit3,
  Plus,
  ArrowLeft,
  Check,
  X,
  Clock
} from 'lucide-react';

const TeacherDashboard = () => {
  const [currentView, setCurrentView] = useState('dashboard'); // dashboard, classDetail, attendance
  const [selectedClass, setSelectedClass] = useState(null);
  const [editingScore, setEditingScore] = useState(null);
  const [editingSubject, setEditingSubject] = useState(false);

  const [classes, setClasses] = useState([
    { id: 1, name: 'Grade 5A Mathematics', students: 24, subject: 'Mathematics' },
    { id: 2, name: 'Grade 5B Mathematics', students: 26, subject: 'Mathematics' },
    { id: 3, name: 'Grade 6 Advanced Math', students: 18, subject: 'Mathematics' }
  ]);

  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Mathematics', curriculum: 'Common Core Standards - Grade 5 & 6' },
    { id: 2, name: 'Algebra Basics', curriculum: 'Pre-Algebra Fundamentals' }
  ]);

  const [students, setStudents] = useState({
    1: [
      { id: 1, name: 'Alex Johnson', scores: { 'Quiz 1': 85, 'Test 1': 92, 'Homework 1': 78 } },
      { id: 2, name: 'Emma Davis', scores: { 'Quiz 1': 92, 'Test 1': 88, 'Homework 1': 95 } },
      { id: 3, name: 'Michael Chen', scores: { 'Quiz 1': 78, 'Test 1': 85, 'Homework 1': 82 } },
      { id: 4, name: 'Sophia Martinez', scores: { 'Quiz 1': 96, 'Test 1': 94, 'Homework 1': 90 } },
      { id: 5, name: 'James Wilson', scores: { 'Quiz 1': 74, 'Test 1': 79, 'Homework 1': 85 } }
    ],
    2: [
      { id: 6, name: 'Isabella Garcia', scores: { 'Quiz 1': 89, 'Test 1': 91, 'Homework 1': 87 } },
      { id: 7, name: 'William Brown', scores: { 'Quiz 1': 83, 'Test 1': 86, 'Homework 1': 79 } },
      { id: 8, name: 'Olivia Taylor', scores: { 'Quiz 1': 91, 'Test 1': 93, 'Homework 1': 94 } }
    ],
    3: [
      { id: 9, name: 'Benjamin Lee', scores: { 'Quiz 1': 94, 'Test 1': 97, 'Homework 1': 92 } },
      { id: 10, name: 'Charlotte White', scores: { 'Quiz 1': 88, 'Test 1': 90, 'Homework 1': 86 } }
    ]
  });

  const [attendance, setAttendance] = useState({});

  // Generate calendar days for current month
  const generateCalendarDays = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];

    for (let i = 1; i <= Math.min(daysInMonth, 15); i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  };

  const calendarDays = generateCalendarDays();

  const updateScore = (classId, studentId, subject, score) => {
    setStudents(prev => ({
      ...prev,
      [classId]: prev[classId].map(student =>
        student.id === studentId
          ? { ...student, scores: { ...student.scores, [subject]: parseInt(score) } }
          : student
      )
    }));
    setEditingScore(null);
  };

  const markAttendance = (studentId, date, status) => {
    const dateKey = date.toISOString().split('T')[0];
    setAttendance(prev => ({
      ...prev,
      [`${selectedClass.id}_${studentId}_${dateKey}`]: status
    }));
  };

  const getAttendanceStatus = (studentId, date) => {
    const dateKey = date.toISOString().split('T')[0];
    return attendance[`${selectedClass.id}_${studentId}_${dateKey}`] || 'unmarked';
  };

  const addSubject = () => {
    const newSubject = {
      id: subjects.length > 0 ? Math.max(...subjects.map(s => s.id)) + 1 : 1,
      name: 'New Subject',
      curriculum: 'Curriculum description...'
    };
    setSubjects([...subjects, newSubject]);
  };

  const updateSubject = (id, field, value) => {
    setSubjects(prev => prev.map(subject =>
      subject.id === id ? { ...subject, [field]: value } : subject
    ));
  };

  const renderDashboard = () => (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Teacher Dashboard</h1>
        <p className="text-gray-600">Welcome back! Manage your classes and students.</p>
      </div>

      {/* My Classes */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
          <Users className="mr-3 h-6 w-6 text-blue-600" />
          My Classes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map(classItem => (
            <div
              key={classItem.id}
              className="bg-white rounded-xl shadow-lg p-6 border hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => {
                setSelectedClass(classItem);
                setCurrentView('classDetail');
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <BookOpen className="h-8 w-8 text-blue-600" />
                <span className="text-sm text-gray-500">{classItem.students} students</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{classItem.name}</h3>
              <p className="text-gray-600 text-sm">{classItem.subject}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subjects & Curriculum */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center">
            <BookOpen className="mr-3 h-6 w-6 text-green-600" />
            Subjects & Curriculum
          </h2>
          <button
            onClick={() => setEditingSubject(!editingSubject)}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors"
          >
            <Edit3 className="mr-2 h-4 w-4" />
            {editingSubject ? 'Save Changes' : 'Update Subjects'}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subjects.map(subject => (
            <div key={subject.id} className="bg-white rounded-xl shadow-lg p-6">
              {editingSubject ? (
                <div>
                  <input
                    type="text"
                    value={subject.name}
                    onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                    className="text-lg font-semibold text-gray-800 mb-2 w-full border-b border-gray-300 focus:border-green-500 outline-none"
                  />
                  <textarea
                    value={subject.curriculum}
                    onChange={(e) => updateSubject(subject.id, 'curriculum', e.target.value)}
                    className="text-gray-600 text-sm w-full h-20 border border-gray-300 rounded p-2 focus:border-green-500 outline-none"
                  />
                </div>
              ) : (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{subject.name}</h3>
                  <p className="text-gray-600 text-sm">{subject.curriculum}</p>
                </div>
              )}
            </div>
          ))}
          {editingSubject && (
            <button
              onClick={addSubject}
              className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-6 flex items-center justify-center hover:border-green-500 hover:bg-green-50 transition-colors"
            >
              <Plus className="h-8 w-8 text-gray-400" />
              <span className="ml-2 text-gray-600">Add New Subject</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const renderClassDetail = () => (
    <div>
      <div className="mb-8">
        <button
          onClick={() => setCurrentView('dashboard')}
          className="mb-4 flex items-center text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </button>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">{selectedClass?.name}</h1>
        <p className="text-gray-600">{selectedClass?.students} students enrolled</p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setCurrentView('attendance')}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg flex items-center transition-colors"
        >
          <Calendar className="mr-2 h-5 w-5" />
          Mark Attendance
        </button>
      </div>

      {/* Student Scores Table */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Student Scores</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-800">Student Name</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-800">Quiz 1</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-800">Test 1</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-800">Homework 1</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-800">Average</th>
              </tr>
            </thead>
            <tbody>
              {students[selectedClass?.id]?.map(student => {
                const scores = Object.values(student.scores);
                const average =
                  scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

                return (
                  <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-800">{student.name}</td>
                    {['Quiz 1', 'Test 1', 'Homework 1'].map(subject => (
                      <td key={subject} className="py-3 px-4 text-center">
                        {editingScore === `${student.id}_${subject}` ? (
                          <input
                            type="number"
                            min="0"
                            max="100"
                            defaultValue={student.scores[subject] || ''}
                            className="w-16 px-2 py-1 border border-gray-300 rounded text-center focus:border-blue-500 outline-none"
                            onBlur={(e) => updateScore(selectedClass.id, student.id, subject, e.target.value)}
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                updateScore(selectedClass.id, student.id, subject, e.target.value);
                              }
                            }}
                            autoFocus
                          />
                        ) : (
                          <button
                            onClick={() => setEditingScore(`${student.id}_${subject}`)}
                            className="px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-800 rounded transition-colors"
                          >
                            {student.scores[subject] || 'N/A'}
                          </button>
                        )}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`px-2 py-1 rounded font-medium ${
                          average >= 90
                            ? 'bg-green-100 text-green-800'
                            : average >= 80
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {average}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderAttendance = () => (
    <div>
      <div className="mb-8">
        <button
          onClick={() => setCurrentView('classDetail')}
          className="mb-4 flex items-center text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Class Details
        </button>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Attendance - {selectedClass?.name}</h1>
        <p className="text-gray-600">Mark attendance for each student</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-800 sticky left-0 bg-white">
                  Student Name
                </th>
                {calendarDays.map(date => (
                  <th
                    key={date.toISOString()}
                    className="text-center py-3 px-2 font-semibold text-gray-800 min-w-16"
                  >
                    <div className="text-xs">
                      {date.toLocaleDateString('en-US', { weekday: 'short' })}
                    </div>
                    <div>{date.getDate()}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students[selectedClass?.id]?.map(student => (
                <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-800 sticky left-0 bg-white">
                    {student.name}
                  </td>
                  {calendarDays.map(date => {
                    const status = getAttendanceStatus(student.id, date);
                    return (
                      <td key={date.toISOString()} className="py-2 px-1 text-center">
                        <div className="flex flex-col gap-1">
                          <button
                            onClick={() => markAttendance(student.id, date, 'present')}
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                              status === 'present'
                                ? 'bg-green-500 border-green-500 text-white'
                                : 'border-gray-300 hover:border-green-500'
                            }`}
                          >
                            <Check className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => markAttendance(student.id, date, 'absent')}
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                              status === 'absent'
                                ? 'bg-red-500 border-red-500 text-white'
                                : 'border-gray-300 hover:border-red-500'
                            }`}
                          >
                            <X className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => markAttendance(student.id, date, 'tardy')}
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                              status === 'tardy'
                                ? 'bg-yellow-500 border-yellow-500 text-white'
                                : 'border-gray-300 hover:border-yellow-500'
                            }`}
                          >
                            <Clock className="h-3 w-3" />
                          </button>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex items-center justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span>Present</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span>Absent</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
            <span>Tardy</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {currentView === 'dashboard' && renderDashboard()}
        {currentView === 'classDetail' && renderClassDetail()}
        {currentView === 'attendance' && renderAttendance()}
      </div>
    </div>
  );
};

export default TeacherDashboard;
