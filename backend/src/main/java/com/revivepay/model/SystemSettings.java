package com.revivepay.model;

import jakarta.persistence.*;

@Entity
@Table(name = "system_settings")
public class SystemSettings {

    @Id
    private Long id = 1L; // Fixed single record ID

    private double manualReviewThreshold = 50000.0;
    private boolean autoRecoveryEnabled = true;
    private boolean emailRemindersEnabled = true;

    public SystemSettings() {}

    public SystemSettings(double manualReviewThreshold, boolean autoRecoveryEnabled, boolean emailRemindersEnabled) {
        this.manualReviewThreshold = manualReviewThreshold;
        this.autoRecoveryEnabled = autoRecoveryEnabled;
        this.emailRemindersEnabled = emailRemindersEnabled;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public double getManualReviewThreshold() { return manualReviewThreshold; }
    public void setManualReviewThreshold(double manualReviewThreshold) { this.manualReviewThreshold = manualReviewThreshold; }

    public boolean isAutoRecoveryEnabled() { return autoRecoveryEnabled; }
    public void setAutoRecoveryEnabled(boolean autoRecoveryEnabled) { this.autoRecoveryEnabled = autoRecoveryEnabled; }

    public boolean isEmailRemindersEnabled() { return emailRemindersEnabled; }
    public void setEmailRemindersEnabled(boolean emailRemindersEnabled) { this.emailRemindersEnabled = emailRemindersEnabled; }
}
