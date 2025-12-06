import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from './CourseCard';
import { AppContext } from '../../context/AppContext';
import SearchBar from './SearchBar';

const CoursesSection = () => {
  const { allCourses } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');

  // ✅ فلترة الكورسات بالبحث
  const filteredCourses = allCourses.filter(course =>
    course.courseTitle?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ عرض أول 4 كورسات فقط
  const limitedCourses = filteredCourses.slice(0, 4);

  return (
    <div className='px-8 py-16 md:px-40'>
      <h2 className='text-3xl font-medium text-gray-800'>Learn from the best</h2>
      <p className='mt-3 text-sm text-gray-500 md:text-base'>
        Discover our top-rated courses across various categories. <br />
        From coding and design to business and wellness, our courses are crafted to deliver results.
      </p>

      
      {/* ✅ عرض ٤ كورسات */}
      <div className='grid gap-4 px-4 my-10 grid-cols-auto md:px-0 md:my-16'>
        {limitedCourses.length > 0 ? (
          limitedCourses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">No courses found</p>
        )}
      </div>

      {/* زر الذهاب لصفحة كل الكورسات */}
      <Link
        to={'/course-list'}
        onClick={() => window.scrollTo(0, 0)}
        className='inline-block px-10 py-3 mt-8 text-gray-700 transition bg-white border border-gray-300 rounded shadow hover:bg-gray-50'
      >
        Show all courses
      </Link>
    </div>
  );
};

export default CoursesSection;
