import axios from 'axios';
import React, { useEffect, useState } from 'react';
import './AddProduct.css';

function AddProduct() {
  const [id, setId] = useState(0);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [price, setPrice] = useState(0);

  const [products, setProducts] = useState([]);

  const [btn,setBtn]=useState('Save');


  const handleSubmit = () => {
    if(btn==="Save"){

      axios.post('http://localhost:3000/', { id, name, description, image, price })
      .then((res) => {
        alert("Item added successfully");
        setProducts(res.data.products);
      })
      .catch(err => console.log(err));
    }else{
       axios.put(`http://localhost:3000/update/${id}`, {name, description, image, price })
      .then((res) => {
        alert("Item updated successfully");
        setProducts(res.data.products);
        setId(0);
        setName('');
        setDescription('');
        setImage('');
        setPrice(0);
        setBtn('Save');

      })
      .catch(err => console.log(err));
    }
  };

  useEffect(() => {
    axios.get('http://localhost:3000/')
      .then((res) => {
        setProducts(res.data.products)
        // setId(products.length+1);
      })
      .catch((err) => console.log(err));
  }, [])



  const handleDelete = (id) => {
    axios.delete(`http://localhost:3000/delete/${id}`)
      .then((res) => {
        alert('data deleted successfully');
        setProducts(products.filter((item) => item.id !== id));
      })
      .catch((err) => console.log(err));
  }

  const handleEdit = (id) => {
        const product = products.find((item)=>item.id === id);
        setId(product.id);
        setName(product.name);
        setDescription(product.description);
        setImage(product.image);
        setPrice(product.price);
        setBtn('Update');
  }

  if (!products) return;
  return (
    <>
      <div className="container">
        <div className="card">
          <h1 className="title">Add Product</h1>

          <input type="text" placeholder="ID"
            value={id} onChange={(e) => setId(e.target.value)}
            className="input" />

          <input type="text" placeholder="Product Name"
            value={name} onChange={(e) => setName(e.target.value)}
            className="input" />

          <input type="text" placeholder="Description"
            value={description} onChange={(e) => setDescription(e.target.value)}
            className="input" />

          <input type="text" placeholder="Image URL"
            value={image} onChange={(e) => setImage(e.target.value)}
            className="input" />

          <input type="number" placeholder="Price"
            value={price} onChange={(e) => setPrice(e.target.value)}
            className="input" />

          <button onClick={handleSubmit} className="btn">{btn}</button>
        </div>

      </div>

      <table style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>id</th>
            <th>image</th>
            <th>name</th>
            <th>description</th>
            <th>price</th>
            <th>action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item, index) => {
            return (
              <tr key={index}>
                <td>{item.id}</td>
                <td><img src={item.image} alt="" height={50} width={50} /></td>
                <td>{item.name}</td>
                <td>{item.description.slice(0, 10)}...</td>
                <td>{item.price}</td>
                <td><button onClick={()=>handleEdit(item.id)}>Edit</button><button onClick={() => handleDelete(item.id)}>Delete</button></td>
              </tr>
            )
          })}
        </tbody>
      </table>

    </>
  );
}

export default AddProduct;
