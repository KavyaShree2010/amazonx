package com.amazonx.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.amazonx.entity.PriceAlert;
import com.amazonx.service.PriceAlertService;

@RestController
@RequestMapping("/api/price-alerts")
@CrossOrigin("*")
public class PriceAlertController {

    private final PriceAlertService priceAlertService;

    public PriceAlertController(PriceAlertService priceAlertService) {
        this.priceAlertService = priceAlertService;
    }

    @PostMapping
    public PriceAlert subscribe(@RequestBody PriceAlert alert) {
        return priceAlertService.subscribe(alert);
    }

    @GetMapping
    public List<PriceAlert> getByUser(@RequestParam Long userId) {
        return priceAlertService.getByUser(userId);
    }

    @GetMapping("/triggered")
    public List<PriceAlert> getTriggered(@RequestParam Long userId) {
        return priceAlertService.getTriggeredAlerts(userId);
    }

    @DeleteMapping
    public void unsubscribe(@RequestParam Long userId, @RequestParam Long productId) {
        priceAlertService.unsubscribe(userId, productId);
    }
}
