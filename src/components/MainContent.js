import React from 'react';
import { CheckCircle } from 'lucide-react';
import { ArrowLeft } from "lucide-react";


export default function MainContent() {
  const timelineSteps = [
    { label: 'Ordered', date: '01 June 2025' },
    { label: 'Shipped', date: '02 June 2025' },
    { label: 'Out for Delivery', date: '05 June 2025' },
    { label: 'Delivered', date: '05 June 2025' },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="flex items-center px-4 py-3 border-b border-gray-200 bg-white shadow-sm">
      <ArrowLeft className="h-5 w-5 text-gray-700 mr-2 cursor-pointer" />
      <h1 className="text-lg font-semibold text-gray-800">Review</h1>
    </div>

      {/* Main Content Wrapper */}
      <div className="flex justify-center mt-8 w-full px-8">

        <div className="bg-white w-full max-w-5xl p-6 shadow-md border rounded-md">
          {/* Tracking Info */}
          <div className="mb-4">
            <p className="text-gray-600 text-sm">
              Order can be tracked by <span className="font-medium">7351079248</span>
            </p>
            <p className="text-gray-600 text-sm">Tracking link is shared via SMS</p>
          </div>

          {/* Product Box */}
          <div className="border overflow-hidden">
            {/* Product Header */}
            <div className="flex justify-between items-start bg-gray-100 p-4 border-b">
              <div className="space-y-1">
                <h2 className="text-base font-semibold">
                  1EQ Grammar Complete Revision Book (English Medium)
                </h2>
                <div className="flex items-center gap-2 text-sm text-yellow-500">
                  <span>★ 4.8</span>
                  <span className="text-blue-600 underline cursor-pointer text-xs">
                    (13 reviews)
                  </span>
                </div>
                <p className="text-gray-800 font-semibold mt-2">₹386</p>
                <p className="text-sm text-gray-600">Language: English</p>
                <p className="text-sm text-gray-600">Qty: 1</p>
              </div>
              <img src="/images/screenshot.jpg" alt="Book" className="w-[80px] h-[100px] object-cover" />

            </div>

                        {timelineSteps.map((step, idx) => (
              <div className="relative mb-10 last:mb-0" key={idx}>
                {/* Vertical line (behind the circle) */}
                {idx !== timelineSteps.length - 1 && (
                  <div className="absolute left-1.5 top-2.5 w-0.5 h-[200%] bg-gray-600"></div>
                )}

                {/* Circle with icon */}
                <span className="absolute left-0 top-1 w-4 h-4 bg-blue-600 text-white rounded-full flex items-center justify-center z-10">
                  <CheckCircle className="w-3 h-3" />
                </span>

                {/* Content */}
                {idx === timelineSteps.length - 1 ? (
                  <div className="ml-6 flex justify-between items-start flex-wrap gap-4">
                    {/* Delivered Text */}
                    <div>
                      <p className="text-sm font-medium text-gray-800">{step.label}</p>
                      <p className="text-xs text-gray-500">{step.date}</p>
                    </div>

                    {/* Action Buttons beside Delivered */}
                    <div className="flex flex-wrap gap-2">
                      <button className="bg-blue-600 text-white px-4 py-2 text-sm hover:bg-blue-700 rounded">
                        Track your Order
                      </button>
                      <button className="border border-gray-300 text-sm px-4 py-2 hover:bg-gray-100 rounded">
                        Write a review
                      </button>
                      <button className="border border-gray-300 text-sm px-4 py-2 hover:bg-gray-100 rounded">
                        Buy Again
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="ml-6">
                    <p className="text-sm font-medium text-gray-800">{step.label}</p>
                    <p className="text-xs text-gray-500">{step.date}</p>
                  </div>
                )}
              </div>
            ))}


            {/* Shipping Address */}
            <div className="border-t p-4 bg-white">
              <h3 className="text-base font-semibold mb-2">Shipping Address</h3>
              <p className="text-sm text-gray-700">Atul Chaudhary</p>
              <p className="text-sm text-gray-700">L 39, L Block</p>
              <p className="text-sm text-gray-700">Shastri Nagar, Meerut</p>
              <p className="text-sm text-gray-700">
                MEERUT, UTTAR PRADESH, 250004
              </p>
              <p className="text-sm text-gray-700">7351079248</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
