-- EventBook Database Schema

DROP DATABASE IF EXISTS eventbook_db;
CREATE DATABASE eventbook_db;
USE eventbook_db;

-- Table: USER

CREATE TABLE IF NOT EXISTS USER (
    userID INT AUTO_INCREMENT PRIMARY KEY,
    firstName VARCHAR(100) NOT NULL,
    lastName VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'CLIENT',
    timeCreated TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Table: VENUE_SPACE

CREATE TABLE IF NOT EXISTS VENUE (
    venueID INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    capacity INT NOT NULL,
    locationType VARCHAR(100) NULL
);

-- Table: EVENT

CREATE TABLE IF NOT EXISTS EVENT (
    eventID INT AUTO_INCREMENT PRIMARY KEY,
    userID INT NOT NULL,
    name VARCHAR(150) NOT NULL,
    eventType VARCHAR(50) NOT NULL,
    guestCount INT NOT NULL,
    notes TEXT NULL,
    createdAT TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT userFK FOREIGN KEY (userID) REFERENCES USER(userID) 
);

-- Table: RESERVATION
/*I have to change some fields in this table to make it 
simpler for this project, but hopefully I will be able to implement all of this.
*/
CREATE TABLE IF NOT EXISTS RESERVATION (
    reservationD INT AUTO_INCREMENT PRIMARY KEY,
    userID INT NOT NULL,
    eventID INT NULL,
    venueID INT NULL,
    coordinatorID INT NULL,
    reservationDate DATE NOT NULL,
    description TEXT NOT NULL,
    timeCreated TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT userFK FOREIGN KEY (userID) REFERENCES USER(userID),
    CONSTRAINT eventFK FOREIGN KEY (eventID) REFERENCES EVENT(eventID),
    CONSTRAINT venueFK FOREIGN KEY (venueID) REFERENCES VENUE(venueID),
    CONSTRAINT coordinatorFK FOREIGN KEY (coordinatorID) REFERENCES USER(userID)
);