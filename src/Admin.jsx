import React, { useState } from 'react';
import {
  Users,
  Calendar,
  MessageSquare,
  Trash2,
  Plus,
  BookOpen,
  GraduationCap,
  UserPlus,
} from 'lucide-react';

const AdminDashboard = () => {
  const [students, setStudents] = useState([
    { id: 1, name: 'Alex Johnson', grade: '5th Grade', parent: 'Jennifer Martinez', email: 'alex.johnson@email.com' },
    { id: 2, name: 'Sophia Anderson', grade: '4th Grade', parent: 'Lisa Anderson', email: 'sophia.anderson@email.com' },
    { id: 3, name: 'Carlos Rodriguez', grade: '6th Grade', parent: 'James Rodriguez', email: 'carlos.rodriguez@email.com' },
  ]);

  const [teachers, setTeachers] = useState([
    { id: 1, name: 'Sarah Johnson', subject: 'Mathematics', email: 'sarah.j@school.edu' },
    { id: 2, name: 'Michael Chen', subject: 'Science', email: 'michael.c@school.edu' },
    { id: 3, name: 'Emily Davis', subject: 'English', email: 'emily.d@school.edu' },
    { id: 4, name: 'Robert Wilson', subject: 'History', email: 'robert.w@school.edu' },
  ]);

  const [parents, setParents] = useState([
    { id: 1, name: 'Jennifer Martinez', children: 'Alex Martinez (Grade 5)', email: 'j.martinez@email.com' },
    { id: 2, name: 'David Thompson', children: 'Emma & Jack Thompson (Grades 3, 7)', email: 'd.thompson@email.com' },
    { id: 3, name: 'Lisa Anderson', children: 'Sophia Anderson (Grade 4)', email: 'l.anderson@email.com' },
    { id: 4, name: 'James Rodriguez', children: 'Carlos Rodriguez (Grade 6)', email: 'j.rodriguez@email.com' },
  ]);

  const [events, setEvents] = useState([
    { id: 1, title: 'Parent-Teacher Conference', date: '2025-09-15', time: '2:00 PM' },
    { id: 2, title: 'Science Fair', date: '2025-09-22', time: '10:00 AM' },
    { id: 3, title: 'Fall Sports Day', date: '2025-09-28', time: '9:00 AM' },
    { id: 4, title: 'Book Fair Week', date: '2025-10-05', time: 'All Day' },
  ]);

  const [announcements, setAnnouncements] = useState([
    { id: 1, title: 'New Lunch Menu Available', date: '2025-09-08', content: 'Updated healthy meal options now available in cafeteria' },
    { id: 2, title: 'Library Hours Extended', date: '2025-09-07', content: 'Library now open until 5 PM on weekdays' },
    { id: 3, title: 'Flu Vaccination Drive', date: '2025-09-06', content: 'Free flu shots available for all students and staff' },
    { id: 4, title: 'After School Programs', date: '2025-09-05', content: 'Registration open for chess club and art classes' },
  ]);

  /** ------------ CRUD FUNCTIONS ------------ **/
  const addNewStudent = () => {
    const newStudent = {
      id: Math.max(...students.map((s) => s.id), 0) + 1,
      name: 'New Student',
      grade: 'Grade TBD',
      parent: 'Parent TBD',
      email: 'student@email.com',
    };
    setStudents([...students, newStudent]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const addNewTeacher = () => {
    const newTeacher = {
      id: Math.max(...teachers.map((t) => t.id), 0) + 1,
      name: 'New Teacher',
      subject: 'Subject TBD',
      email: 'newteacher@school.edu',
    };
    setTeachers([...teachers, newTeacher]);
  };

  const deleteTeacher = (id) => {
    setTeachers(teachers.filter((teacher) => teacher.id !== id));
  };

  const addNewParent = () => {
    const newParent = {
      id: Math.max(...parents.map((p) => p.id), 0) + 1,
      name: 'New Parent',
      children: 'Child Name (Grade TBD)',
      email: 'newparent@email.com',
    };
    setParents([...parents, newParent]);
  };

  const deleteParent = (id) => {
    setParents(parents.filter((parent) => parent.id !== id));
  };

  const addNewEvent = () => {
    const newEvent = {
      id: Math.max(...events.map((e) => e.id), 0) + 1,
      title: 'New Event',
      date: '2025-09-30',
      time: 'TBD',
    };
    setEvents([...events, newEvent]);
  };

  const deleteEvent = (id) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  const addNewAnnouncement = () => {
    const newAnnouncement = {
      id: Math.max(...announcements.map((a) => a.id), 0) + 1,
      title: 'New Announcement',
      date: new Date().toISOString().split('T')[0],
      content: 'Announcement content here...',
    };
    setAnnouncements([newAnnouncement, ...announcements]);
  };

  const deleteAnnouncement = (id) => {
    setAnnouncements(announcements.filter((announcement) => announcement.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Central control panel for school administration</p>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm font-medium">Total Students</h3>
                <p className="text-3xl font-bold text-gray-800">{students.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <GraduationCap className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm font-medium">Total Teachers</h3>
                <p className="text-3xl font-bold text-gray-800">{teachers.length}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <BookOpen className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm font-medium">Total Parents</h3>
                <p className="text-3xl font-bold text-gray-800">{parents.length}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* User Management Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Students Management */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800 flex items-center">
                <GraduationCap className="mr-3 h-6 w-6 text-blue-600" />
                Students
              </h2>
              <button
                onClick={addNewStudent}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors"
              >
                <UserPlus className="mr-2 h-4 w-4" />
                Add Student
              </button>
            </div>
            <div className="space-y-3">
              {students.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <h3 className="font-medium text-gray-800">{student.name}</h3>
                    <p className="text-sm text-gray-600">{student.grade}</p>
                    <p className="text-xs text-gray-500">{student.email}</p>
                  </div>
                  <button
                    onClick={() => deleteStudent(student.id)}
                    className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Teachers Management */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800 flex items-center">
                <BookOpen className="mr-3 h-6 w-6 text-green-600" />
                Teachers
              </h2>
              <button
                onClick={addNewTeacher}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add New
              </button>
            </div>
            <div className="space-y-3">
              {teachers.map((teacher) => (
                <div
                  key={teacher.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <h3 className="font-medium text-gray-800">{teacher.name}</h3>
                    <p className="text-sm text-gray-600">{teacher.subject}</p>
                    <p className="text-xs text-gray-500">{teacher.email}</p>
                  </div>
                  <button
                    onClick={() => deleteTeacher(teacher.id)}
                    className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Parents Management */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800 flex items-center">
                <Users className="mr-3 h-6 w-6 text-purple-600" />
                Parents
              </h2>
              <button
                onClick={addNewParent}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add New
              </button>
            </div>
            <div className="space-y-3">
              {parents.map((parent) => (
                <div
                  key={parent.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <h3 className="font-medium text-gray-800">{parent.name}</h3>
                    <p className="text-sm text-gray-600">{parent.children}</p>
                    <p className="text-xs text-gray-500">{parent.email}</p>
                  </div>
                  <button
                    onClick={() => deleteParent(parent.id)}
                    className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Events & Announcements Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Events */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800 flex items-center">
                <Calendar className="mr-3 h-6 w-6 text-blue-600" />
                Upcoming Events
              </h2>
              <button
                onClick={addNewEvent}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add New
              </button>
            </div>
            <div className="space-y-3">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <h3 className="font-medium text-gray-800">{event.title}</h3>
                    <p className="text-sm text-gray-600">
                      {event.date} at {event.time}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteEvent(event.id)}
                    className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800 flex items-center">
                <MessageSquare className="mr-3 h-6 w-6 text-orange-600" />
                Recent Announcements
              </h2>
              <button
                onClick={addNewAnnouncement}
                className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add New
              </button>
            </div>
            <div className="space-y-3">
              {announcements.map((announcement) => (
                <div
                  key={announcement.id}
                  className="flex items-start justify-between p-4 bg-gray-50 rounded-lg border hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1 mr-4">
                    <h3 className="font-medium text-gray-800">{announcement.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{announcement.content}</p>
                    <p className="text-xs text-gray-500 mt-2">{announcement.date}</p>
                  </div>
                  <button
                    onClick={() => deleteAnnouncement(announcement.id)}
                    className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors flex-shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
