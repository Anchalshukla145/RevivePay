package com.revivepay.dto;

public class RecoveryRequest {
    private String paymentId;

    public RecoveryRequest() {}

    public RecoveryRequest(String paymentId) {
        this.paymentId = paymentId;
    }

    public String getPaymentId() { return paymentId; }
    public void setPaymentId(String paymentId) { this.paymentId = paymentId; }
}
