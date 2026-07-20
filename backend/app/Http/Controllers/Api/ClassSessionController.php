<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ClassSession;
use App\Models\Booking;
use Illuminate\Http\Request;

class ClassSessionController extends Controller
{
    public function index($booking_id, Request $request)
    {
        $user = $request->user();
        $booking = Booking::findOrFail($booking_id);

        // Ensure user is part of the booking
        if ($booking->student_id !== $user->id && $booking->teacher_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $sessions = ClassSession::where('booking_id', $booking_id)->get();
        
        return response()->json($sessions);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'booking_id' => 'required|exists:bookings,id',
            'scheduled_start' => 'required|date',
            'scheduled_end' => 'required|date|after:scheduled_start',
        ]);

        $booking = Booking::findOrFail($validated['booking_id']);
        $user = $request->user();

        // Only the teacher can schedule a session for an accepted booking
        if ($booking->teacher_id !== $user->id) {
            return response()->json(['message' => 'Only the assigned teacher can schedule a class.'], 403);
        }

        if ($booking->status !== 'accepted') {
            return response()->json(['message' => 'Cannot schedule a class for a booking that is not accepted.'], 422);
        }

        $session = ClassSession::create([
            'booking_id' => $validated['booking_id'],
            'scheduled_start' => $validated['scheduled_start'],
            'scheduled_end' => $validated['scheduled_end'],
            'status' => 'scheduled',
            'attendance' => 'pending',
            // Generate a random room ID for WebRTC signaling
            'meeting_link' => uniqid('room_'), 
        ]);

        return response()->json([
            'message' => 'Class session scheduled successfully',
            'session' => $session
        ], 201);
    }

    public function updateMeetingLink(Request $request, $id)
    {
        $validated = $request->validate([
            'meeting_link' => 'required|string|max:255',
        ]);

        $session = ClassSession::findOrFail($id);
        $booking = $session->booking;
        $user = $request->user();

        if ($booking->teacher_id !== $user->id && $booking->student_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $session->meeting_link = $validated['meeting_link'];
        $session->save();

        return response()->json([
            'message' => 'Meeting link updated successfully',
            'session' => $session
        ]);
    }
}
