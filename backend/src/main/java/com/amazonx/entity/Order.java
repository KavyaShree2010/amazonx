package com.amazonx.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name="orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private double totalPrice;

    private String status;

    private LocalDateTime createdAt;

    public Order(){}

    public Long getId(){ return id; }

    public Long getUserId(){ return userId; }

    public double getTotalPrice(){ return totalPrice; }

    public String getStatus(){ return status; }

    public LocalDateTime getCreatedAt(){ return createdAt; }

    public void setUserId(Long userId){ this.userId=userId; }

    public void setTotalPrice(double totalPrice){ this.totalPrice=totalPrice; }

    public void setStatus(String status){ this.status=status; }

    public void setCreatedAt(LocalDateTime createdAt){ this.createdAt=createdAt; }
}