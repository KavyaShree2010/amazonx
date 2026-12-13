package com.amazonx.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.amazonx.entity.Review;

public interface ReviewRepository extends JpaRepository<Review, Long> {
	List<Review> findByProductIdOrderByIdDesc(Long productId);
}