package com.amazonx.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.amazonx.entity.Order;
import com.amazonx.entity.Review;
import com.amazonx.repository.OrderItemRepository;
import com.amazonx.repository.OrderRepository;
import com.amazonx.repository.ReviewRepository;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;

    public ReviewService(
            ReviewRepository reviewRepository,
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository
    ) {
        this.reviewRepository = reviewRepository;
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
    }

    public Review addReview(Review review) {
        if (review.getUserId() == null || review.getProductId() == null) {
            return null;
        }

        if (review.getComment() == null || review.getComment().trim().isEmpty()) {
            return null;
        }

        if (review.getRating() < 1 || review.getRating() > 5) {
            return null;
        }

        List<Long> userOrderIds = orderRepository.findByUserIdOrderByCreatedAtDesc(review.getUserId())
                .stream()
                .map(Order::getId)
                .collect(Collectors.toList());

        boolean verifiedBuyer = !userOrderIds.isEmpty()
                && orderItemRepository.existsByOrderIdInAndProductId(userOrderIds, review.getProductId());

        review.setComment(review.getComment().trim());
        review.setVerifiedBuyer(verifiedBuyer);
        return reviewRepository.save(review);
    }

    public List<Review> getReviews() {
        return reviewRepository.findAll();
    }

    public List<Review> getReviewsByProduct(Long productId) {
        return reviewRepository.findByProductIdOrderByIdDesc(productId);
    }
}