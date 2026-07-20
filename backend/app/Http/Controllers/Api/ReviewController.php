<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Review;
use App\Models\Booking;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'booking_id' => 'required|exists:bookings,id',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string',
        ]);

        $booking = Booking::findOrFail($validated['booking_id']);
        $user = $request->user();

        // Only the student can leave a review
        if ($booking->student_id !== $user->id) {
            return response()->json(['message' => 'Only the student can leave a review for this class.'], 403);
        }

        // Check if booking is completed
        if ($booking->status !== 'completed') {
            return response()->json(['message' => 'You can only review a completed class.'], 422);
        }

        // Check if already reviewed
        $existing = Review::where('booking_id', $booking->id)->first();
        if ($existing) {
            return response()->json(['message' => 'You have already reviewed this class.'], 422);
        }

        $review = Review::create([
            'booking_id' => $booking->id,
            'teacher_id' => $booking->teacher_id,
            'student_id' => $user->id,
            'rating' => $validated['rating'],
            'comment' => $validated['comment'],
        ]);

        return response()->json([
            'message' => 'Review submitted successfully',
            'review' => $review
        ], 201);
    }
}
