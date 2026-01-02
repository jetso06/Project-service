import React from "react";
import HeaderBar from "../components/HeaderBar";
import CourseItem from "../components/CourseItem";
import PaymentSelection from "../components/PaymentSelection";

export default function U21() {
  return (
    <div>
      <HeaderBar title="PAYMENT METHODS" />

      <CourseItem />

      <PaymentSelection>
        <PaymentSelection.Option name="payment" label="Paypal" />
        <PaymentSelection.Option name="payment" label="Google Pay" />
        {/* Add more */}
      </PaymentSelection>
    </div>
  );
}
