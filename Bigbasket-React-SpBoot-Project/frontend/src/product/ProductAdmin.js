import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

let ProductAdmin = () => {

    let [state, setState] = useState({
      product : []  
    })


    let navigate = useNavigate();

    useEffect(() => {

        let dataUrl = "http://localhost:9090/api/products";

        let getAllProduct = async() => {
            try {
                
                let response = await axios.get(dataUrl);
                console.log("Product List ::", response.data);

                setState(() => ({
                    product : response.data
                }))                
             }
        catch (error) {
            console.log("error in etching product data");
            
        }
       }
    getAllProduct() 

    }, [])

    let deleteProduct = async(id) => {
       
        let dataUrl = `http://localhost:9090/api/products/${id}`;

        try {
            await axios.delete(dataUrl);
            console.log("Product Deleted Successfully");

            setState((prevState) => ({
                product : prevState.product.filter((p) => p.id !== id)
            }))

            navigate("/products/admin");
            
        } catch (error) {
            console.log("error in deleting the product", error);
            alert('Failed to delete product, Please try again');
       }
    }


    let [searchItem, setSearchItem] = useState("")
    
    

     const filteredProducts = state.product.filter((product) =>
    product.name.toLowerCase().includes(searchItem.toLowerCase())
    );
    

    return (
        <React.Fragment>
            <div className="container">
                <div className="row">
                    <h3 className="text-danger">Product Admin</h3>
                    <p className="text-danger">Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque, optio saepe animi nesciunt tenetur iusto ipsa dolore nihil voluptates velit voluptate, error ipsum quam veritatis. Assumenda nihil odit omnis rerum ex, dolor totam?</p>
                </div>

                <div className="row mb-4">
                    <div className="col-md-6">
                        <form action="" className="d-flex" >
                        <input
                            name="searchItem"
                            value={searchItem}
                            onChange={(e) => setSearchItem(e.target.value)}
                            className="form-control me-4" type="search" placeholder="Search by Product Name..." />
                        <input type="submit" className="btn btn-outline-primary btn-sm" value="Search" />
                </form>
                    </div>
                    
                     <div className="col-md-4">
                        <form action="" className="d-flex" >
                        <input
                            name="searchItem"
                            value={searchItem}
                            onChange={(e) => setSearchItem(e.target.value)}
                            className="form-control me-4" type="search" placeholder="Search by Product Name..." />
                        <input type="submit" className="btn btn-outline-primary btn-sm" value="Search" />
                </form>
                     </div>
               </div>
                <Link to="/products/create" className="btn btn-success btn-sm">Create</Link>
                
                
                <div className="row mt-3">
                    <div className="col-md-9">
                        <table className="table table-hover table-striped text-center table-light">
                            <thead >
                                <tr>
                                    <th>SNO</th>
                                    <th>Product</th>
                                    <th>Name</th>
                                    <th>Prize</th>
                                    <th>Qty</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                  {/* {state.product.map((p) => {
                                return (
                                    <tr key={p.id}>
                                        <td>{p.id}</td>
                                        <td><img src={p.image} alt="" className="img-fluid" style={{width : "80px", height :"80px"}} /></td>
                                         <td>{p.name}</td>
                                        <td>{p.price}</td>
                                        <td>{p.qty}</td>
                                        <td>
                                            <Link  to={`/products/update/${p.id}`} className="btn btn-success btn-sm m-3">Update</Link>
                                            <Link  className="btn btn-danger btn-sm m-3" onClick={() => deleteProduct(p.id)}>Delete</Link>                                            
                                        </td>
                                    </tr>
                           
                                )
                            })} */}
                                
                                {
                                    // filteredProducts > 0 ? () : ()
                                    filteredProducts.length > 0 ? (
                                        filteredProducts.map((p) => (
                                         <tr key={p.id}>
                                        <td>{p.id}</td>
                                        <td><img src={p.image} alt="" className="img-fluid" style={{width : "80px", height :"80px"}} /></td>
                                         <td>{p.name}</td>
                                        <td>{p.price}</td>
                                        <td>{p.qty}</td>
                                        <td>
                                            <Link  to={`/products/update/${p.id}`} className="btn btn-success btn-sm m-3">Update</Link>
                                            <Link  className="btn btn-danger btn-sm m-3" onClick={() => deleteProduct(p.id)}>Delete</Link>                                            
                                        </td>
                                    </tr>
                                     ))
                                    ) : (
                                            <tr>
                                                <td colSpan="6"  className="text-danger"> 
                                                No Matching product found..
                                                </td>
                                            </tr>
                                     )
                                }
                          </tbody>
                        </table>
                    </div>
                </div>
           </div>
    </React.Fragment>)
}

export default ProductAdmin;