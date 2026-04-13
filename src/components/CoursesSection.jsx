import { useState } from 'react';
import { COURSES, COURSE_TABS } from '../data/constants';

export default function CoursesSection() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredCourses =
    activeTab === "All"
      ? COURSES
      : COURSES.filter((c) => c.category === activeTab);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-8">
          Explore All Our <span className="text-orange-500">Courses</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {COURSE_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={
                activeTab === tab
                  ? "px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white"
                  : "px-4 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
              }
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, i) => (
            <div
              key={i}
              className="group bg-white border rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition"
            >
              <div className={`h-32 bg-${course.color}-500`} />

              <div className="p-5">
                <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                  {course.tag}
                </span>

                <h3 className="text-lg font-bold mt-3">
                  {course.title}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  {course.subtitle}
                </p>

                <div className="flex justify-between text-sm text-gray-600 mt-3">
                  <span>{course.duration}</span>
                  <span>⭐ {course.rating}</span>
                </div>

                <button className="mt-4 w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded">
                  View Course Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="border-2 border-orange-500 text-orange-500 px-6 py-2 rounded hover:bg-orange-500 hover:text-white">
            View All Courses
          </button>
        </div>

      </div>
    </section>
  );
}