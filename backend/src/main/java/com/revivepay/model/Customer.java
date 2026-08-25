package com.revivepay.model;

import jakarta.persistence.*;

@Entity
@Table(name = "customers")
public class Customer {

    @Id
    private String id;
    
    private String name;
    private String email;
    private int successfulPayments;
    private int failedPayments;
    private double averagePaymentAmount;
    private String customerSince;

    public Customer() {}

    public Customer(String id, String name, String email, int successfulPayments, int failedPayments, double averagePaymentAmount, String customerSince) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.successfulPayments = successfulPayments;
        this.failedPayments = failedPayments;
        this.averagePaymentAmount = averagePaymentAmount;
        this.customerSince = customerSince;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public int getSuccessfulPayments() { return successfulPayments; }
    public void setSuccessfulPayments(int successfulPayments) { this.successfulPayments = successfulPayments; }

    public int getFailedPayments() { return failedPayments; }
    public void setFailedPayments(int failedPayments) { this.failedPayments = failedPayments; }

    public double getAveragePaymentAmount() { return averagePaymentAmount; }
    public void setAveragePaymentAmount(double averagePaymentAmount) { this.averagePaymentAmount = averagePaymentAmount; }

    public String getCustomerSince() { return customerSince; }
    public void setCustomerSince(String customerSince) { this.customerSince = customerSince; }
}
