package com.revivepay.service;

import com.revivepay.model.Payment;
import com.revivepay.model.RecoveryAction;
import com.revivepay.model.SystemSettings;
import com.revivepay.repository.SystemSettingsRepository;
import org.springframework.stereotype.Service;

@Service
public class RecoveryPolicyService {

    private final SystemSettingsRepository settingsRepository;

    public RecoveryPolicyService(SystemSettingsRepository settingsRepository) {
        this.settingsRepository = settingsRepository;
    }

    public RecoveryAction validateAndEnforce(Payment payment, RecoveryAction proposedAction) {
        double threshold = 50000.0;
        try {
            SystemSettings settings = settingsRepository.findById(1L).orElse(null);
            if (settings != null) {
                threshold = settings.getManualReviewThreshold();
            }
        } catch (Exception e) {
            // Fallback to default
        }

        // Enforce safety limit threshold dynamically
        if (payment.getAmount() > threshold) {
            return RecoveryAction.ESCALATE_TO_MANUAL_REVIEW;
        }

        if (proposedAction == null) {
            return RecoveryAction.ESCALATE_TO_MANUAL_REVIEW;
        }

        return proposedAction;
    }
}
