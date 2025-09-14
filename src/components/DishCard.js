import {useState} from 'react'
import Popup from 'reactjs-popup'
import "reactjs-popup/dist/index.css";
import './DishCard.css'

const DishCard = (props) => {
    const {dishDetails, isExpanded, onToggle, inCart, onAdd, onRemove} = props
    const {id, name, description, type, image, onClickIngredients, ingredients  } = dishDetails

    const [isPopupActive, setPopupActive] = useState(false)
    
    return(
        <>
        <Popup
            modal
                trigger={
                    <li className={`dish-card-container ${isPopupActive ? "active-popup" : ""}`}>
                        <div className='dish-details-container'>
                            <div className='dish-name-container'>
                                <h1 className='dish-name'>{name}</h1>
                                <img src="https://res.cloudinary.com/doqw33zgs/image/upload/v1757596590/Frame_19479_yrn7ne.svg" className='frame-img' alt="frame" />
                            </div>
                            <p className='description' > {isExpanded ? description : `${description.substring(0, 49)}...`} <span className='read-more' onClick={onToggle}>{isExpanded ? " Show less" : " Read more"}</span></p>
                            <div className='ingredient-container'>
                                <img src="https://res.cloudinary.com/doqw33zgs/image/upload/v1757596793/fi_15315413_c9j4oa.svg" className='Ingredient-image' alt="Ingredient" />
                                <p className='ingredient'>Ingredient</p>
                            </div>
                        </div>
                        <div className='add-btn-container'>
                            <img src={image} className='dish-image' alt={name} />
                            {inCart ? (
                                <button className="remove-btn" onClick={() => onRemove(id)}>Remove -</button>
                            ) : (
                                <button className="add-btn" onClick={() => onAdd(dishDetails)}>Add +</button>
                            )}
                            
                        </div>
                    </li>
                }
                onOpen={() => setPopupActive(true)}
                onClose={() => setPopupActive(false)}
            >
                <div className='popup'>
                    <img src={image} className='dish-image popup-image' alt={name} />
                    <div className='add-on-container'>
                        <div className='dish-name-container'>
                            <h1 className='dish-name'>{name}</h1>
                            <img src="https://res.cloudinary.com/doqw33zgs/image/upload/v1757596590/Frame_19479_yrn7ne.svg" className='frame-img' alt="frame" />
                        </div>
                        {inCart ? (
                            <button className="remove-btn" onClick={() => onRemove(id)}>Remove -</button>
                        ) : (
                            <button className="add-btn" onClick={() => onAdd(dishDetails)}>Add +</button>
                        )}
                    </div>
                    <p className='description'><span>North Indian </span>{description}</p>
                    <div className='ingredient-container' onClick={onClickIngredients}>
                        <img src="https://res.cloudinary.com/doqw33zgs/image/upload/v1757596793/fi_15315413_c9j4oa.svg" className='Ingredient-image' alt="Ingredient" />
                        <p className='ingredient'>Ingredient</p>
                    </div>
                </div>
            </Popup>
        
        </>
    )
}

export default DishCard