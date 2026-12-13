package com.amazonx.service;

import java.util.List;
import java.util.Objects;

import org.springframework.stereotype.Service;

import com.amazonx.entity.Product;
import com.amazonx.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id).orElse(null);
    }

    public Product addProduct(Product product) {
        return productRepository.save(product);
    }

    public List<Product> searchProducts(String q, String category) {
        if (category != null && !category.isBlank() && !Objects.equals(category, "All")) {
            return productRepository.findByCategoryIgnoreCase(category);
        }

        if (q != null && !q.isBlank()) {
            return productRepository.findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(q, q);
        }

        return productRepository.findAll();
    }

    public Product updateProduct(Long id, Product input) {
        Product existing = productRepository.findById(id).orElse(null);
        if (existing == null) return null;

        existing.setName(input.getName());
        existing.setDescription(input.getDescription());
        existing.setPrice(input.getPrice());
        existing.setStock(input.getStock());
        existing.setCategory(input.getCategory());
        existing.setImageUrl(input.getImageUrl());
        return productRepository.save(existing);
    }

    public Product updatePrice(Long id, double price) {
        Product existing = productRepository.findById(id).orElse(null);
        if (existing == null) return null;
        existing.setPrice(price);
        return productRepository.save(existing);
    }

    public Product updateStock(Long id, int stock) {
        Product existing = productRepository.findById(id).orElse(null);
        if (existing == null) return null;
        existing.setStock(stock);
        return productRepository.save(existing);
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
}