package com.revivepay.model;

public class DashboardMetrics {
    private double revenueAtRisk;
    private double recoveredRevenue;
    private double recoveryRate;
    private int failedPayments;
    private int activeRecoveries;

    public DashboardMetrics() {}

    public DashboardMetrics(double revenueAtRisk, double recoveredRevenue, double recoveryRate, int failedPayments, int activeRecoveries) {
        this.revenueAtRisk = revenueAtRisk;
        this.recoveredRevenue = recoveredRevenue;
        this.recoveryRate = recoveryRate;
        this.failedPayments = failedPayments;
        this.activeRecoveries = activeRecoveries;
    }

    public double getRevenueAtRisk() { return revenueAtRisk; }
    public void setRevenueAtRisk(double revenueAtRisk) { this.revenueAtRisk = revenueAtRisk; }

    public double getRecoveredRevenue() { return recoveredRevenue; }
    public void setRecoveredRevenue(double recoveredRevenue) { this.recoveredRevenue = recoveredRevenue; }

    public double getRecoveryRate() { return recoveryRate; }
    public void setRecoveryRate(double recoveryRate) { this.recoveryRate = recoveryRate; }

    public int getFailedPayments() { return failedPayments; }
    public void setFailedPayments(int failedPayments) { this.failedPayments = failedPayments; }

    public int getActiveRecoveries() { return activeRecoveries; }
    public void setActiveRecoveries(int activeRecoveries) { this.activeRecoveries = activeRecoveries; }
}
