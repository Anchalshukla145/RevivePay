package com.revivepay.controller;

import com.revivepay.model.DashboardMetrics;
import com.revivepay.service.PaymentService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final PaymentService paymentService;

    public DashboardController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @GetMapping
    public DashboardMetrics getDashboardMetrics() {
        return paymentService.getDashboardMetrics();
    }
}
