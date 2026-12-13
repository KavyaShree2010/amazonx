package com.amazonx.entity;

import jakarta.persistence.*;

@Entity
@Table(name="reviews")
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private Long productId;

    private int rating;

    private String comment;

    private boolean verifiedBuyer;

    public Review(){}

    public Long getId(){ return id; }

    public Long getUserId(){ return userId; }

    public Long getProductId(){ return productId; }

    public int getRating(){ return rating; }

    public String getComment(){ return comment; }

    public boolean isVerifiedBuyer(){ return verifiedBuyer; }

    public void setUserId(Long userId){ this.userId=userId; }

    public void setProductId(Long productId){ this.productId=productId; }

    public void setRating(int rating){ this.rating=rating; }

    public void setComment(String comment){ this.comment=comment; }

    public void setVerifiedBuyer(boolean verifiedBuyer){ this.verifiedBuyer=verifiedBuyer; }
}