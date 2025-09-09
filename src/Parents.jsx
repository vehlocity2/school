import React, { useState } from 'react';
import {
  User,
  TrendingUp,
  Calendar,
  Check,
  X,
  Clock,
  MessageSquare,
  Bell,
  BookOpen,
  Award,
  AlertCircle
} from 'lucide-react';

const ParentDashboard = () => {
  const [selectedChild, setSelectedChild] = useState(0);

  // --- Children ---
  const children = [
    {
      name: 'Alex Johnson',
      grade: '5th Grade',
      teacher: 'Ms. Sarah Johnson',
      photo: '👦'
    },
    {
      name: 'Emma Johnson',
      grade: '3rd Grade',
      teacher: 'Mr. Michael Chen',
      photo: '👧'
    }
  ];

  // --- Academic Data ---
  const academicData = {
    0: {
      grades: [
        {
          subject: 'Mathematics',
          currentGrade: 'B+',
          percentage: 86,
          trend: 'up',
          recentScores: [
            { assignment: 'Quiz 5', score: 85, date: '2025-09-05' },
            { assignment: 'Test 2', score: 92, date: '2025-09-02' },
            { assignment: 'Homework 8', score: 78, date: '2025-08-30' },
            { assignment: 'Quiz 4', score: 88, date: '2025-08-28' }
          ]
        },
        {
          subject: 'English Language Arts',
          currentGrade: 'A-',
          percentage: 90,
          trend: 'stable',
          recentScores: [
            { assignment: 'Essay Project', score: 94, date: '2025-09-06' },
            { assignment: 'Reading Quiz', score: 88, date: '2025-09-03' },
            { assignment: 'Vocabulary Test', score: 87, date: '2025-08-31' },
            { assignment: 'Book Report', score: 91, date: '2025-08-29' }
          ]
        },
        {
          subject: 'Science',
          currentGrade: 'B',
          percentage: 83,
          trend: 'down',
          recentScores: [
            { assignment: 'Lab Report', score: 79, date: '2025-09-04' },
            { assignment: 'Chapter Test', score: 85, date: '2025-09-01' },
            { assignment: 'Science Fair Prep', score: 86, date: '2025-08-29' },
            { assignment: 'Quiz 3', score: 82, date: '2025-08-27' }
          ]
        },
        {
          subject: 'Social Studies',
          currentGrade: 'B+',
          percentage: 88,
          trend: 'up',
          recentScores: [
            { assignment: 'History Project', score: 91, date: '2025-09-05' },
            { assignment: 'Map Quiz', score: 85, date: '2025-09-02' },
            { assignment: 'Current Events', score: 89, date: '2025-08-30' },
            { assignment: 'Chapter Review', score: 87, date: '2025-08-28' }
          ]
        }
      ],
      attendance: {
        present: 142,
        absent: 3,
        tardy: 2,
        total: 147,
        lastAbsent: '2025-08-15'
      }
    },
    1: {
      grades: [
        {
          subject: 'Mathematics',
          currentGrade: 'A-',
          percentage: 92,
          trend: 'up',
          recentScores: [
            { assignment: 'Addition Quiz', score: 95, date: '2025-09-06' },
            { assignment: 'Word Problems', score: 90, date: '2025-09-03' },
            { assignment: 'Math Facts', score: 88, date: '2025-08-31' },
            { assignment: 'Chapter Test', score: 94, date: '2025-08-29' }
          ]
        },
        {
          subject: 'Reading',
          currentGrade: 'A',
          percentage: 95,
          trend: 'stable',
          recentScores: [
            { assignment: 'Reading Log', score: 98, date: '2025-09-05' },
            { assignment: 'Comprehension Quiz', score: 93, date: '2025-09-02' },
            { assignment: 'Phonics Test', score: 94, date: '2025-08-30' },
            { assignment: 'Book Summary', score: 95, date: '2025-08-28' }
          ]
        },
        {
          subject: 'Writing',
          currentGrade: 'B+',
          percentage: 87,
          trend: 'up',
          recentScores: [
            { assignment: 'Creative Story', score: 89, date: '2025-09-04' },
            { assignment: 'Grammar Worksheet', score: 85, date: '2025-09-01' },
            { assignment: 'Handwriting Practice', score: 88, date: '2025-08-29' },
            { assignment: 'Spelling Test', score: 86, date: '2025-08-27' }
          ]
        }
      ],
      attendance: {
        present: 144,
        absent: 1,
        tardy: 1,
        total: 146,
        lastAbsent: '2025-07-20'
      }
    }
  };

  // --- School Communication ---
  const schoolCommunication = {
    announcements: [
      {
        id: 1,
        title: 'Parent-Teacher Conference Scheduling Open',
        date: '2025-09-08',
        priority: 'high',
        content:
          'Schedule your fall conference appointments online through the parent portal. Conferences will be held October 5-7.',
        category: 'Academic'
      },
      {
        id: 2,
        title: 'New Lunch Menu Available',
        date: '2025-09-07',
        priority: 'medium',
        content:
          'Updated healthy meal options now available in our cafeteria. View the full menu on our website.',
        category: 'General'
      }
    ],
    events: [
      {
        id: 1,
        title: 'Science Fair',
        date: '2025-09-22',
        time: '10:00 AM - 2:00 PM',
        location: 'School Gymnasium',
        description: 'Students will showcase their science projects. Parents and families welcome!',
        rsvp: true
      },
      {
        id: 2,
        title: 'Fall Sports Day',
        date: '2025-09-28',
        time: '9:00 AM - 3:00 PM',
        location: 'School Fields',
        description: 'Annual athletic activities and team games for all grade levels.',
        rsvp: false
      }
    ]
  };

  // --- Helper Functions ---
  const getGradeColor = (percentage) => {
    if (percentage >= 90) return 'text-green-700 bg-green-100 border-green-300';
    if (percentage >= 80) return 'text-blue-700 bg-blue-100 border-blue-300';
    if (percentage >= 70) return 'text-yellow-700 bg-yellow-100 border-yellow-300';
    return 'text-red-700 bg-red-100 border-red-300';
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (trend === 'down') return <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />;
    return <div className="h-4 w-4 bg-gray-400 rounded-full"></div>;
  };

  const getPriorityColor = (priority) => {
    if (priority === 'high') return 'border-red-500 bg-red-50';
    if (priority === 'medium') return 'border-yellow-500 bg-yellow-50';
    return 'border-blue-500 bg-blue-50';
  };

  // --- Current Child Data ---
  const currentChild = children[selectedChild];
  const currentData = academicData[selectedChild];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Parent Dashboard</h1>

          {/* Child Selector */}
          <div className="flex gap-4 mb-4">
            {children.map((child, index) => (
              <button
                key={index}
                onClick={() => setSelectedChild(index)}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all ${
                  selectedChild === index
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-blue-50 shadow-md'
                }`}
              >
                <span className="text-2xl">{child.photo}</span>
                <div className="text-left">
                  <div className="font-semibold">{child.name}</div>
                  <div
                    className={`text-sm ${
                      selectedChild === index ? 'text-blue-100' : 'text-gray-500'
                    }`}
                  >
                    {child.grade}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <p className="text-gray-600">
            Monitoring {currentChild.name}'s progress • Teacher: {currentChild.teacher}
          </p>
        </div>

        {/* Academic Performance */}
        <div className="mb-8">
          <div className="flex items-center mb-6">
            <Award className="h-8 w-8 text-blue-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-800">Academic Performance</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {currentData.grades.map((subject, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                    <h3 className="text-xl font-semibold text-gray-800">{subject.subject}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    {getTrendIcon(subject.trend)}
                    <span
                      className={`px-3 py-1 rounded-full border text-sm font-semibold ${getGradeColor(
                        subject.percentage
                      )}`}
                    >
                      {subject.currentGrade}
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Current Average</span>
                    <span className="text-2xl font-bold text-gray-800">
                      {subject.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${
                        subject.percentage >= 90
                          ? 'bg-green-500'
                          : subject.percentage >= 80
                          ? 'bg-blue-500'
                          : subject.percentage >= 70
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${subject.percentage}%` }}
                    ></div>
                  </div>
                </div>

                {/* Recent Assignments */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Recent Assignments</h4>
                  <div className="space-y-2">
                    {subject.recentScores.slice(0, 3).map((assignment, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg"
                      >
                        <div>
                          <span className="text-sm font-medium text-gray-800">
                            {assignment.assignment}
                          </span>
                          <span className="text-xs text-gray-500 ml-2">{assignment.date}</span>
                        </div>
                        <span
                          className={`text-sm font-semibold ${
                            assignment.score >= 90
                              ? 'text-green-600'
                              : assignment.score >= 80
                              ? 'text-blue-600'
                              : assignment.score >= 70
                              ? 'text-yellow-600'
                              : 'text-red-600'
                          }`}
                        >
                          {assignment.score}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Announcements Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center mb-6">
              <Bell className="h-8 w-8 text-orange-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-800">School Announcements</h2>
            </div>

            <div className="space-y-4">
              {schoolCommunication.announcements.map((announcement) => (
                <div
                  key={announcement.id}
                  className={`bg-white rounded-xl p-6 border-l-4 ${getPriorityColor(
                    announcement.priority
                  )} shadow-md`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-800">{announcement.title}</h3>
                    <div className="flex items-center gap-2">
                      {announcement.priority === 'high' && (
                        <AlertCircle className="h-4 w-4 text-red-500" />
                      )}
                      <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                        {announcement.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{announcement.content}</p>
                  <p className="text-xs text-gray-500">{announcement.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;
