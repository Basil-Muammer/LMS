import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import SearchBar from '../../components/student/SearchBar';
import CourseCard from '../../components/student/CourseCard';

const CoursesList = () => {
  const navigate = useNavigate();
  const { allCourses } = useContext(AppContext);
  const { input } = useParams();

  const [searchQuery, setSearchQuery] = useState(input || '');
  const [filteredCourses, setFilteredCourses] = useState([]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() !== '') {
      navigate(`/course-list/${query}`);
    } else {
      navigate('/course-list');
    }
  };

  useEffect(() => {
    setSearchQuery(input || '');
  }, [input]);

  useEffect(() => {
    if (Array.isArray(allCourses) && allCourses.length > 0) {
      const searchTerm = searchQuery.toLowerCase();

      setFilteredCourses(
        searchTerm
          ? allCourses.filter(item =>
              item.courseTitle?.toLowerCase().includes(searchTerm) ||
              item.courseDescription?.toLowerCase().includes(searchTerm) ||
              item.educator?.toLowerCase().includes(searchTerm)
            )
          : allCourses
      );
    }
  }, [allCourses, searchQuery]);

  return (
    <div className='relative px-8 pt-20 text-left md:px-36'>
      <div className='flex flex-col items-start justify-between w-full gap-6 md:flex-row'>
        <div>
          <h1 className='text-4xl font-semibold text-gray-800'>Course List</h1>
          <p className='text-gray-500'>
            <span
              className='text-blue-600 cursor-pointer'
              onClick={() => navigate('/')}
            >
              Home
            </span>{' '}
            / <span>Courses List</span>
          </p>
        </div>
        <SearchBar data={searchQuery} onSearch={handleSearch} />
      </div>

      <div className='grid grid-cols-1 gap-3 px-2 my-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:p-0'>
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))
        ) : (
          <p className='text-center text-gray-500 col-span-full'>
            No courses found for "{searchQuery}"
          </p>
        )}
      </div>
    </div>
  );
};

export default CoursesList;
