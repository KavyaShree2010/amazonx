package com.amazonx.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.amazonx.entity.Order;
import com.amazonx.entity.OrderItem;
import com.amazonx.entity.Product;
import com.amazonx.repository.CartRepository;
import com.amazonx.repository.OrderItemRepository;
import com.amazonx.repository.OrderRepository;
import com.amazonx.repository.ProductRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final CartRepository cartRepository;
    private final ProductRepository productRepository;

    public OrderService(
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            CartRepository cartRepository,
            ProductRepository productRepository
    ) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
    }

    public Order createOrder(Order order) {
        return orderRepository.save(order);
    }

    public List<Order> getOrders() {
        return orderRepository.findAll();
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public Order checkout(Long userId) {
        List<com.amazonx.entity.CartItem> cartItems = cartRepository.findByUserId(userId);
        if (cartItems.isEmpty()) return null;

        double total = 0;
        for (com.amazonx.entity.CartItem item : cartItems) {
            Product product = productRepository.findById(item.getProductId()).orElse(null);
            if (product == null || product.getStock() < item.getQuantity()) {
                return null;
            }
            total += product.getPrice() * item.getQuantity();
        }

        Order order = new Order();
        order.setUserId(userId);
        order.setStatus("PLACED");
        order.setTotalPrice(total);
        order.setCreatedAt(LocalDateTime.now());
        Order saved = orderRepository.save(order);

        List<OrderItem> items = cartItems.stream().map(item -> {
            Product product = productRepository.findById(item.getProductId()).orElse(null);
            if (product == null) return null;

            product.setStock(product.getStock() - item.getQuantity());
            productRepository.save(product);

            OrderItem oi = new OrderItem();
            oi.setOrderId(saved.getId());
            oi.setProductId(item.getProductId());
            oi.setQuantity(item.getQuantity());
            oi.setPrice(product.getPrice());
            return oi;
        }).filter(java.util.Objects::nonNull).collect(Collectors.toList());

        orderItemRepository.saveAll(items);
        cartRepository.deleteAll(cartItems);
        return saved;
    }
}