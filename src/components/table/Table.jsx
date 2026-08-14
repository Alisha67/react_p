import React, { useEffect, useState } from "react";
import axios from "axios";

const Table = () => {
  const [products, setProducts] = useState([]);

  console.log("products", products);

  const getStudentDetails = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/products");
      setProducts(response.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getStudentDetails();
  }, []);

  return (
    <div>
      {/* <button onClick={getStudentDetails}>Product</button> */}

      <table className="table">
        <thead>
          <tr>
            <th scope="col">Availability Status</th>
            <th scope="col">Brand</th>
            <th scope="col">Category</th>
            <th scope="col">Description</th>
            <th scope="col">Price</th>
            <th scope="col">Image</th>
          </tr>
        </thead>

        <tbody>
          {products.map((item, index) => (
            <tr key={index}>
              <th scope="row">{item.availabilityStatus}</th>
              <td>{item.brand}</td>
              <td>{item.category}</td>
              <td>{item.description}</td>
              <td>{item.price}</td>
              <td>
                <img src={item.thumbnail} alt={item.title} style={{ height: "50px", width: "50px" }} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
