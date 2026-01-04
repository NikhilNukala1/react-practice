import cardsData from "../utils/MockData";
import CardComponent from "./CardComponent";
import { useState, useEffect } from "react";
const Body = () => {
  const [filteredData, setFilteredData] = useState([]);
  const [restaurantData, setRestaurantData] = useState([]);
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const res = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.38430&lng=78.45830&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
      );
      const json = await res.json();
      let restaurants = [];
      const cards = json?.data?.cards || [];

      for (const c of cards) {
        const r = c?.card?.card?.gridElements?.infoWithStyle?.restaurants;
        if (Array.isArray(r) && r.length) {
          restaurants = r;
          break;
        }
      }
      setFilteredData(restaurants);
      setRestaurantData(restaurants);
    } catch (err) {
      console.error("Failed to fetch restaurant data", err);
      setFilteredData(cardsData);
      setRestaurantData(cardsData);
    }
  };
  return (
    <div className="body">
      <div className="search-container">
        <div className="search">
          <input
            type="text"
            className="search-input"
            placeholder="Search for restaurants and food"
            onChange={(e) => {
              const searchText = e.target.value.toLowerCase();
              const filtered = restaurantData.filter((card) =>
                card?.info?.name?.toLowerCase().includes(searchText)
              );
              if (searchText === "") {
                setFilteredData(restaurantData);
                return;
              }
              setFilteredData(filtered);
            }}
          />
        </div>
        <div className="filter">
          <button
            className="filter-btn"
            onClick={() => {
              setFilteredData(
                filteredData.filter(
                  (card) => parseFloat(card?.info?.avgRating) > 4.5
                )
              );
            }}
          >
            Filter
          </button>
        </div>
      </div>
      <div className="card-container">
        {filteredData.map((card) => (
          <CardComponent key={card.info.id} cardData={card} />
        ))}
      </div>
    </div>
  );
};
export default Body;
