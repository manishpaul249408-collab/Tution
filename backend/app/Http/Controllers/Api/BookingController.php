<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\User;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        // A user sees bookings where they are the student OR the teacher
        $bookings = Booking::where('student_id', $user->id)
            ->orWhere('teacher_id', $user->id)
            ->with(['student', 'teacher', 'subject'])
            ->get();

        return response()->json($bookings);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'teacher_id' => 'required|exists:users,id',
            'subject_id' => 'required|exists:subjects,id',
            'type' => 'required|in:demo,regular',
            'total_amount' => 'required|numeric|min:0',
        ]);

        $teacher = User::findOrFail($validated['teacher_id']);
        if ($teacher->role !== 'teacher') {
            return response()->json(['message' => 'The selected user is not a teacher.'], 422);
        }

        $booking = Booking::create([
            'student_id' => $request->user()->id,
            'teacher_id' => $validated['teacher_id'],
            'subject_id' => $validated['subject_id'],
            'type' => $validated['type'],
            'total_amount' => $validated['total_amount'],
            'status' => 'pending',
        ]);

        // Notify Teacher
        $teacher->notify(new \App\Notifications\BookingNotification(
            'New Booking Request',
            $request->user()->name . ' requested a ' . $validated['type'] . ' class.',
            $booking->id
        ));

        return response()->json([
            'message' => 'Booking requested successfully',
            'booking' => $booking->load(['teacher', 'subject']),
        ], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:accepted,completed,cancelled',
        ]);

        $booking = Booking::findOrFail($id);
        $user = $request->user();

        // Ensure only the involved teacher can accept, and involved student/teacher can complete or cancel
        if ($booking->teacher_id !== $user->id && $booking->student_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($validated['status'] === 'accepted' && $booking->teacher_id !== $user->id) {
            return response()->json(['message' => 'Only the teacher can accept a booking.'], 403);
        }

        $booking->status = $validated['status'];
        $booking->save();

        // Notify the other party
        $recipient = $user->id === $booking->teacher_id ? $booking->student : $booking->teacher;
        $recipient->notify(new \App\Notifications\BookingNotification(
            'Booking Update',
            $user->name . ' marked your booking as ' . $validated['status'],
            $booking->id
        ));

        return response()->json([
            'message' => 'Booking status updated successfully',
            'booking' => $booking,
        ]);
    }
    public function show(Request $request, $id)
    {
        $booking = Booking::with(['student', 'teacher', 'subject'])->findOrFail($id);
        $user = $request->user();

        if ($booking->teacher_id !== $user->id && $booking->student_id !== $user->id && $user->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        return response()->json($booking);
    }
}
