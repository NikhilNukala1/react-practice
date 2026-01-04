import {IMGURL} from "../utils/CommonConstants";
const CardComponent = ({ cardData }) => {
  const { info} = cardData || {};
  const { name, cuisines, cloudinaryImageId, avgRating } = info;
  const { slaString } = info.sla || {};
  const avgRatingValue = isNaN(parseFloat(avgRating)) ? avgRating : parseFloat(avgRating);
  const imageUrl = cloudinaryImageId
    ? IMGURL + cloudinaryImageId
    : "";

  return (
    <div className="card">
      {imageUrl && (
        <img
          className="card-image"
          src={imageUrl}
          alt={`${name} image`}
        />
      )}
      <div className="card-content">
        <h3>{name}</h3>
       <div className="card-footer">
        <div className="rating">
         <span>{avgRatingValue}</span>
         <span> ⭐ </span>
       </div>
       <span>{slaString}</span>
       </div>
        <p>{Array.isArray(cuisines) ? cuisines.join(", ") : cuisines}</p>
      </div>
    </div>
  );
}
export default CardComponent;