import React, { useContext } from 'react';
import { assets } from '../../assets/assets';
import { AppContext } from '../../context/AppContext';
import { Link } from 'react-router-dom';

const CourseCard=({ course }) => {
  const { currency, calculateRating } = useContext(AppContext);

  const averageRating=calculateRating(course);
  const reviewsCount=course.courseRatings ? course.courseRatings.length : 0;
  const filledStars = Math.floor(averageRating);

  return (
    <Link
      to={'/course/' + course._id}
      onClick={() => window.scrollTo(0, 0)}
      className='pb-6 overflow-hidden border rounded-lg border-gray-500/30'
    >
      <img className='w-full' src={course.courseThumbnail} alt={`Thumbnail for ${course.courseTitle}`} />
      <div className='p-3 text-left'>
        <h3 className='text-base font-semibold'>{course.courseTitle}</h3>
        <p className='text-gray-500'>{course.educator.name}</p>
        <div className='flex items-center space-x-2'>
          <p>{course.courseRatings.length}</p>
          <div className='flex'>
            {[...Array(5)].map((_, index) => (
              <img
                key={index}
                src={index < filledStars ? assets.star : assets.star_blank}
                alt={index < filledStars ? 'Filled star' : 'Empty star'}
                className='w-3.5 h-3.5'
              />
            ))}
          </div>
          <p className='text-gray-500'>({reviewsCount})</p>
        </div>
        <p className='text-base font-semibold text-gray-800'>
          {currency}
          {(course.coursePrice - course.discount * course.coursePrice / 100).toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default CourseCard;



