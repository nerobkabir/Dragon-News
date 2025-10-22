import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";

const CategoryDetails = () => {
  const { id } = useParams();
  const data = useLoaderData(); // loader থেকে আসা সব নিউজ
  const [category, setCategory] = useState([]);

  useEffect(() => {
    if (!data) return;

    let filteredData = [];

    if (id === "0") {
      // সব নিউজ দেখাও
      filteredData = data;
    } else if (id === "1") {
      // আজকের পিকড নিউজ
      filteredData = data.filter((news) => news.others?.is_today_pick === true);
    } else {
      // নির্দিষ্ট ক্যাটাগরি অনুযায়ী
      filteredData = data.filter((news) => news.category_id == id);
    }

    setCategory(filteredData);
  }, [data, id]);

  return (
    <div className="p-5 bg-gray-50 rounded-lg ">
      <h2 className="text-2xl font-bold mb-4">
        Category Details ({category.length})
      </h2>

      {category.length === 0 && (
        <p className="text-gray-500">কোনো ডেটা পাওয়া যায়নি।</p>
      )}

      <div className="space-y-5">
        {category.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md overflow-hidden "
          >
            {/* Thumbnail Image */}
            <img
              src={item.thumbnail_url}
              alt={item.title}
              className="w-full h-60 object-cover"
            />

            {/* Content */}
            <div className="p-4">
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>

              {/* Author Section */}
              <div className="flex items-center gap-3 mb-3 text-sm text-gray-600">
                <img
                  src={item.author.img}
                  alt={item.author.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{item.author.name}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(item.author.published_date).toLocaleDateString(
                      "bn-BD",
                      {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      }
                    )}
                  </p>
                </div>
              </div>

              {/* Details */}
              <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                {item.details.slice(0, 180)}...
              </p>

              {/* Rating + Views + Tags */}
              <div className="flex items-center justify-between text-sm text-gray-600">
                <p>
                  ⭐ Rating: <span className="font-semibold">{item.rating.number}</span>{" "}
                  ({item.rating.badge})
                </p>
                <p>👁️ {item.total_view} views</p>
              </div>

              {/* Tags */}
              {item.tags && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryDetails;
