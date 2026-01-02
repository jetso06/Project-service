import React from "react";

const SubCategoryFilter = ({ title, options, selected, onChange }) => {
  return (
    <div style={{ marginBottom: "15px" }}>
      <h3 style={{ fontWeight: "bold", marginBottom: "5px" }}>{title}</h3>
      {options.map((item) => (
        <label
          key={item}
          style={{ display: "block", marginBottom: "5px", cursor: "pointer" }}
        >
          <input
            type="checkbox"
            checked={selected.includes(item)}
            onChange={() => onChange(item)}
            style={{ marginRight: "5px" }}
          />
          {item}
        </label>
      ))}
    </div>
  );
};

export default SubCategoryFilter;
