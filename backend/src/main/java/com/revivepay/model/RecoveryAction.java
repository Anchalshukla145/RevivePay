package com.revivepay.model;

public enum RecoveryAction {
    RETRY_NOW,
    RETRY_LATER,
    SEND_PAYMENT_REMINDER,
    REQUEST_NEW_PAYMENT_METHOD,
    ESCALATE_TO_MANUAL_REVIEW
}
