# EventBook
# EventBook

EventBook is a straightforward reservation and scheduling web platform designed for hospitality venues and event spaces. It allows clients to browse availability and book event spaces, while providing venue managers with a centralized calendar to oversee reservations.

## Core Features

* **User Accounts & Roles:** Separate access for clients (to submit and review bookings) and venue coordinators (to review, approve, or cancel reservations).
* **Space & Date Reservation:** Clients select specific venue spaces (banquet halls, meeting rooms, dining areas) and reserve them for set dates and time blocks.
* **Availability & Conflict Prevention:** Real-time scheduling logic prevents double-booking venue spaces across overlapping dates.
* **Internal Event Overview:** A centralized calendar view for management and staff to track booked dates, resource allocation, and logistical details.

## Entity-Relationship Diagram (ERD)

![EventBook ERD](./db_docs/ERD.png)

## Business Rules

![EventBook BUS.RULES](./db_docs/BUSINESS_RULES.png)

## Database Implementation

* **The relational database system I used:** MariaDB.
* **The tables I implemented:** USER, EVENT, VENUE and RESERVATION.
* **Brief explanation of how my tables interact:** A CLIENT(USER) creates an EVENT, which can contain multiple individual VENUEs or time bookings, though each EVENT belongs to only one CLIENT(USER). Each RESERVATION books exactly one VENUE for a scheduled time slot, while that VENUE can host many different RESERVATIONs over time. Finally, an assigned STAFF_COORDINATOR(USER) can oversee several RESERVATIONs, but each RESERVATION is assigned to at most one COORDINATOR(USER).
* **Here you can find my schema file:** ![Schema] (./db_docs/schema.sql)
## Successful table creation:
 ![Database_Creation](./images/database_creation.png)
## Tables Description(USER and EVENT):
 ![Tables_Description](./images/describe_tables.png)

 ## HOW TO RUN?
 * **Clone this repository from the GitHub:** git clone https://github.com/ypylypiv14/EventBook
 *  **Install Node.js:** download from nodejs.org or install via brew install node on macOS
 *  **Install whichever MySQL-compatible DBMS you prefer:** such as MariaDB (mariadb.org or brew install mariadb) or MySQL (dev.mysql.com or brew install mysql)
 *  **Download Project Dependencies:** once you open a terminal inside the EventBook folder, simply run: npm install
 *  **Create a .env file in the root EventBook/ folder with your own local database credentials:** example:
 *  MYSQL_HOST="localhost"
 *  MYSQL_USERNAME="root"
 *  MYSQL_PSWD="your_database_password"
 *  MYSQL_DB="eventbook_db"
 *  **Database tables import:** you can import all the tables into your database by using: mariadb -u root -p < db_related/schema.sql, this will create all tables (even the once that I are not in use) or you can skip it as models run it on the startup(only the used ones:USER and RESERVATION).
 *  **Finally, start your server:** npm run dev and visit http://localhost:3000.
## Future Work and Enhancements
 * For this part I only implemented the basics for two entities: USER and RESERVATION. Right now user only creates one reservation that containbs the date and description. In future, I would want to add the COORDINATOR interface, so it differs from CLIENT'S side. I would also want to implement the VENUE table that will have different places that can be booked.
 * Messaging between customers and coordinator would really make it alive.



  
