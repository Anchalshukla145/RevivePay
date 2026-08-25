package com.revivepay.service;

import com.revivepay.dto.PaymentResponse;
import com.revivepay.model.Payment;
import com.revivepay.model.Customer;
import com.revivepay.model.PaymentStatus;
import com.revivepay.model.DashboardMetrics;
import com.revivepay.repository.PaymentRepository;
import com.revivepay.repository.CustomerRepository;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final CustomerRepository customerRepository;

    public PaymentService(PaymentRepository paymentRepository, CustomerRepository customerRepository) {
        this.paymentRepository = paymentRepository;
        this.customerRepository = customerRepository;
    }

    public Collection<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Optional<PaymentResponse> getPaymentDetails(String paymentId) {
        Optional<Payment> paymentOpt = paymentRepository.findById(paymentId);
        if (paymentOpt.isEmpty()) {
            return Optional.empty();
        }
        Payment payment = paymentOpt.get();
        
        Customer customer = customerRepository.findById(payment.getCustomerId())
                .orElseGet(() -> new Customer(
                        payment.getCustomerId(),
                        payment.getCustomerName(),
                        "info@example.com",
                        5, 1,
                        payment.getAmount(),
                        "3 months"
                ));

        return Optional.of(new PaymentResponse(payment, customer));
    }

    public void updatePaymentStatus(String paymentId, PaymentStatus status) {
        paymentRepository.findById(paymentId).ifPresent(p -> {
            p.setStatus(status);
            paymentRepository.save(p);
        });
    }

    public DashboardMetrics getDashboardMetrics() {
        List<Payment> payments = paymentRepository.findAll();
        
        double initialRisk = 124500.0;
        double initialRecovered = 72800.0;
        int initialFailedCount = 47;
        int initialActiveCount = 12;
        
        double riskSub = 0.0;
        double recAdd = 0.0;
        int failedSub = 0;
        int activeSub = 0;
        
        for (Payment p : payments) {
            // PAY_1023 is already recovered initially, so skip it in calculations
            if (p.getStatus() == PaymentStatus.RECOVERED && !p.getId().equals("PAY_1023")) {
                recAdd += p.getAmount();
                riskSub += p.getAmount();
                failedSub += 1;
                activeSub += 1;
            } else if (p.getStatus() == PaymentStatus.ESCALATED) {
                activeSub += 1;
            } else if (p.getStatus() == PaymentStatus.RECOVERY_IN_PROGRESS) {
                // If in progress, it's currently being tried
            }
        }
        
        double currentRisk = Math.max(0.0, initialRisk - riskSub);
        double currentRecovered = initialRecovered + recAdd;
        int currentFailed = Math.max(0, initialFailedCount - failedSub);
        int currentActive = Math.max(0, initialActiveCount - activeSub);
        
        double total = currentRecovered + currentRisk;
        double currentRate = total > 0 ? (currentRecovered / total) * 100.0 : 58.5;
        currentRate = Math.round(currentRate * 10.0) / 10.0;
        
        return new DashboardMetrics(currentRisk, currentRecovered, currentRate, currentFailed, currentActive);
    }
}
