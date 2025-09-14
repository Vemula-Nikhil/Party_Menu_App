import { useState, useEffect } from "react";
import { MdOutlineKeyboardArrowUp, MdKeyboardArrowRight } from "react-icons/md";

import MockDishes from '../data/MockDishes';
import DishCard from './DishCard.js'
import Filters from './Filters'
import './DishList.css'
import { type } from "@testing-library/user-event/dist/type/index.js";


const DishList = () => {
    const [expandedId, setExpandedId] = useState(null);
    const dishes = MockDishes
    let [filterDishes, setDishes] = useState(dishes)
    const [searchText, setSearchText] = useState('')
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [dishType, setDishType] = useState(null)

    const onChangeSearch = (text) => {
        setSearchText(text)
    }

    const filteredDishes = (searchText) => {
        setDishes(dishes.filter(eachDish => 
            eachDish.name.toLowerCase().includes(searchText.toLowerCase())
        ))
        setSelectedCategory(null)
        setSearchText('')
    }

    const categorySelect = (category) => {
        setSelectedCategory(prev => (prev === category ? null : category));
    }

    const dishTypeSelect = (type) => {
        setDishType(prev => (prev === type) ? null : type)
    }


    useEffect(() => {
        if (selectedCategory) {
            setDishes(dishes.filter(dish => dish.mealType === selectedCategory));
        } else {
            setDishes(dishes);
        }
    }, [selectedCategory, dishes]);

    useEffect(() => {
        if(dishType){
            setDishes(filterDishes.filter(dish => dish.type === dishType))
        } else{
            setDishes(dishes)
        }
    }, [dishType, dishes])

    const [cart, setCart] = useState([]);

    const onAdd = (dish) => setCart([...cart, dish]);
    const onRemove = (id) => setCart(cart.filter(d => d.id !== id));

    const starterCount = cart.filter(dish => dish.mealType === "STARTER").length;
    const sidesCount = cart.filter(dish => dish.mealType === "SIDES").length;
    const mainCourseCount = cart.filter(dish => dish.mealType === "MAIN COURSE").length;
    const desertsCount = cart.filter(dish => dish.mealType === "DESSERT").length;

    const totalDishesSelected = starterCount + sidesCount + mainCourseCount + desertsCount

    return(
        <div className="dish-list">
            <Filters filteredDishes={filteredDishes} starterCount={starterCount} 
                     sidesCount={sidesCount} 
                     mainCourseCount={mainCourseCount} 
                     desertsCount={desertsCount}
                     searchText={searchText}
                     onChangeSearch={onChangeSearch}
                     categorySelect={categorySelect}
                     selectedCategory={selectedCategory}
                     dishType={dishType}
                     dishTypeSelect={dishTypeSelect} />
            <div className="dish-list-container">
                <div className="heading-container">
                    <h1 className="heading">North Indian</h1>
                    <MdOutlineKeyboardArrowUp className="up-arrow-icon" />
                </div>
                <ul className="dishes-ul">
                    {filterDishes.map(eachDish => (
                        <DishCard key={eachDish.id} dishDetails={eachDish}
                            inCart={cart.some(d => d.id === eachDish.id)}
                            onAdd={onAdd}
                            onRemove={onRemove}
                            isExpanded={expandedId === eachDish.id}
                            onToggle={() =>
                            setExpandedId(expandedId === eachDish.id ? null : eachDish.id)
                        } />
                    ))}
                </ul>
                <div className="total-dishes-container">
                    <div className="count-container">
                        <p className="total-dishes-count">Total Dish Selected {totalDishesSelected}</p>
                        <MdKeyboardArrowRight height={20} width={20} />
                    </div>
                    <div className="continue-btn-container">
                        <button type="button" className="continue-btn">Continue</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DishList