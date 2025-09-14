import { useState } from "react";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";
import './Filters.css'


const Filters = (props) => {
    const {filteredDishes, starterCount, mainCourseCount, 
           desertsCount, sidesCount, categorySelect, selectedCategory, 
           onChangeSearch, searchText, dishType, dishTypeSelect} = props

    const onSearchChange = event => {
        onChangeSearch(event.target.value)
    }

    const onClickSearchButton = () => {
        filteredDishes(searchText)
    }

    const handleCategorySelect = (category) => {
        categorySelect(category);
    }

    const handleDishType = (type) => {
        dishTypeSelect(type)
    }
    

    const starterClassName = selectedCategory === 'STARTER' ? 'selected' : ''
    const mainCourseClassName = selectedCategory === 'MAIN COURSE' ? 'selected' : ''
    const dessertClassName = selectedCategory === 'DESSERT' ? 'selected' : ''
    const sidesCLassName = selectedCategory === 'SIDES' ? 'selected' : ''

    const vegClassName = dishType === 'VEG' ? 'veg' : ''
    const nonVegClassName = dishType === 'NON-VEG' ? 'non-veg' : ''

    return(
        <div className="filters-container">
            <div className="search-bar-conatiner">
                <div className="input-container">
                    <MdOutlineKeyboardArrowLeft className="left-arrow-icon" />
                    <input type="search" className="input" value={searchText} onChange={onSearchChange} placeholder="Search dish for your party....." />
                </div>
                <button className="search-icon-btn" onClick={onClickSearchButton}>
                    <IoSearchOutline className="search-icon" />
                </button>
            </div>
            <ul className="dish-tabs">
                <li className={`list ${starterClassName}`} onClick={() => handleCategorySelect("STARTER")}>Starter {starterCount}</li>
                <li className={`list ${mainCourseClassName}`} onClick={() => handleCategorySelect("MAIN COURSE")}>Main Course {mainCourseCount}</li>
                <li className={`list ${dessertClassName}`} onClick={() => handleCategorySelect("DESSERT")}>Dessert {desertsCount}</li>
                <li className={`list ${sidesCLassName}`} onClick={() => handleCategorySelect("SIDES")}>Sides {sidesCount}</li>
            </ul>
            <div className="course-selected-container">
                <p className="main-course">Main Courses Selected</p>
                <div className="image-container">
                    <button className={`veg-btn ${vegClassName}`} type="button" onClick={() => handleDishType('VEG')}>
                        <img src="https://res.cloudinary.com/doqw33zgs/image/upload/v1757608515/Frame_19480_vhgwwh.svg" className="icon" alt="image" />
                    </button>
                    <button className={`nonveg-btn ${nonVegClassName}`} type="button" onClick={() => handleDishType('NON-VEG')}>
                        <img src="https://res.cloudinary.com/doqw33zgs/image/upload/v1757608512/Frame_1000008679_kabejy.svg" className="icon" alt="image" />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Filters