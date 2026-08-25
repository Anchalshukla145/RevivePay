package com.revivepay.service;

import com.revivepay.dto.RecoveryAnalysisResponse;
import com.revivepay.model.Payment;
import com.revivepay.model.Customer;

public interface AIAnalysisService {
    RecoveryAnalysisResponse analyzePayment(Payment payment, Customer customer);
}
