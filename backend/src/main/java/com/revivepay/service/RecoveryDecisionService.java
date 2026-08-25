package com.revivepay.service;

import com.revivepay.model.Payment;
import com.revivepay.model.RecoveryAction;
import org.springframework.stereotype.Service;

@Service
public class RecoveryDecisionService {

    public RecoveryAction decide(Payment payment, RecoveryAction aiRecommendedAction) {
        if (aiRecommendedAction != null) {
            return aiRecommendedAction;
        }

        String failureReason = payment.getFailureReason();
        if (failureReason == null) {
            return RecoveryAction.ESCALATE_TO_MANUAL_REVIEW;
        }

        switch (failureReason.toUpperCase()) {
            case "INSUFFICIENT_FUNDS":
                return RecoveryAction.RETRY_LATER;
            case "NETWORK_ERROR":
                return RecoveryAction.RETRY_NOW;
            case "CARD_EXPIRED":
                return RecoveryAction.REQUEST_NEW_PAYMENT_METHOD;
            case "BANK_DECLINED":
                return RecoveryAction.SEND_PAYMENT_REMINDER;
            case "PAYMENT_TIMEOUT":
                return RecoveryAction.RETRY_NOW;
            default:
                return RecoveryAction.ESCALATE_TO_MANUAL_REVIEW;
        }
    }
}
