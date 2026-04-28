import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

let CreateProduct = () => {

    let navigate = useNavigate();
    let [state, setState] = useState({
        product: {
            name: '',
            image: '',
            price: '',
            qty: '',
            info :''
        }
    })


    let updateInput = (e) => {
        e.preventDefault();
        setState((prevState) => ({
            product: {
                ...prevState.product,
                [e.target.name] : e.target.value
           }
        }))    
    }

   

     const updateImage = async (e) => {
            let imageFile = e.target.files[0]; // Get the selected file
            if (!imageFile)
                return;
        
            try {
              let base64Image = await convertBase64String(imageFile);
              setState((prevState) => ({
                product: {
                  ...prevState.product,
                  image: base64Image
                }
              }));
              console.log("Base64 Image:", base64Image); // Debugging
            } catch (error) {
              console.error("Image Conversion Error:", error);
            }
          };
        
          // Converts image file to Base64 using a Promise
          const convertBase64String = (imageFile) => {
            return new Promise((resolve, reject) => {
              let fileReader = new FileReader();
        
              fileReader.onload = () => resolve(fileReader.result); // Resolve with base64 string
              fileReader.onerror = () => reject("Error converting image to Base64");
        
              fileReader.readAsDataURL(imageFile); // Convert file to Base64
            });
        };
   
 let submitProduct = async (e) => {
        e.preventDefault();
        console.log(state.product);
        
        // 

        let dataUrl = `http://localhost:9090/api/products`;

        try {
            let response =  await axios.post(dataUrl, state.product);
            console.log("Product Saved Successfully", response.data);
            
        } catch (error) {
            console.error("Error in Saving product", error);
        }

        navigate("/products/admin");
    }

    return (


        <React.Fragment>
            <div className="container mt-3">
                <pre>{JSON.stringify(state.product) }</pre>
                <div className="row">
                    <h3>Create a Product</h3>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Provident a quibusdam expedita consequuntur porro. Eos soluta culpa non eius maiores quisquam tenetur totam qui dicta! Corrupti nulla qui molestias minima exercitationem molestiae eveniet fugiat.</p>
                </div>

                <div className="row">
                    <div className="col-md-4">
                        <div className="card">
                            <div className="card-header bg-success">
                                <h3>Create a Product</h3>
                            </div>

                            <div className="card-body">
                                <form action="" onSubmit={submitProduct}>
                                    <div className="form-group m-3">
                                        <input
                                            name="name"
                                            value={state.product.name}
                                            onChange={updateInput}
                                            type="text" placeholder="Product Name" className="form-control" />
                                    </div>
                                    <div className="form-group m-3">
                                        <input
                                               //name="image"
                                            // value={state.product.image}
                                             onChange={updateImage}
                                            type="file" placeholder="Product Image" className="form-control" />
                                    </div>
                                    <div className="form-group m-3">
                                        <input
                                              name="price"
                                            value={state.product.price}
                                            onChange={updateInput}
                                            type="number" placeholder="Product Prize" className="form-control" />
                                    </div>
                                    <div className="form-group m-3">
                                        <input
                                              name="qty"
                                            value={state.product.qty}
                                            onChange={updateInput}
                                            type="number" placeholder="Product Qty" className="form-control" />
                                    </div>
                                    <div className="form-group m-3">
                                        <textarea
                                              name="info"
                                            value={state.product.info}
                                            onChange={updateInput}
                                            placeholder="Product Info" className="form-control"></textarea>
                                    </div>
                                    
                                    <div>
                                        <input type="submit" className="btn btn-sm btn-success m-2"  value="Create"/>
                                    </div>
                                </form>
                            </div>
                       </div>
                    </div>
                </div>
            </div>
    </React.Fragment>)
}

export default CreateProduct;