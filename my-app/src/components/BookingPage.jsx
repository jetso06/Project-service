import React from "react";
import BookingCard from "./BookingCard";

const BookingsPage = () => {
  const bookings = [
    {
      serviceName: "Tap Repair",
      customerName: "Karthikesh",
      status: "Booked",
      date: "March 30, 2021",
      time: "09:00 - 10:00 AM",
      actionText: "Waiting for Response",
      accentColor: "#000",
      dark: true,
    },
    {
      serviceName: "Tap Repair",
      customerName: "Rohit Sharma",
      status: "Scheduled",
      date: "March 30, 2021",
      time: "07:00 - 10:00 AM",
      amount: "300 ₹",
      actionText: "Accept and Pay Advance",
      accentColor: "#16a34a",
    },
  ];

  return (
    <div
      style={{
        background: "#e5e5e5",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px",
      }}
    >
      {bookings.map((b, i) => (
        <BookingCard key={i} {...b} />
      ))}
    </div>
  );
};

export default BookingsPage;
