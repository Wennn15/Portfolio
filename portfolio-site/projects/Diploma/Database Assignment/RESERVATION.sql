CREATE DATABASE ASS_RESERVATION

CREATE TABLE Reservation(
Reservation_ID nvarchar(50) PRIMARY KEY,
ReservationDate date,
Member_ID nvarchar(50) FOREIGN KEY REFERENCES Member(Member_ID)
)

INSERT INTO Reservation
(Reservation_ID, ReservationDate, Member_ID)
VALUES
('R001', '23 Feb 2024', 'M025'),
('R002', '28 Feb 2024', 'M032'),
('R003', '3 Mar 2024', 'M044'),
('R004', '8 Mar 2024', 'M045'),
('R005', '10 Mar 2024', 'M037'),
('R006', '11 Mar 2024', 'M047')

---

CREATE TABLE Reservation_BookCopy(
Reservation_ID nvarchar(50) PRIMARY KEY,
BookCopy_ID nvarchar(50)
)

INSERT INTO Reservation_BookCopy
(Reservation_ID, BookCopy_ID)
VALUES
('R001', 'BC_0009'),
('R002', 'BC_0014'),
('R003', 'BC_0034'),
('R004', 'BC_0063'),
('R005', 'BC_0098'),
('R006', 'BC_0007')

SELECT * FROM Reservation
SELECT * FROM Reservation_BookCopy