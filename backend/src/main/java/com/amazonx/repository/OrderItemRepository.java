package com.amazonx.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.amazonx.entity.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findByOrderIdIn(List<Long> orderIds);

    boolean existsByOrderIdInAndProductId(List<Long> orderIds, Long productId);
}
