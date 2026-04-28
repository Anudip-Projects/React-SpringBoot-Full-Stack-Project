import axios from "axios";
import React, { useEffect, useState } from "react";

let ProductList = () => {

    let [state, setState] = useState({
        product : []
    })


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


    return (
       
         <React.Fragment>          
           
            <div className="container">
                <div className="row">
                    
                    {
                        state.product.length > 0 ? state.product.map((p) => (
                            <React.Fragment>
                                {
                     <div className="col-md-3 mt-5">
                        <div className="card">
                            <div className="card-header">
                                     <img src={p.image} alt="" className="img-fluid m-2 p-2" style={{width:'210px' , height:'150px'}}/>   
                            </div>

                            <div className="card-body">
                                 <ul className="list-group">
                                                    <li className="list-group-item">
                                                        Name : {p.name}
                                                    </li>  
                                                     <li className="list-group-item">
                                                        Prize : {p.price}
                                                    </li>  
                                                     <li className="list-group-item">
                                                        Qty : {p.qty}
                                                    </li>  
                                </ul>
                            </div>
                        </div>
                        </div>
                                }
                            </React.Fragment>
                        )) : null
                    }
                </div>
            </div>
        </React.Fragment>
    
    )
}

export default ProductList;