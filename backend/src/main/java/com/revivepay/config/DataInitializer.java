package com.revivepay.config;

import com.revivepay.model.*;
import com.revivepay.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Component
public class DataInitializer implements CommandLineRunner {

    private final PaymentRepository paymentRepository;
    private final CustomerRepository customerRepository;
    private final AuditLogRepository auditLogRepository;
    private final SystemSettingsRepository settingsRepository;

    public DataInitializer(PaymentRepository paymentRepository,
                           CustomerRepository customerRepository,
                           AuditLogRepository auditLogRepository,
                           SystemSettingsRepository settingsRepository) {
        this.paymentRepository = paymentRepository;
        this.customerRepository = customerRepository;
        this.auditLogRepository = auditLogRepository;
        this.settingsRepository = settingsRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Seed default system settings if missing
        if (settingsRepository.count() == 0) {
            settingsRepository.save(new SystemSettings(50000.0, true, true));
        }

        // Seed data if empty
        if (paymentRepository.count() == 0) {
            // Seed Customers
            Customer c1 = new Customer("CUST_1021", "Rahul Sharma", "rahul.sharma@example.com", 32, 1, 4200.0, "14 months");
            Customer c2 = new Customer("CUST_1022", "Priya Singh", "priya.singh@example.com", 15, 0, 1500.0, "6 months");
            Customer c3 = new Customer("CUST_1023", "Arjun Mehta", "arjun.mehta@example.com", 5, 4, 8500.0, "3 months");
            Customer c4 = new Customer("CUST_1024", "Neha Kapoor", "neha.kapoor@example.com", 45, 2, 2200.0, "18 months");
            Customer c5 = new Customer("CUST_1025", "Rohan Gupta", "rohan.gupta@example.com", 8, 1, 1100.0, "2 months");
            Customer c6 = new Customer("CUST_1026", "Aditi Shah", "aditi.shah@example.com", 22, 3, 6800.0, "9 months");
            Customer c7 = new Customer("CUST_1027", "Karan Verma", "karan.verma@example.com", 64, 0, 48000.0, "24 months");
            Customer c8 = new Customer("CUST_1028", "Simran Kaur", "simran.kaur@example.com", 12, 1, 3200.0, "5 months");
            Customer c9 = new Customer("CUST_1029", "Vivek Jain", "vivek.jain@example.com", 19, 2, 7800.0, "8 months");
            Customer c10 = new Customer("CUST_1030", "Meera Joshi", "meera.joshi@example.com", 27, 1, 2500.0, "11 months");

            customerRepository.save(c1);
            customerRepository.save(c2);
            customerRepository.save(c3);
            customerRepository.save(c4);
            customerRepository.save(c5);
            customerRepository.save(c6);
            customerRepository.save(c7);
            customerRepository.save(c8);
            customerRepository.save(c9);
            customerRepository.save(c10);

            // Seed Payments
            Payment p1 = new Payment("PAY_1021", "CUST_1021", "Rahul Sharma", 4999.0, "INR", "INSUFFICIENT_FUNDS", PaymentStatus.FAILED, RiskLevel.HIGH, getOffsetTime(10));
            Payment p2 = new Payment("PAY_1022", "CUST_1022", "Priya Singh", 1499.0, "INR", "NETWORK_ERROR", PaymentStatus.FAILED, RiskLevel.MEDIUM, getOffsetTime(15));
            Payment p3 = new Payment("PAY_1023", "CUST_1023", "Arjun Mehta", 9999.0, "INR", "CARD_EXPIRED", PaymentStatus.RECOVERED, RiskLevel.HIGH, getOffsetTime(2));
            Payment p4 = new Payment("PAY_1024", "CUST_1024", "Neha Kapoor", 2499.0, "INR", "BANK_DECLINED", PaymentStatus.FAILED, RiskLevel.LOW, getOffsetTime(25));
            Payment p5 = new Payment("PAY_1025", "CUST_1025", "Rohan Gupta", 1299.0, "INR", "PAYMENT_TIMEOUT", PaymentStatus.FAILED, RiskLevel.LOW, getOffsetTime(30));
            Payment p6 = new Payment("PAY_1026", "CUST_1026", "Aditi Shah", 7499.0, "INR", "INSUFFICIENT_FUNDS", PaymentStatus.FAILED, RiskLevel.HIGH, getOffsetTime(35));
            Payment p7 = new Payment("PAY_1027", "CUST_1027", "Karan Verma", 54999.0, "INR", "BANK_DECLINED", PaymentStatus.FAILED, RiskLevel.HIGH, getOffsetTime(40));
            Payment p8 = new Payment("PAY_1028", "CUST_1028", "Simran Kaur", 3999.0, "INR", "NETWORK_ERROR", PaymentStatus.FAILED, RiskLevel.MEDIUM, getOffsetTime(45));
            Payment p9 = new Payment("PAY_1029", "CUST_1029", "Vivek Jain", 8499.0, "INR", "CARD_EXPIRED", PaymentStatus.FAILED, RiskLevel.HIGH, getOffsetTime(50));
            Payment p10 = new Payment("PAY_1030", "CUST_1030", "Meera Joshi", 2999.0, "INR", "INSUFFICIENT_FUNDS", PaymentStatus.FAILED, RiskLevel.MEDIUM, getOffsetTime(55));

            paymentRepository.save(p1);
            paymentRepository.save(p2);
            paymentRepository.save(p3);
            paymentRepository.save(p4);
            paymentRepository.save(p5);
            paymentRepository.save(p6);
            paymentRepository.save(p7);
            paymentRepository.save(p8);
            paymentRepository.save(p9);
            paymentRepository.save(p10);

            // Seed Audit Logs
            auditLogRepository.save(new AuditLog("LOG_1", "PAY_1023", "Arjun Mehta", RecoveryAction.RETRY_NOW, 9999.0, "RECOVERED", getOffsetTime(2)));
            auditLogRepository.save(new AuditLog("LOG_2", "PAY_1021", "Rahul Sharma", RecoveryAction.RETRY_LATER, 4999.0, "RETRY_SCHEDULED", getOffsetTime(10)));
            auditLogRepository.save(new AuditLog("LOG_3", "PAY_1025", "Rohan Gupta", RecoveryAction.SEND_PAYMENT_REMINDER, 1299.0, "REMINDER_SENT", getOffsetTime(15)));
            auditLogRepository.save(new AuditLog("LOG_4", "PAY_1017", "Aarav Sen", RecoveryAction.ESCALATE_TO_MANUAL_REVIEW, 12499.0, "ESCALATED_TO_REVIEW", getOffsetTime(25)));
        }
    }

    private String getOffsetTime(int minutesAgo) {
        return Instant.now().minus(minutesAgo, ChronoUnit.MINUTES).toString();
    }
}
