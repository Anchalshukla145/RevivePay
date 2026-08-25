package com.revivepay.service;

import org.springframework.stereotype.Service;
import java.util.concurrent.ConcurrentHashMap;
import java.util.Map;

@Service
public class MockPaymentService {

    private final Map<String, Boolean> outcomes = new ConcurrentHashMap<>();

    public MockPaymentService() {
        // Seed deterministic demo outcomes
        outcomes.put("PAY_1021", true);   // Rahul Sharma (Success)
        outcomes.put("PAY_1022", true);   // Priya Singh (Success)
        outcomes.put("PAY_1023", false);  // Arjun Mehta (Failure - Card Expired)
        outcomes.put("PAY_1024", true);   // Neha Kapoor (Success)
        outcomes.put("PAY_1025", true);   // Rohan Gupta (Success)
        outcomes.put("PAY_1026", true);   // Aditi Shah (Success)
        outcomes.put("PAY_1027", false);  // Karan Verma (Failure - Overridden by policy anyway)
        outcomes.put("PAY_1028", true);   // Simran Kaur (Success)
        outcomes.put("PAY_1029", false);  // Vivek Jain (Failure - Card Expired)
        outcomes.put("PAY_1030", true);   // Meera Joshi (Success)
    }

    public boolean executeRetry(String paymentId) {
        return outcomes.getOrDefault(paymentId, true);
    }
}
