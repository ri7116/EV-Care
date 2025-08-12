-- EV-Care 데이터베이스 스키마
-- 이 스크립트는 MoonChul 데이터베이스에 필요한 모든 테이블을 생성합니다.

-- 1. 사용자 테이블
CREATE TABLE IF NOT EXISTS user (
    email VARCHAR(100) PRIMARY KEY,
    nickname VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. 차량 테이블  
CREATE TABLE IF NOT EXISTS car (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100),
    device_number VARCHAR(50) NOT NULL UNIQUE,
    car_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (email) REFERENCES user(email) ON DELETE CASCADE
);

-- 3. 배터리 상태 테이블
CREATE TABLE IF NOT EXISTS battery_status (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    charging_percent INT,
    battery_power DECIMAL(10,2),
    charging BOOLEAN,
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 4. 배터리 온도 테이블들 (모듈별)
-- 모듈 1 온도
CREATE TABLE IF NOT EXISTS battery_temp_01 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    module_number INT NOT NULL,
    module_temp DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 모듈 2 온도
CREATE TABLE IF NOT EXISTS battery_temp_02 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    module_number INT NOT NULL,
    module_temp DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 모듈 3 온도
CREATE TABLE IF NOT EXISTS battery_temp_03 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    module_number INT NOT NULL,
    module_temp DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 모듈 4 온도
CREATE TABLE IF NOT EXISTS battery_temp_04 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    module_number INT NOT NULL,
    module_temp DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 모듈 5 온도
CREATE TABLE IF NOT EXISTS battery_temp_05 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    module_number INT NOT NULL,
    module_temp DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 모듈 6 온도
CREATE TABLE IF NOT EXISTS battery_temp_06 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    module_number INT NOT NULL,
    module_temp DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 5. 셀 전압 테이블들 (0-9번 테이블)
-- 셀 전압 0 (cell_00 ~ cell_09)
CREATE TABLE IF NOT EXISTS cell_voltage_0 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    cell_00 DECIMAL(6,3),
    cell_01 DECIMAL(6,3),
    cell_02 DECIMAL(6,3),
    cell_03 DECIMAL(6,3),
    cell_04 DECIMAL(6,3),
    cell_05 DECIMAL(6,3),
    cell_06 DECIMAL(6,3),
    cell_07 DECIMAL(6,3),
    cell_08 DECIMAL(6,3),
    cell_09 DECIMAL(6,3),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 셀 전압 1 (cell_10 ~ cell_19)
CREATE TABLE IF NOT EXISTS cell_voltage_1 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    cell_10 DECIMAL(6,3),
    cell_11 DECIMAL(6,3),
    cell_12 DECIMAL(6,3),
    cell_13 DECIMAL(6,3),
    cell_14 DECIMAL(6,3),
    cell_15 DECIMAL(6,3),
    cell_16 DECIMAL(6,3),
    cell_17 DECIMAL(6,3),
    cell_18 DECIMAL(6,3),
    cell_19 DECIMAL(6,3),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 셀 전압 2 (cell_20 ~ cell_29)
CREATE TABLE IF NOT EXISTS cell_voltage_2 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    cell_20 DECIMAL(6,3),
    cell_21 DECIMAL(6,3),
    cell_22 DECIMAL(6,3),
    cell_23 DECIMAL(6,3),
    cell_24 DECIMAL(6,3),
    cell_25 DECIMAL(6,3),
    cell_26 DECIMAL(6,3),
    cell_27 DECIMAL(6,3),
    cell_28 DECIMAL(6,3),
    cell_29 DECIMAL(6,3),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 셀 전압 3 (cell_30 ~ cell_39)
CREATE TABLE IF NOT EXISTS cell_voltage_3 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    cell_30 DECIMAL(6,3),
    cell_31 DECIMAL(6,3),
    cell_32 DECIMAL(6,3),
    cell_33 DECIMAL(6,3),
    cell_34 DECIMAL(6,3),
    cell_35 DECIMAL(6,3),
    cell_36 DECIMAL(6,3),
    cell_37 DECIMAL(6,3),
    cell_38 DECIMAL(6,3),
    cell_39 DECIMAL(6,3),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 셀 전압 4 (cell_40 ~ cell_49)
CREATE TABLE IF NOT EXISTS cell_voltage_4 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    cell_40 DECIMAL(6,3),
    cell_41 DECIMAL(6,3),
    cell_42 DECIMAL(6,3),
    cell_43 DECIMAL(6,3),
    cell_44 DECIMAL(6,3),
    cell_45 DECIMAL(6,3),
    cell_46 DECIMAL(6,3),
    cell_47 DECIMAL(6,3),
    cell_48 DECIMAL(6,3),
    cell_49 DECIMAL(6,3),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 셀 전압 5 (cell_50 ~ cell_59)
CREATE TABLE IF NOT EXISTS cell_voltage_5 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    cell_50 DECIMAL(6,3),
    cell_51 DECIMAL(6,3),
    cell_52 DECIMAL(6,3),
    cell_53 DECIMAL(6,3),
    cell_54 DECIMAL(6,3),
    cell_55 DECIMAL(6,3),
    cell_56 DECIMAL(6,3),
    cell_57 DECIMAL(6,3),
    cell_58 DECIMAL(6,3),
    cell_59 DECIMAL(6,3),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 셀 전압 6 (cell_60 ~ cell_69)
CREATE TABLE IF NOT EXISTS cell_voltage_6 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    cell_60 DECIMAL(6,3),
    cell_61 DECIMAL(6,3),
    cell_62 DECIMAL(6,3),
    cell_63 DECIMAL(6,3),
    cell_64 DECIMAL(6,3),
    cell_65 DECIMAL(6,3),
    cell_66 DECIMAL(6,3),
    cell_67 DECIMAL(6,3),
    cell_68 DECIMAL(6,3),
    cell_69 DECIMAL(6,3),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 셀 전압 7 (cell_70 ~ cell_79)
CREATE TABLE IF NOT EXISTS cell_voltage_7 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    cell_70 DECIMAL(6,3),
    cell_71 DECIMAL(6,3),
    cell_72 DECIMAL(6,3),
    cell_73 DECIMAL(6,3),
    cell_74 DECIMAL(6,3),
    cell_75 DECIMAL(6,3),
    cell_76 DECIMAL(6,3),
    cell_77 DECIMAL(6,3),
    cell_78 DECIMAL(6,3),
    cell_79 DECIMAL(6,3),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 셀 전압 8 (cell_80 ~ cell_89)
CREATE TABLE IF NOT EXISTS cell_voltage_8 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    cell_80 DECIMAL(6,3),
    cell_81 DECIMAL(6,3),
    cell_82 DECIMAL(6,3),
    cell_83 DECIMAL(6,3),
    cell_84 DECIMAL(6,3),
    cell_85 DECIMAL(6,3),
    cell_86 DECIMAL(6,3),
    cell_87 DECIMAL(6,3),
    cell_88 DECIMAL(6,3),
    cell_89 DECIMAL(6,3),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 셀 전압 9 (cell_90 ~ cell_97) - 마지막 테이블은 8개 셀만
CREATE TABLE IF NOT EXISTS cell_voltage_9 (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_number VARCHAR(50) NOT NULL,
    cell_90 DECIMAL(6,3),
    cell_91 DECIMAL(6,3),
    cell_92 DECIMAL(6,3),
    cell_93 DECIMAL(6,3),
    cell_94 DECIMAL(6,3),
    cell_95 DECIMAL(6,3),
    cell_96 DECIMAL(6,3),
    cell_97 DECIMAL(6,3),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_device_created (device_number, created_at)
);

-- 6. 충전소 테이블
CREATE TABLE IF NOT EXISTS chargers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    address VARCHAR(255),
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_charger (name, address)
);

-- 인덱스 추가 (성능 최적화)
-- CREATE INDEX idx_battery_status_device ON battery_status(device_number);
-- CREATE INDEX idx_chargers_location ON chargers(latitude, longitude);

-- 완료 메시지
SELECT 'EV-Care 데이터베이스 스키마 생성 완료!' AS message;
