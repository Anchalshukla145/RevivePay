package com.revivepay.service;

import com.revivepay.dto.RecoveryAnalysisResponse;
import com.revivepay.model.Payment;
import com.revivepay.model.Customer;
import com.revivepay.repository.PaymentRepository;
import com.revivepay.repository.CustomerRepository;
import org.springframework.stereotype.Service;

@Service
public class PaymentAnalysisService {

    private final AIAnalysisService aiAnalysisService;
    private final PaymentRepository paymentRepository;
    private final CustomerRepository customerRepository;

    public PaymentAnalysisService(AIAnalysisService aiAnalysisService, 
                                  PaymentRepository paymentRepository, 
                                  CustomerRepository customerRepository) {
        this.aiAnalysisService = aiAnalysisService;
        this.paymentRepository = paymentRepository;
        this.customerRepository = customerRepository;
    }

    public RecoveryAnalysisResponse analyze(String paymentId) {
        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new IllegalArgumentException("Payment not found: " + paymentId));
        
        Customer customer = customerRepository.findById(payment.getCustomerId())
                .orElseGet(() -> new Customer(
                        payment.getCustomerId(),
                        payment.getCustomerName(),
                        "info@example.com",
                        5, 1,
                        payment.getAmount(),
                        "3 months"
                ));

        return aiAnalysisService.analyzePayment(payment, customer);
    }
}
