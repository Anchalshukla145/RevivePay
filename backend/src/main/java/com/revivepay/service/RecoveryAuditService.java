package com.revivepay.service;

import com.revivepay.model.AuditLog;
import com.revivepay.model.RecoveryAction;
import com.revivepay.repository.AuditLogRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class RecoveryAuditService {

    private final AuditLogRepository auditLogRepository;

    public RecoveryAuditService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    public void logActivity(String paymentId, String customerName, RecoveryAction action, double amount, String result) {
        AuditLog log = new AuditLog(
                "LOG_" + UUID.randomUUID().toString().substring(0, 8),
                paymentId,
                customerName,
                action,
                amount,
                result,
                Instant.now().toString()
        );
        auditLogRepository.save(log);
    }

    public List<AuditLog> getRecentActivity() {
        return auditLogRepository.findAllByOrderByTimestampDesc();
    }
}
