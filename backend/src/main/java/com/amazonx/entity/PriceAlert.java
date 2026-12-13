package com.amazonx.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "price_alerts")
public class PriceAlert {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private Long productId;

    private double targetPrice;

    public PriceAlert() {}

    public Long getId() { return id; }

    public Long getUserId() { return userId; }

    public Long getProductId() { return productId; }

    public double getTargetPrice() { return targetPrice; }

    public void setUserId(Long userId) { this.userId = userId; }

    public void setProductId(Long productId) { this.productId = productId; }

    public void setTargetPrice(double targetPrice) { this.targetPrice = targetPrice; }
}