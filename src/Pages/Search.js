import { useEffect, useState } from "react";
import "./../Style/search.css";
import { useOutletContext } from "react-router-dom";

const Search=()=>{
    const {restaurants} = useOutletContext();
    const [inputValue, setinputValue ] = useState("");
    const [filteredData, setFilteredData] = useState([]);

    const popularRestaurants = [
  {
    id: 1,
    name: "Chinese Wok",
    image: "/images/e0839ff574213e6f35b3899ebf1fc597.avif",
  },
  {
    id: 2,
    name: "BOX8 - Desi Meals",
    image: "/images/69a061b7e0f951cef2b4947946f94ec6.avif",
  },
  {
    id: 3,
    name: "Bikanervala",
    image: "/images/cvlzrm29oykvw034oomn.avif",
  },
  {
    id: 4,
    name: "White Hart",
    image: "/images/c99965eeb99faed4e5950ae5646ae7c1.avif",
  },
  {
    id: 5,
    name: "Chicago Pizza",
    image: "/images/80f040545552605e33eba09f8fa30be9.avif",
  },
  {
    id: 6,
    name: "Bakingo",
    image: "/images/05994df0e49725bd230146c320b8f7aa.avif",
  },
  {
    id: 7,
    name: "Khadak Singh Da Dhaba",
    image: "/images/94654fdf308764cd0faf83dba35bcdc3.avif",
  },
  {
    id: 8,
    name: "Dhaba 99",
    image: "/images/lghimekkzny2mlztsnmc.avif",
  },
];


    const handleChange = (e) => {
        setinputValue(e.target.value);
    };

    useEffect(() => {
        const timerId = setTimeout(()=> {
            if (inputValue.trim().length === 0) {
                setFilteredData([]);
                return;
            } 

            const filtered = restaurants.filter((res) => {
                    const name = res?.info?.name?.toLowerCase();
                    const search = inputValue.toLowerCase();
                    return name && name.includes(search);
                });
                setFilteredData(filtered);
            
        }, 300);

        return () => clearTimeout(timerId);
    }, [inputValue, restaurants]);

    return (
        <div className="search">
            <div className="search__container">
            <input type="text" value={inputValue} placeholder="Search Restaurants and Food" className="search__field" onChange={handleChange}></input>
            </div>
            {inputValue.trim() === "" && (
                <>
                    <h2 style={{ marginTop: "30px" }}>Popular Restaurants</h2>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "10px" }}>
                        {popularRestaurants.map((restaurant) => (
                            <div key={restaurant.id} style={{ textAlign: "center" }}>
                            <img
                                src={restaurant.image}
                                alt={restaurant.name}
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    borderRadius: "50%",
                                    objectFit: "cover",
                                }}
                            />
                            <p style={{ width: "80px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                {restaurant.name}
                            </p>
                            </div>
                        ))}
                    </div>
                </>
            )}
            {/* Showing search results */}
            <div className="search__results">
                {filteredData.length > 0 ? (
                    filteredData.map((res) => (
                        <div key={res.info.id} className="search__result">
                            <img
                                src={`/images/${res.info.cloudinaryImageId}.avif`}
                                alt={res.info.name}
                                style={{ width: '50px', height: '50px', objectFit: 'cover', margin: '10px' }}
                            />
                            <span>{res.info.name}</span>
                            {/* <p>{res.info.cuisines?.join(", ")}</p> */}
                        </div>
                    ))
                ) : ( inputValue && <p>No results found</p>
                    
                )}
            </div>
        </div>
    );
};

export default Search;