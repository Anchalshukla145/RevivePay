package com.revivepay.model;

public class RecoveryResult {
    private String paymentId;
    private String status; // SUCCESS, FAILURE
    private String message;
    private double recoveredAmount;
    private RecoveryAction actionExecuted;
    private String timestamp;

    public RecoveryResult() {}

    public RecoveryResult(String paymentId, String status, String message, double recoveredAmount, RecoveryAction actionExecuted, String timestamp) {
        this.paymentId = paymentId;
        this.status = status;
        this.message = message;
        this.recoveredAmount = recoveredAmount;
        this.actionExecuted = actionExecuted;
        this.timestamp = timestamp;
    }

    public String getPaymentId() { return paymentId; }
    public void setPaymentId(String paymentId) { this.paymentId = paymentId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public double getRecoveredAmount() { return recoveredAmount; }
    public void setRecoveredAmount(double recoveredAmount) { this.recoveredAmount = recoveredAmount; }

    public RecoveryAction getActionExecuted() { return actionExecuted; }
    public void setActionExecuted(RecoveryAction actionExecuted) { this.actionExecuted = actionExecuted; }

    public String getTimestamp() { return timestamp; }
    public void setTimestamp(String timestamp) { this.timestamp = timestamp; }
}
