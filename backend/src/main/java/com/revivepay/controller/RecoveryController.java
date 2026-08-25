package com.revivepay.controller;

import com.revivepay.dto.RecoveryAnalysisResponse;
import com.revivepay.dto.RecoveryResultResponse;
import com.revivepay.model.AuditLog;
import com.revivepay.service.RecoveryAuditService;
import com.revivepay.service.RecoveryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recovery")
public class RecoveryController {

    private final RecoveryService recoveryService;
    private final RecoveryAuditService recoveryAuditService;

    public RecoveryController(RecoveryService recoveryService, RecoveryAuditService recoveryAuditService) {
        this.recoveryService = recoveryService;
        this.recoveryAuditService = recoveryAuditService;
    }

    @PostMapping("/analyze/{paymentId}")
    public ResponseEntity<RecoveryAnalysisResponse> analyzePayment(@PathVariable String paymentId) {
        try {
            RecoveryAnalysisResponse analysis = recoveryService.analyzePayment(paymentId);
            return ResponseEntity.ok(analysis);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/execute/{paymentId}")
    public ResponseEntity<RecoveryResultResponse> executeRecovery(@PathVariable String paymentId) {
        try {
            RecoveryResultResponse result = recoveryService.executeRecovery(paymentId);
            return ResponseEntity.ok(result);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/activity")
    public List<AuditLog> getRecoveryActivity() {
        return recoveryAuditService.getRecentActivity();
    }

    @PostMapping("/simulate")
    public ResponseEntity<List<RecoveryResultResponse>> runSimulation() {
        List<RecoveryResultResponse> results = recoveryService.simulateAll();
        return ResponseEntity.ok(results);
    }
}
