package com.revivepay.controller;

import com.revivepay.model.SystemSettings;
import com.revivepay.repository.SystemSettingsRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/settings")
public class SettingsController {

    private final SystemSettingsRepository settingsRepository;

    public SettingsController(SystemSettingsRepository settingsRepository) {
        this.settingsRepository = settingsRepository;
    }

    @GetMapping
    public SystemSettings getSettings() {
        return settingsRepository.findById(1L)
                .orElseGet(() -> settingsRepository.save(new SystemSettings(50000.0, true, true)));
    }

    @PostMapping
    public ResponseEntity<SystemSettings> updateSettings(@RequestBody SystemSettings newSettings) {
        SystemSettings settings = settingsRepository.findById(1L)
                .orElse(new SystemSettings(50000.0, true, true));

        settings.setManualReviewThreshold(newSettings.getManualReviewThreshold());
        settings.setAutoRecoveryEnabled(newSettings.isAutoRecoveryEnabled());
        settings.setEmailRemindersEnabled(newSettings.isEmailRemindersEnabled());

        SystemSettings saved = settingsRepository.save(settings);
        return ResponseEntity.ok(saved);
    }
}
