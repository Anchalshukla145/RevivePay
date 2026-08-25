package com.revivepay.service;

import com.revivepay.dto.RecoveryAnalysisResponse;
import com.revivepay.model.Payment;
import com.revivepay.model.Customer;
import com.revivepay.model.RecoveryAction;
import org.springframework.stereotype.Service;

@Service
public class MockAIAnalysisService implements AIAnalysisService {

    @Override
    public RecoveryAnalysisResponse analyzePayment(Payment payment, Customer customer) {
        String reason = "Unknown reason.";
        String recommendation = "Manual review required.";
        double confidence = 0.50;
        String explanation = "Standard transaction failure.";
        RecoveryAction recommendedAction = RecoveryAction.ESCALATE_TO_MANUAL_REVIEW;

        String failureStr = payment.getFailureReason();
        if (failureStr == null) {
            failureStr = "";
        }

        switch (failureStr.toUpperCase()) {
            case "INSUFFICIENT_FUNDS":
                reason = "The payment failed due to insufficient funds in the customer's account.";
                recommendation = "Retry the transaction after a short delay or schedule it for the next payroll cycle.";
                confidence = 0.92;
                explanation = String.format("The customer (%s) has a strong history with %d successful payments. Insufficient funds is likely a transient issue.", 
                        payment.getCustomerName(), customer.getSuccessfulPayments());
                recommendedAction = RecoveryAction.RETRY_LATER;
                break;
            case "NETWORK_ERROR":
                reason = "A transient connection timeout or bank gateway failure occurred during processing.";
                recommendation = "Retry the payment immediately to re-establish connection.";
                confidence = 0.98;
                explanation = String.format("The transaction failed due to a technical handshake error. Customer has had %d successful payments, proving account health.", 
                        customer.getSuccessfulPayments());
                recommendedAction = RecoveryAction.RETRY_NOW;
                break;
            case "CARD_EXPIRED":
                reason = "The transaction was declined because the customer's card has expired.";
                recommendation = "Request the customer to provide a new payment method.";
                confidence = 0.95;
                explanation = "The payment card on file has expired. Automated retries will continue to fail. Email notification is required.";
                recommendedAction = RecoveryAction.REQUEST_NEW_PAYMENT_METHOD;
                break;
            case "BANK_DECLINED":
                reason = "The customer's bank declined the charge, likely due to safety flags or card limit restrictions.";
                recommendation = "Send an automated payment reminder with a checkout link, prompting customer validation.";
                confidence = 0.85;
                explanation = String.format("Bank returned a general decline. Customer has a %d%% payment success rate. Prompting customer to authenticate or swap cards.", 
                        (int)((double)customer.getSuccessfulPayments() / (customer.getSuccessfulPayments() + customer.getFailedPayments() + 1) * 100));
                recommendedAction = RecoveryAction.SEND_PAYMENT_REMINDER;
                break;
            case "PAYMENT_TIMEOUT":
                reason = "The session timed out during the 3D-Secure authentication redirect.";
                recommendation = "Send a payment reminder or prompt immediate checkout retry.";
                confidence = 0.88;
                explanation = "Timeout indicates checkout abandonment during MFA. Customer was active recently, sending a reminder link is highly likely to convert.";
                recommendedAction = RecoveryAction.SEND_PAYMENT_REMINDER;
                break;
        }

        return new RecoveryAnalysisResponse(
                payment.getId(),
                reason,
                recommendation,
                confidence,
                payment.getAmount(), // expected recovery equals payment amount
                explanation,
                recommendedAction
        );
    }
}
