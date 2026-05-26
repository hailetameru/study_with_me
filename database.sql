-- =============================================
-- StudyWithMe Database
-- Run this in phpMyAdmin > SQL tab
-- =============================================

CREATE DATABASE IF NOT EXISTS studywithme;
USE studywithme;

-- USERS TABLE
CREATE TABLE IF NOT EXISTS users (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(150) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    gender     VARCHAR(10)  DEFAULT 'Male',
    profile_pic VARCHAR(200) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- COURSES TABLE
CREATE TABLE IF NOT EXISTS courses (
    id      INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    code    VARCHAR(50)  NOT NULL,
    name    VARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- EXAMS TABLE
CREATE TABLE IF NOT EXISTS exams (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    user_id   INT NOT NULL,
    title     VARCHAR(200) NOT NULL,
    exam_date DATE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- TASKS / CHECKLIST TABLE
CREATE TABLE IF NOT EXISTS tasks (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    user_id   INT NOT NULL,
    task_name VARCHAR(200) NOT NULL,
    is_done   TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- STUDY PARTNERS TABLE
CREATE TABLE IF NOT EXISTS study_partners (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    user_id        INT NOT NULL,
    subjects       VARCHAR(300),
    available_days VARCHAR(200),
    location       VARCHAR(200),
    looking_for    VARCHAR(200),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- MESSAGES / CHAT TABLE
CREATE TABLE IF NOT EXISTS messages (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    sender_id   INT NOT NULL,
    receiver_id INT NOT NULL,
    message     TEXT NOT NULL,
    sent_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id)   REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
);
