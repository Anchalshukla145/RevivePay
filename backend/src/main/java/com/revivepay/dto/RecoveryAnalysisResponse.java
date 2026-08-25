package com.revivepay.dto;

import com.revivepay.model.RecoveryAction;

public class RecoveryAnalysisResponse {
    private String paymentId;
    private String reason;
    private String recommendation;
    private double confidence;
    private double expectedRecovery;
    private String explanation;
    private RecoveryAction recommendedAction;

    public RecoveryAnalysisResponse() {}

    public RecoveryAnalysisResponse(String paymentId, String reason, String recommendation, double confidence, double expectedRecovery, String explanation, RecoveryAction recommendedAction) {
        this.paymentId = paymentId;
        this.reason = reason;
        this.recommendation = recommendation;
        this.confidence = confidence;
        this.expectedRecovery = expectedRecovery;
        this.explanation = explanation;
        this.recommendedAction = recommendedAction;
    }

    public String getPaymentId() { return paymentId; }
    public void setPaymentId(String paymentId) { this.paymentId = paymentId; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public String getRecommendation() { return recommendation; }
    public void setRecommendation(String recommendation) { this.recommendation = recommendation; }

    public double getConfidence() { return confidence; }
    public void setConfidence(double confidence) { this.confidence = confidence; }

    public double getExpectedRecovery() { return expectedRecovery; }
    public void setExpectedRecovery(double expectedRecovery) { this.expectedRecovery = expectedRecovery; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }

    public RecoveryAction getRecommendedAction() { return recommendedAction; }
    public void setRecommendedAction(RecoveryAction recommendedAction) { this.recommendedAction = recommendedAction; }
}
