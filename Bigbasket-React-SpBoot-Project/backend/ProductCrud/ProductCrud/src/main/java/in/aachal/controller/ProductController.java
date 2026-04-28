package in.aachal.controller;

  
 import in.aachal.entity.Product;
 import in.aachal.service.IProductService;
import jakarta.persistence.criteria.Path;

import org.springframework.beans.factory.annotation.Autowired;
 import org.springframework.http.ResponseEntity;
 import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.List;
 import java.util.Optional;

 @CrossOrigin(origins = "http://localhost:3000") 
 @RestController
 @RequestMapping("/api/products") // Base URL for all product APIs
 public class ProductController {

     @Autowired
     private IProductService productService;

     // Create a new product
     @PostMapping
     public ResponseEntity<Product> createProduct(@RequestBody Product product) {
         Product savedProduct = productService.saveProduct(product);
         return ResponseEntity.ok(savedProduct);
     }

     // Get all products
     @GetMapping
     public ResponseEntity<List<Product>> getAllProducts() {
         List<Product> products = productService.getAllProducts();
         return ResponseEntity.ok(products);
     }

     // Get product by ID
     @GetMapping("/{id}")
     public ResponseEntity<Product> getProductById(@PathVariable Integer id) {
         Optional<Product> product = productService.getProductById(id);
         return product.map(ResponseEntity::ok)
                       .orElseGet(() -> ResponseEntity.notFound().build());
     }

     // Update an existing product
     @PutMapping("/{id}")
     public ResponseEntity<Product> updateProduct(@PathVariable Integer id, @RequestBody Product product) {
         try {
             Product updatedProduct = productService.updateProduct(id, product);
             return ResponseEntity.ok(updatedProduct);
         } catch (RuntimeException e) {
             return ResponseEntity.notFound().build();
         }
     }

     // Delete a product by ID
     @DeleteMapping("/{id}")
     public ResponseEntity<String> deleteProduct(@PathVariable Integer id) {
         try {
             productService.deleteProduct(id);
             return ResponseEntity.ok("Product deleted successfully with ID: " + id);
         } catch (RuntimeException e) {
             return ResponseEntity.notFound().build();
         }
     }
     


 }

//POST http://localhost:9090/api/products
 //GET http://localhost:9090/api/products
//PUT http://localhost:9090/api/products/1
 //DELETE http://localhost:9090/api/products/1
