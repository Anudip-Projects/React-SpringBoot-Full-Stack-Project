package in.aachal.service;

import java.util.List;
import java.util.Optional;

import in.aachal.entity.Product;

public interface IProductService {

	// Create a new product
    Product saveProduct(Product product);

    // Get all products
    List<Product> getAllProducts();

    // Get product by ID
    Optional<Product> getProductById(Integer id);

    // Update an existing product
    Product updateProduct(Integer id, Product product);

    // Delete a product by ID
   

	void deleteProduct(Integer id);
}
