"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { loadRazorpayScript } from "@/lib/razorpay/loadScript";

interface PaymentButtonProps {
  amount: number;
  planName: string;
  className?: string;
  children?: React.ReactNode;
}

export function PaymentButton({ amount, planName, className, children }: PaymentButtonProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!session) {
      router.push(`/login?callbackUrl=/pricing`);
      return;
    }

    setLoading(true);
    try {
      const res = await loadRazorpayScript();
      if (!res) {
        alert("Razorpay SDK failed to load. Are you online?");
        setLoading(false);
        return;
      }

      // Create Order
      const response = await fetch("/api/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      const order = await response.json();

      if (order.error) {
        alert(order.error);
        setLoading(false);
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_placeholder",
        amount: order.amount,
        currency: order.currency,
        name: "Gieconnect",
        description: `Upgrade to ${planName} Plan`,
        order_id: order.id,
        handler: function (response: any) {
          // Normally verify signature via backend here
          alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
          router.push("/dashboard");
        },
        prefill: {
          name: session.user?.name,
          email: session.user?.email,
        },
        theme: {
          color: "#E50914", // Netflix Red
        },
      };

      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button 
      onClick={handlePayment} 
      disabled={loading}
      className={className || "w-full py-3 px-6 rounded-lg font-bold text-white bg-primary hover:bg-primary/90 transition disabled:opacity-50"}
    >
      {loading ? "Processing..." : children || `Get ${planName}`}
    </button>
  );
}
