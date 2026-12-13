package com.amazonx.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.amazonx.entity.PriceAlert;

public interface PriceAlertRepository extends JpaRepository<PriceAlert, Long> {
	List<PriceAlert> findByUserId(Long userId);

	List<PriceAlert> findByProductId(Long productId);

	void deleteByUserIdAndProductId(Long userId, Long productId);
}