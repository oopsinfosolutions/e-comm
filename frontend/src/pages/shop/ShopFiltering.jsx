import React from 'react'

const ShopFiltering = ({filter, filterState, setFilteredState, clearFilters}) => {
  return (
    <div className='space-y-5 flex-shrink-0'>
      <h3>Filters</h3>
      {/* categories */}
      <div className='flex flex-col space-y-2'>
        <h4 className='font-medium text-lg'>Category</h4>
        <hr />
        {
            filter.Categories.map((category) => (
                <label key={category} className='capitalize cursor-pointer'>
                   
                    <input type="radio"
                      name="category"
                      value={category}
                      checked={filterState.category === category}
                      onChange={(e) =>
                      setFilteredState({ ...filterState, category: e.target.value })}
                    />
                        <span className='ml-1'>{category}</span>

                </label>
                
            ))
        }
      </div>

      {/* color */}
      <div className='flex flex-col space-y-2'>
        <h4 className='font-medium text-lg'>Color</h4>
        <hr />
        {
            filter.color.map((color) => (
                <label key={color} className='capitalize cursor-pointer'>
                  
                    <input  type="radio"
                      name="color"
                      value={color}
                      checked={filterState.color === color}
                      onChange={(e) =>
                      setFilteredState({ ...filterState, color: e.target.value })
                               }
                    />

                        <span className='ml-1'>{color}</span>

                </label>
                
            ))
        }
      </div>

         {/* price range */}
         <div className="flex flex-col space-y-2">
          <h4 className="font-medium text-lg">Price Range</h4>
          <hr />
        {filter.priceRange.map((range) => {
         const value = `${range.min}-${range.max}`;
          return (
          <label key={range.label} className="capitalize cursor-pointer">
         <input
          type="radio"
          name="priceRange"
          value={value}
          checked={filterState.priceRange === value}
          onChange={(e) =>
            setFilteredState({ ...filterState, priceRange: e.target.value })
          }
        />
        <span className="ml-1">{range.label}</span>
      </label>
                 );
             })}
         </div>
   <button onClick={clearFilters} className='bg-red-500 py-1 px-4 text-white rounded'>Clear All Filters</button>
   {/* <button type="button" onClick={clearFilters}>Reset</button> */}

    </div>
  )
}

export default ShopFiltering
