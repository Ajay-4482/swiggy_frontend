import { useNavigate, useOutletContext } from "react-router-dom";
import "./../Style/list.css";

const RestaurantList = () => {
    const {restaurants, loading} = useOutletContext();
    const navigate = useNavigate();
    const handleDelete = async(id) => {
        if(window.confirm("Are you really want to delete this restaurant?")) {
            await fetch(`https://swiggy-backend-jxw2.onrender.com/api/v1/restaurants/${id}`, {
                method: "DELETE",
            });
            window.location.reload();
        }
    };

    return(
        <div className="restaurant">
            <div className="restaurant">
                <h2>Restaurant List</h2>
                <div className="add-btn-wrapper">
                    <button onClick={() => navigate("/create")}>+ Add Restaurant</button>
                </div>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Area</th>
                        <th>Rating</th>
                        <th>Cuisines</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {restaurants.map((res) => (
                        <tr key={res._id}>
                            <td>{res.name}</td>
                            <td>{res.areaName}</td>
                            <td>{res.avgRating}</td>
                            <td>{res.cuisines?.join(", ")}</td>
                            <td>
                                <button onClick={() => {handleDelete(res._id)}}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default RestaurantList;