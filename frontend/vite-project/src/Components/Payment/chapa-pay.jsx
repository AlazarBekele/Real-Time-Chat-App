import { useEffect } from "react";

function Payment() {
  useEffect(() => async () => {
    const response = await fetch("http://localhost:8000/api/payment/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();
    console.log(data);
  });

  return (
    <>
      <div>
        <p>Hello, This is Chapa payment Page</p>
      </div>
    </>
  );
}

export default Payment;
