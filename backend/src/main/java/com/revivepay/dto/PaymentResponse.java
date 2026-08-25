package com.revivepay.dto;

import com.revivepay.model.Payment;
import com.revivepay.model.Customer;

public class PaymentResponse {
    private Payment payment;
    private Customer customer;

    public PaymentResponse() {}

    public PaymentResponse(Payment payment, Customer customer) {
        this.payment = payment;
        this.customer = customer;
    }

    public Payment getPayment() { return payment; }
    public void setPayment(Payment payment) { this.payment = payment; }

    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }
}
