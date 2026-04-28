import Image from 'next/image';
import React from 'react';

const FoodCard = ({food}) => {
    const {image_link, dish_name} = food;
    console.log(food);
    return (
        <div>
            <div className="card bg-base-100 shadow-sm">
                <figure>
                    {/* <img
                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                    alt="Shoes" /> */}
                    <Image src={image_link} width='150' height='150' alt={dish_name} />
                </figure>
                <div className="card-body text-center">
                    <h2 className="card-title justify-center">{dish_name}</h2>
                    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                    <div className="card-actions justify-center">
                        <button className="btn btn-primary">Buy Now</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;