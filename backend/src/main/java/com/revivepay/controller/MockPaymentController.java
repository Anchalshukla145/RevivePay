package com.revivepay.controller;

import com.revivepay.dto.RecoveryRequest;
import com.revivepay.service.MockPaymentService;
import com.revivepay.repository.PaymentRepository;
import com.revivepay.model.Payment;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/mock-payment")
public class MockPaymentController {

    private final MockPaymentService mockPaymentService;
    private final PaymentRepository paymentRepository;

    public MockPaymentController(MockPaymentService mockPaymentService, PaymentRepository paymentRepository) {
        this.mockPaymentService = mockPaymentService;
        this.paymentRepository = paymentRepository;
    }

    @PostMapping("/retry")
    public ResponseEntity<Map<String, Object>> retryPayment(@RequestBody RecoveryRequest request) {
        String paymentId = request.getPaymentId();
        Payment payment = paymentRepository.findById(paymentId).orElse(null);

        if (payment == null) {
            return ResponseEntity.notFound().build();
        }

        boolean success = mockPaymentService.executeRetry(paymentId);
        Map<String, Object> response = new HashMap<>();
        response.put("paymentId", paymentId);
        response.put("status", success ? "SUCCESS" : "FAILURE");
        response.put("message", success ? "Payment recovered successfully" : "Payment retry declined by gateway");
        response.put("recoveredAmount", success ? payment.getAmount() : 0.0);

        return ResponseEntity.ok(response);
    }
}
