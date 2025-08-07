import React from "react";
import { Star, ThumbsUp, Pen } from "lucide-react";

const ReviewSection = () => {
  const ratings = [
    { stars: 5, count: 30 },
    { stars: 4, count: 9 },
    { stars: 3, count: 1 },
    { stars: 2, count: 0 },
    { stars: 1, count: 2 },
  ];

  const reviews = [
    {
      name: "Brooklyn Simmons",
      date: "11th Jan",
      rating: 4,
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit",
      likes: 3,
    },
    {
      name: "Brooklyn Simmons",
      date: "11th Jan",
      rating: 4,
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit",
      likes: 3,
    },
    {
      name: "Brooklyn Simmons",
      date: "11th Jan",
      rating: 4,
      text: "Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit",
      likes: 3,
    },
  ];

  return (
    <div className="bg-white p-4 w-full rounded-md">
      {/* Write a Review Button */}
      <button className="flex items-center justify-center w-full mb-4 py-2 border rounded-md text-blue-600 font-semibold hover:bg-blue-50 transition">
        <Pen size={16} className="mr-2" />
        Write a review
      </button>

      {/* Rating Summary */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-3xl font-bold">4.3</h1>
          <div className="flex items-center text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <p className="text-sm text-gray-500">41 reviews</p>
        </div>
        <div>
          <h1 className="text-3xl font-bold">89%</h1>
          <p className="text-sm text-gray-500">(13 of 15)<br />Recommended</p>
        </div>
      </div>

      {/* Ratings Breakdown */}
      <div className="space-y-1 mb-6">
        {ratings.map((rating) => (
          <div key={rating.stars} className="flex items-center space-x-2">
            <p className="w-12 text-sm">{rating.stars} Stars</p>
            <div className="flex-1 bg-gray-200 h-2 rounded">
              <div
                className="bg-yellow-400 h-2 rounded"
                style={{
                  width: `${(rating.count / 30) * 100}%`, // You can tweak total value
                }}
              />
            </div>
            <p className="text-sm w-6 text-right">{rating.count}</p>
          </div>
        ))}
      </div>

      {/* User Reviews */}
      <div className="space-y-4">
        {reviews.map((review, index) => (
          <div key={index} className="border-t pt-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{review.name}</h3>
                <p className="text-xs text-gray-500">{review.date}</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 mt-1">{review.text}{" "}
              <span className="text-blue-600 cursor-pointer font-medium">Read More</span>
            </p>
            <div className="flex items-center mt-2 space-x-2">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={16} fill="gold" stroke="gold" />
              ))}
              {[...Array(5 - review.rating)].map((_, i) => (
                <Star key={i} size={16} stroke="gray" />
              ))}
              <button className="flex items-center text-gray-500 ml-4 hover:text-blue-600">
                <ThumbsUp size={16} className="mr-1" />
                <span className="text-sm">Like</span>
                <span className="ml-1 text-sm font-medium">{review.likes}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSection;
