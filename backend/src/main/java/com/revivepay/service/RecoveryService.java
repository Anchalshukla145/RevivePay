package com.revivepay.service;

import com.revivepay.dto.RecoveryAnalysisResponse;
import com.revivepay.dto.RecoveryResultResponse;
import com.revivepay.model.*;
import com.revivepay.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

@Service
public class RecoveryService {

    private final PaymentService paymentService;
    private final PaymentAnalysisService paymentAnalysisService;
    private final RecoveryDecisionService recoveryDecisionService;
    private final RecoveryPolicyService recoveryPolicyService;
    private final MockPaymentService mockPaymentService;
    private final RecoveryAuditService recoveryAuditService;
    private final PaymentRepository paymentRepository;

    public RecoveryService(PaymentService paymentService,
                           PaymentAnalysisService paymentAnalysisService,
                           RecoveryDecisionService recoveryDecisionService,
                           RecoveryPolicyService recoveryPolicyService,
                           MockPaymentService mockPaymentService,
                           RecoveryAuditService recoveryAuditService,
                           PaymentRepository paymentRepository) {
        this.paymentService = paymentService;
        this.paymentAnalysisService = paymentAnalysisService;
        this.recoveryDecisionService = recoveryDecisionService;
        this.recoveryPolicyService = recoveryPolicyService;
        this.mockPaymentService = mockPaymentService;
        this.recoveryAuditService = recoveryAuditService;
        this.paymentRepository = paymentRepository;
    }

    public RecoveryAnalysisResponse analyzePayment(String paymentId) {
        return paymentAnalysisService.analyze(paymentId);
    }

    public synchronized RecoveryResultResponse executeRecovery(String paymentId) {
        Payment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new IllegalArgumentException("Payment not found: " + paymentId));

        if (payment.getStatus() == PaymentStatus.RECOVERED) {
            return new RecoveryResultResponse(
                    paymentId,
                    "SUCCESS",
                    "Payment was already recovered.",
                    0.0,
                    RecoveryAction.RETRY_NOW,
                    Instant.now().toString()
            );
        }

        // 1. Mark as In Progress
        payment.setStatus(PaymentStatus.RECOVERY_IN_PROGRESS);
        paymentRepository.save(payment);

        // 2. Get AI analysis and recommended action
        RecoveryAnalysisResponse analysis = paymentAnalysisService.analyze(paymentId);
        RecoveryAction aiRecommendation = analysis.getRecommendedAction();

        // 3. Formulate proposed action via decision rules
        RecoveryAction proposedAction = recoveryDecisionService.decide(payment, aiRecommendation);

        // 4. Validate through safety policies (Safety override rules)
        RecoveryAction approvedAction = recoveryPolicyService.validateAndEnforce(payment, proposedAction);

        String timestamp = Instant.now().toString();

        // 5. Handle manual review / escalation override
        if (approvedAction == RecoveryAction.ESCALATE_TO_MANUAL_REVIEW) {
            payment.setStatus(PaymentStatus.ESCALATED);
            paymentRepository.save(payment);

            recoveryAuditService.logActivity(
                    paymentId,
                    payment.getCustomerName(),
                    approvedAction,
                    payment.getAmount(),
                    "ESCALATED_TO_REVIEW"
            );

            return new RecoveryResultResponse(
                    paymentId,
                    "ESCALATED",
                    "High-value payment or safety guidelines triggered manual review escalation. No retry attempted.",
                    0.0,
                    approvedAction,
                    timestamp
            );
        }

        // 6. Execute retry via Mock Payment Gateway
        boolean isSuccess = mockPaymentService.executeRetry(paymentId);

        if (isSuccess) {
            payment.setStatus(PaymentStatus.RECOVERED);
            paymentRepository.save(payment);

            recoveryAuditService.logActivity(
                    paymentId,
                    payment.getCustomerName(),
                    approvedAction,
                    payment.getAmount(),
                    "RECOVERED"
            );

            return new RecoveryResultResponse(
                    paymentId,
                    "SUCCESS",
                    "Payment recovered successfully.",
                    payment.getAmount(),
                    approvedAction,
                    timestamp
            );
        } else {
            payment.setStatus(PaymentStatus.ESCALATED);
            paymentRepository.save(payment);

            recoveryAuditService.logActivity(
                    paymentId,
                    payment.getCustomerName(),
                    approvedAction,
                    payment.getAmount(),
                    "RETRY_FAILED_ESCALATED"
            );

            return new RecoveryResultResponse(
                    paymentId,
                    "FAILURE",
                    "Recovery transaction was declined. Payment escalated to manual review.",
                    0.0,
                    approvedAction,
                    timestamp
            );
        }
    }

    public synchronized List<RecoveryResultResponse> simulateAll() {
        Collection<Payment> allPayments = paymentRepository.findAll();
        List<RecoveryResultResponse> results = new ArrayList<>();

        for (Payment payment : allPayments) {
            if (payment.getStatus() == PaymentStatus.FAILED) {
                try {
                    RecoveryResultResponse res = executeRecovery(payment.getId());
                    results.add(res);
                } catch (Exception e) {
                    // Ignore and continue in batch
                }
            }
        }
        return results;
    }
}
