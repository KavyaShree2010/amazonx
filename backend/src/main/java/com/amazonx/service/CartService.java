package com.amazonx.service;

import java.util.List;
import java.util.Objects;

import org.springframework.stereotype.Service;

import com.amazonx.entity.CartItem;
import com.amazonx.repository.CartRepository;

@Service
public class CartService {

    private final CartRepository cartRepository;

    public CartService(CartRepository cartRepository) {
        this.cartRepository = cartRepository;
    }

    public CartItem addToCart(CartItem item) {
        if (item.getUserId() == null || item.getProductId() == null) {
            return null;
        }

        CartItem existing = cartRepository
                .findByUserIdAndProductId(item.getUserId(), item.getProductId())
                .orElse(null);

        if (existing != null) {
            existing.setQuantity(existing.getQuantity() + Math.max(item.getQuantity(), 1));
            return cartRepository.save(existing);
        }

        if (item.getQuantity() <= 0) item.setQuantity(1);
        return cartRepository.save(item);
    }

    public List<CartItem> getCartItems() {
        return cartRepository.findAll();
    }

    public List<CartItem> getCartItemsByUser(Long userId) {
        return cartRepository.findByUserId(userId);
    }

    public CartItem updateQuantity(Long userId, Long productId, int quantity) {
        CartItem existing = cartRepository.findByUserIdAndProductId(userId, productId).orElse(null);
        if (existing == null) return null;

        if (quantity <= 0) {
            cartRepository.delete(existing);
            return null;
        }

        existing.setQuantity(quantity);
        return cartRepository.save(existing);
    }

    public void removeItem(Long id) {
        cartRepository.deleteById(id);
    }

    public void removeItem(Long userId, Long productId) {
        cartRepository.deleteByUserIdAndProductId(userId, productId);
    }

    public void clearCart(Long userId) {
        List<CartItem> items = cartRepository.findByUserId(userId);
        if (!Objects.requireNonNull(items).isEmpty()) {
            cartRepository.deleteAll(items);
        }
    }
}