import React from "react";

const Sidebar = ({ search, setSearch, category, setCategory }) => {
  const categories = ["All", "Art", "Business", "Kids", "Biography"];

  const reviews=[
    { stars: 5, count: 35 },
    { stars: 4, count: 24 },
    { stars: 3, count: 15 },
    { stars: 2, count: 2 },
    { stars: 1, count: 1 },
  ];
  


  return (
    <div className='sidebar'>
      <div>
        <h3>Search</h3>
        <input type="text" className="input"  value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* this part at the bottom is from ai- I couldnt handle the correct code for the maps so I asked help from my lovely chatgpt :) */}

      <div className="categories">
        <h3>Categories</h3>
        {categories.map((cat)=>(
          <button key={cat} className={`category-btn ${category=== cat?'active': ""}`} onClick={()=> setCategory(cat)}> 
            {cat}
          </button>

        ))}

      </div>


  </div>
  )
};

export default Sidebar;
