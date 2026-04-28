package in.aachal.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import in.aachal.entity.Product;
import in.aachal.repo.ProductRepo;

import java.util.List;
import java.util.Optional;

@Service
public class ProductServiceImpl implements IProductService {  // Updated class name

    @Autowired
    private ProductRepo productRepository; // JPA Repository

    // Create a new product
    @Override
    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    // Get all products
    @Override
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    // Get a single product by ID
    @Override
    public Optional<Product> getProductById(Integer id) { // Using Integer instead of Long
        return productRepository.findById(id);
    }

    // Update an existing product
    @Override
    public Product updateProduct(Integer id, Product product) {
        if (productRepository.existsById(id)) {
            product.setId(id); // Ensure the same ID is used
            return productRepository.save(product);
        } else {
            throw new RuntimeException("Product not found with id: " + id);
        }
    }

    // Delete a product by ID
    @Override
    public void deleteProduct(Integer id) {
        if (productRepository.existsById(id)) {
            productRepository.deleteById(id);
        } else {
            throw new RuntimeException("Product not found with id: " + id);
        }
    }
}
