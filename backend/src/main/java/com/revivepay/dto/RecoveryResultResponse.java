package com.revivepay.dto;

import com.revivepay.model.RecoveryAction;

public class RecoveryResultResponse {
    private String paymentId;
    private String status; // SUCCESS, FAILURE, ESCALATED
    private String message;
    private double amount;
    private RecoveryAction action;
    private String timestamp;

    public RecoveryResultResponse() {}

    public RecoveryResultResponse(String paymentId, String status, String message, double amount, RecoveryAction action, String timestamp) {
        this.paymentId = paymentId;
        this.status = status;
        this.message = message;
        this.amount = amount;
        this.action = action;
        this.timestamp = timestamp;
    }

    public String getPaymentId() { return paymentId; }
    public void setPaymentId(String paymentId) { this.paymentId = paymentId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }

    public RecoveryAction getAction() { return action; }
    public void setAction(RecoveryAction action) { this.action = action; }

    public String getTimestamp() { return timestamp; }
    public void setTimestamp(String timestamp) { this.timestamp = timestamp; }
}
