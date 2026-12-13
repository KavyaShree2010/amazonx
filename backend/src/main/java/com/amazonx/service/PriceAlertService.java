package com.amazonx.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.amazonx.entity.PriceAlert;
import com.amazonx.entity.Product;
import com.amazonx.repository.PriceAlertRepository;
import com.amazonx.repository.ProductRepository;

@Service
public class PriceAlertService {

    private final PriceAlertRepository priceAlertRepository;
    private final ProductRepository productRepository;

    public PriceAlertService(PriceAlertRepository priceAlertRepository, ProductRepository productRepository) {
        this.priceAlertRepository = priceAlertRepository;
        this.productRepository = productRepository;
    }

    public PriceAlert subscribe(PriceAlert alert) {
        return priceAlertRepository.save(alert);
    }

    public List<PriceAlert> getByUser(Long userId) {
        return priceAlertRepository.findByUserId(userId);
    }

    public void unsubscribe(Long userId, Long productId) {
        priceAlertRepository.deleteByUserIdAndProductId(userId, productId);
    }

    public List<PriceAlert> getTriggeredAlerts(Long userId) {
        return priceAlertRepository.findByUserId(userId).stream().filter(alert -> {
            Product product = productRepository.findById(alert.getProductId()).orElse(null);
            return product != null && product.getPrice() <= alert.getTargetPrice();
        }).toList();
    }
}
