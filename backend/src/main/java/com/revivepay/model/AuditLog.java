package com.revivepay.model;

import jakarta.persistence.*;

@Entity
@Table(name = "audit_logs")
public class AuditLog {

    @Id
    private String id;
    
    private String paymentId;
    private String customerName;
    
    @Enumerated(EnumType.STRING)
    private RecoveryAction action;
    
    private double amount;
    private String result;
    private String timestamp;

    public AuditLog() {}

    public AuditLog(String id, String paymentId, String customerName, RecoveryAction action, double amount, String result, String timestamp) {
        this.id = id;
        this.paymentId = paymentId;
        this.customerName = customerName;
        this.action = action;
        this.amount = amount;
        this.result = result;
        this.timestamp = timestamp;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getPaymentId() { return paymentId; }
    public void setPaymentId(String paymentId) { this.paymentId = paymentId; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public RecoveryAction getAction() { return action; }
    public void setAction(RecoveryAction action) { this.action = action; }

    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }

    public String getResult() { return result; }
    public void setResult(String result) { this.result = result; }

    public String getTimestamp() { return timestamp; }
    public void setTimestamp(String timestamp) { this.timestamp = timestamp; }
}
