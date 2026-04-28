'use client'
import FoodCard from '@/Components/FoodCard';
import LoadingCard from '@/Components/LoadingCard';
import React, { useEffect, useState } from 'react';



const FoodsCC = () => {
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchingInt, setSearchingInt] = useState('');
    const [category, setCategory] = useState('');


    useEffect(() => {
        setLoading(true);
        fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods?category=${category}`)
            .then(res => res.json())
            .then(data => {
                setFoods(data?.data || [])
            })
            .catch(error => console.log(error))
            .finally(() => setLoading(false));
    }, [category]);

    const handleSearch = () => {
        const expectedFoods = foods.filter(food => food.dish_name.toLowerCase().includes(searchingInt.toLowerCase()));
        console.log(expectedFoods);
        setFoods(expectedFoods)
    }

    const handleOnChange = (e) => {
        setSearchingInt(e.target.value);
        handleSearch();
    }
    
    const handleFilter = (e) => {
        const value = e.target.value;
        // const expectedFoods = foods.filter((food) => food.category === value);
        // setFoods(expectedFoods);
        setCategory(value);
        console.log
        console.log(value);
    }

    return (
        <div className='container mx-auto text-center'>
            <h2 className='text-3xl mt-10'>Discover Delicious Foods</h2>

            <div className='mt-5 w-full flex justify-center items-center'>
                <div className="join">
                    <div>
                        <label className="input validator join-item border-orange-500 m">
                        
                        <input 
                            className=''
                            value={searchingInt}
                            onChange={handleOnChange}
                            type="text" 
                            placeholder="Search foods" 
                            required />
                        </label>
                        <div className="validator-hint hidden">Enter valid food name</div>
                    </div>
                    <button onClick={handleSearch} className="btn bg-orange-500 border-none join-item">Search</button>
                </div>

                <div>
                    {/* <div className="dropdown dropdown-center">
                        <div tabIndex={0} role="button" className="btn m-1">Click  ⬇️</div> */}
                        <select onChange={handleFilter} className="ml-2 px-5 h-10 bg-zinc-100 dark:bg-zinc-800 border border-transparent focus:border-orange-500 rounded-sm outline-none text-lg">
                            <option value='' className='btn bg-gray-700 hover:bg-gray-800/90 active:bg-gray-900'>All Categories</option>
                            <option value={'burger'} className='btn bg-gray-700 hover:bg-gray-800/90 active:bg-gray-900'>Burger</option>
                            <option value={'pizza'} className='btn bg-gray-700 hover:bg-gray-800/90 active:bg-gray-900'>Pizza</option>
                            <option value={'biriyani'} className='btn bg-gray-700 hover:bg-gray-800/90 active:bg-gray-900'>Biriyani</option>
                            <option value={'beverage'} className='btn bg-gray-700 hover:bg-gray-800/90 active:bg-gray-900'>Beverage</option>
                            <option value={'dish'} className='btn bg-gray-700 hover:bg-gray-800/90 active:bg-gray-900'>Dish</option>
                        </select>
                    {/* </div> */}
                </div>
            </div>
            <div>
                {
                    loading ? <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10'><LoadingCard /></div> : foods.length === 0 ? <div className='w-full h-50 text-center content-center'>
                        <h2 className='text-4xl'>No foods found</h2>
                        <p className='mt-2'>Try different search and category.</p>
                    </div> :
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10'>
                        {foods.map(food => <FoodCard key={food.id} food={food} />)}
                    </div>
                    
                }
            </div>
        </div>
    );
};

export default FoodsCC;