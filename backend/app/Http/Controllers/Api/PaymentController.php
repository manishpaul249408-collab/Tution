<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\Booking;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'booking_id' => 'required|exists:bookings,id',
            'amount' => 'required|numeric|min:0.01',
            // In a real scenario, this would come from the Stripe/Razorpay webhook or frontend token
            'transaction_id' => 'required|string|max:255', 
        ]);

        $booking = Booking::findOrFail($validated['booking_id']);
        $user = $request->user();

        // Only the student who booked can pay
        if ($booking->student_id !== $user->id) {
            return response()->json(['message' => 'Only the student can make a payment for this booking.'], 403);
        }

        // Mock payment verification logic here

        $payment = Payment::create([
            'booking_id' => $validated['booking_id'],
            'amount' => $validated['amount'],
            'transaction_id' => $validated['transaction_id'],
            'status' => 'completed', // Assuming successful payment
        ]);

        return response()->json([
            'message' => 'Payment processed successfully',
            'payment' => $payment
        ], 201);
    }
}
