import React, { useState } from "react";
import SubCategoryFilter from "./SubCategoryFilter";
import "../styles/FilterSidebar.css";

const FilterSidebar = () => {
  // Keep a single state object for all subcategory filters
  const [filters, setFilters] = useState({
    category: [],
    level: [],
    language: [],
    topic: [],
  });

  // Define your filter groups here 👇
  const filterGroups = [
    { key: "category", title: "Category", options: ["Design", "Development", "Marketing", "Finance"] },
    { key: "level", title: "Skill Level", options: ["Beginner", "Intermediate", "Advanced"] },
    { key: "language", title: "Language", options: ["English", "Hindi", "Spanish"] },
    { key: "topic", title: "Topics", options: ["Web Design", "UI/UX", "Machine Learning", "Accounting"] },
  ];

  const handleChange = (key) => (item) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(item)
        ? prev[key].filter((i) => i !== item)
        : [...prev[key], item],
    }));
  };

  const handleApply = () => {
    alert(JSON.stringify(filters, null, 2));
  };

  return (
    <aside className="filter-sidebar">
      <h2>Filters</h2>

      {/* 🔁 Dynamically render all SubCategoryFilter components */}
      {filterGroups.map((group) => (
        <SubCategoryFilter
          key={group.key}
          title={group.title}
          options={group.options}
          selected={filters[group.key]}
          onChange={handleChange(group.key)}
        />
      ))}

      <button className="apply-button" onClick={handleApply}>
        Apply Filters
      </button>
    </aside>
  );
};

export default FilterSidebar;
