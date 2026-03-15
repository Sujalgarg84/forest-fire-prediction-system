-- Drop database if exists and create new
DROP DATABASE IF EXISTS forest_fire_db;
CREATE DATABASE forest_fire_db;
USE forest_fire_db;

-- -----------------------------------------------------
-- Table `users`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `created_at` DATETIME(6) NULL DEFAULT NULL,
  `email` VARCHAR(255) NULL DEFAULT NULL,
  `full_name` VARCHAR(255) NULL DEFAULT NULL,
  `password` VARCHAR(255) NULL DEFAULT NULL,
  `phone` VARCHAR(255) NULL DEFAULT NULL,
  `role` ENUM('ROLE_ADMIN', 'ROLE_OFFICER', 'ROLE_USER') NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `UK_6dotkott2kjsp8vw4d0m25fb7` (`email` ASC) VISIBLE)
ENGINE = InnoDB;

-- -----------------------------------------------------
-- Table `incidents`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `incidents` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `created_at` DATETIME(6) NULL DEFAULT NULL,
  `description` TEXT NULL DEFAULT NULL,
  `image_url` VARCHAR(255) NULL DEFAULT NULL,
  `latitude` DOUBLE NOT NULL,
  `location_name` VARCHAR(255) NULL DEFAULT NULL,
  `longitude` DOUBLE NOT NULL,
  `severity` ENUM('HIGH', 'LOW', 'MEDIUM') NULL DEFAULT NULL,
  `status` ENUM('CONTROLLED', 'IN_PROGRESS', 'REPORTED', 'RESOLVED') NULL DEFAULT NULL,
  `title` VARCHAR(255) NULL DEFAULT NULL,
  `updated_at` DATETIME(6) NULL DEFAULT NULL,
  `assigned_officer_id` BIGINT NULL DEFAULT NULL,
  `reported_by` BIGINT NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `FK_incidents_assigned_officer` (`assigned_officer_id` ASC) VISIBLE,
  INDEX `FK_incidents_reported_by` (`reported_by` ASC) VISIBLE,
  CONSTRAINT `FK_incidents_assigned_officer`
    FOREIGN KEY (`assigned_officer_id`)
    REFERENCES `users` (`id`),
  CONSTRAINT `FK_incidents_reported_by`
    FOREIGN KEY (`reported_by`)
    REFERENCES `users` (`id`))
ENGINE = InnoDB;

-- -----------------------------------------------------
-- Table `incident_updates`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `incident_updates` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `remark` VARCHAR(255) NULL DEFAULT NULL,
  `status` ENUM('CONTROLLED', 'IN_PROGRESS', 'REPORTED', 'RESOLVED') NULL DEFAULT NULL,
  `updated_at` DATETIME(6) NULL DEFAULT NULL,
  `incident_id` BIGINT NULL DEFAULT NULL,
  `updated_by` BIGINT NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `FK_incident_updates_incident` (`incident_id` ASC) VISIBLE,
  INDEX `FK_incident_updates_user` (`updated_by` ASC) VISIBLE,
  CONSTRAINT `FK_incident_updates_incident`
    FOREIGN KEY (`incident_id`)
    REFERENCES `incidents` (`id`),
  CONSTRAINT `FK_incident_updates_user`
    FOREIGN KEY (`updated_by`)
    REFERENCES `users` (`id`))
ENGINE = InnoDB;

-- -----------------------------------------------------
-- Table `alerts`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `alerts` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `alert_type` VARCHAR(255) NULL DEFAULT NULL,
  `created_at` DATETIME(6) NULL DEFAULT NULL,
  `message` VARCHAR(255) NULL DEFAULT NULL,
  `incident_id` BIGINT NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `FK_alerts_incident` (`incident_id` ASC) VISIBLE,
  CONSTRAINT `FK_alerts_incident`
    FOREIGN KEY (`incident_id`)
    REFERENCES `incidents` (`id`))
ENGINE = InnoDB;

-- ==========================================
-- INSERT SAMPLE DATA
-- ==========================================

-- Insert Users
-- Passwords are encoded using BCrypt for "password"
INSERT INTO `users` (`email`, `full_name`, `password`, `phone`, `role`, `created_at`) VALUES
('admin@ffmcs.com', 'System Admin', '$2a$10$tZ2c/xS2kM4cQxI2vH8uC.tJqR62l6wR50zV6Z691/i8j32T21mOG', '1234567890', 'ROLE_ADMIN', NOW()),
('officer1@ffmcs.com', 'John Range', '$2a$10$tZ2c/xS2kM4cQxI2vH8uC.tJqR62l6wR50zV6Z691/i8j32T21mOG', '0987654321', 'ROLE_OFFICER', NOW()),
('officer2@ffmcs.com', 'Sarah Woods', '$2a$10$tZ2c/xS2kM4cQxI2vH8uC.tJqR62l6wR50zV6Z691/i8j32T21mOG', '1122334455', 'ROLE_OFFICER', NOW()),
('public@user.com', 'Alex Citizen', '$2a$10$tZ2c/xS2kM4cQxI2vH8uC.tJqR62l6wR50zV6Z691/i8j32T21mOG', '6677889900', 'ROLE_USER', NOW());

-- Insert Incidents (Sample India Coordinates for demonstration)
INSERT INTO `incidents` (`title`, `description`, `location_name`, `latitude`, `longitude`, `severity`, `status`, `reported_by`, `assigned_officer_id`, `created_at`, `updated_at`) VALUES
('Large canopy fire near Jim Corbett', 'Heavy smoke visible from the highway. Fire spreading northwards.', 'Jim Corbett National Park Border', 29.5300, 78.7747, 'HIGH', 'IN_PROGRESS', 4, 3, DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),
('Brush fire on logging road', 'Small fire started near an abandoned campsite.', 'Bandipur Reserve Track', 11.6660, 76.6280, 'LOW', 'REPORTED', 4, NULL, DATE_SUB(NOW(), INTERVAL 5 HOUR), DATE_SUB(NOW(), INTERVAL 5 HOUR)),
('Smoke reported deep in valley', 'Hikers reported thick smoke but no visible flames yet.', 'Silent Valley Outskirts', 11.1299, 76.4357, 'MEDIUM', 'REPORTED', 4, NULL, DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),
('Extinguished campfire reignited', 'Local authorities have doused the flames, monitoring the area.', 'Gir National Park Buffer Zone', 21.1243, 70.8123, 'LOW', 'RESOLVED', 2, 2, DATE_SUB(NOW(), INTERVAL 7 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY));

-- Insert Incident Updates
INSERT INTO `incident_updates` (`incident_id`, `updated_by`, `status`, `remark`, `updated_at`) VALUES
(1, 4, 'REPORTED', 'Found the fire while driving to the resort.', DATE_SUB(NOW(), INTERVAL 2 DAY)),
(1, 1, 'IN_PROGRESS', 'Assigned Officer Sarah Woods to investigate.', DATE_SUB(NOW(), INTERVAL 2 DAY)),
(1, 3, 'IN_PROGRESS', 'Reached site. Requesting backup and tankers.', DATE_SUB(NOW(), INTERVAL 1 DAY)),
(4, 2, 'RESOLVED', 'Fire is completely out. Area secured.', DATE_SUB(NOW(), INTERVAL 2 DAY));

-- Insert Alerts
INSERT INTO `alerts` (`incident_id`, `alert_type`, `message`, `created_at`) VALUES
(1, 'HIGH_SEVERITY_FIRE', 'High Severity Fire Reported: Large canopy fire near Jim Corbett', DATE_SUB(NOW(), INTERVAL 2 DAY));
