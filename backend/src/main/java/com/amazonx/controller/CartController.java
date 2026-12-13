package com.amazonx.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.amazonx.entity.CartItem;
import com.amazonx.service.CartService;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin("*")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @PostMapping("/add")
    public CartItem addItem(@RequestBody CartItem item) {
        return cartService.addToCart(item);
    }

    @GetMapping
    public List<CartItem> getCart(@RequestParam(required = false) Long userId) {
        if (userId != null) {
            return cartService.getCartItemsByUser(userId);
        }
        return cartService.getCartItems();
    }

    @PatchMapping("/quantity")
    public CartItem updateQuantity(@RequestBody Map<String, Object> payload) {
        Long userId = Long.valueOf(String.valueOf(payload.get("userId")));
        Long productId = Long.valueOf(String.valueOf(payload.get("productId")));
        int quantity = Integer.parseInt(String.valueOf(payload.get("quantity")));
        return cartService.updateQuantity(userId, productId, quantity);
    }

    @DeleteMapping("/{id}")
    public void remove(@PathVariable Long id) {
        cartService.removeItem(id);
    }

    @DeleteMapping
    public void removeByUserAndProduct(
            @RequestParam Long userId,
            @RequestParam Long productId
    ) {
        cartService.removeItem(userId, productId);
    }

    @DeleteMapping("/clear")
    public void clear(@RequestParam Long userId) {
        cartService.clearCart(userId);
    }
}