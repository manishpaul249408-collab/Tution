<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Booking;
use App\Models\Payment;
use App\Models\Subject;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    private function isAdmin($user)
    {
        return $user && $user->role === 'admin';
    }

    public function stats(Request $request)
    {
        if (!$this->isAdmin($request->user())) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $totalUsers = User::count();
        $totalTeachers = User::where('role', 'teacher')->count();
        $totalStudents = User::where('role', 'student')->count();
        $totalBookings = Booking::count();
        $totalRevenue = Payment::where('status', 'completed')->sum('amount');
        $pendingBookings = Booking::where('status', 'pending')->count();

        return response()->json([
            'total_users' => $totalUsers,
            'total_teachers' => $totalTeachers,
            'total_students' => $totalStudents,
            'total_bookings' => $totalBookings,
            'total_revenue' => $totalRevenue,
            'pending_bookings' => $pendingBookings,
        ]);
    }

    public function recentUsers(Request $request)
    {
        if (!$this->isAdmin($request->user())) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $users = User::orderBy('created_at', 'desc')->take(10)->get(['id', 'name', 'email', 'role', 'created_at']);
        return response()->json($users);
    }

    public function allUsers(Request $request)
    {
        if (!$this->isAdmin($request->user())) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $users = User::orderBy('created_at', 'desc')->get(['id', 'name', 'email', 'role', 'created_at']);
        return response()->json($users);
    }

    public function allBookings(Request $request)
    {
        if (!$this->isAdmin($request->user())) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $bookings = Booking::with(['student', 'teacher', 'subject'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($bookings);
    }

    public function getSubjects(Request $request)
    {
        if (!$this->isAdmin($request->user())) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $subjects = Subject::orderBy('name')->get();
        return response()->json($subjects);
    }

    public function storeSubject(Request $request)
    {
        if (!$this->isAdmin($request->user())) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'name' => 'required|string|max:255|unique:subjects,name',
        ]);

        $subject = Subject::create(['name' => $request->name]);
        return response()->json($subject, 201);
    }

    public function deleteSubject(Request $request, $id)
    {
        if (!$this->isAdmin($request->user())) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $subject = Subject::findOrFail($id);
        $subject->delete();

        return response()->json(['message' => 'Subject deleted successfully']);
    }
}
