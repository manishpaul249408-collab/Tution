<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\TeacherController;

use App\Http\Controllers\Api\BookingController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/teachers', [TeacherController::class, 'index']);
Route::get('/teachers/{id}', [TeacherController::class, 'show']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    Route::put('/teacher/profile', [TeacherController::class, 'updateProfile']);

    // Bookings
    Route::post('/bookings', [BookingController::class, 'store']);
    Route::get('/bookings', [BookingController::class, 'index']);
    Route::get('/bookings/{id}', [BookingController::class, 'show']);
    Route::put('/bookings/{id}/status', [BookingController::class, 'updateStatus']);

    // Sessions (Live Classes)
    Route::post('/sessions', [\App\Http\Controllers\Api\ClassSessionController::class, 'store']);
    Route::get('/sessions/{booking_id}', [\App\Http\Controllers\Api\ClassSessionController::class, 'index']);
    Route::put('/sessions/{id}/meeting-link', [\App\Http\Controllers\Api\ClassSessionController::class, 'updateMeetingLink']);

    // Payments
    Route::post('/payments', [\App\Http\Controllers\Api\PaymentController::class, 'store']);

    // Reviews
    Route::post('/reviews', [\App\Http\Controllers\Api\ReviewController::class, 'store']);

    // Admin
    Route::get('/admin/stats', [\App\Http\Controllers\Api\AdminController::class, 'stats']);
    Route::get('/admin/recent-users', [\App\Http\Controllers\Api\AdminController::class, 'recentUsers']);
    Route::get('/admin/all-users', [\App\Http\Controllers\Api\AdminController::class, 'allUsers']);
    Route::get('/admin/all-bookings', [\App\Http\Controllers\Api\AdminController::class, 'allBookings']);
    
    // Admin Subjects Management
    Route::get('/admin/subjects', [\App\Http\Controllers\Api\AdminController::class, 'getSubjects']);
    Route::post('/admin/subjects', [\App\Http\Controllers\Api\AdminController::class, 'storeSubject']);
    Route::delete('/admin/subjects/{id}', [\App\Http\Controllers\Api\AdminController::class, 'deleteSubject']);

    // Messaging
    Route::get('/messages/contacts', [\App\Http\Controllers\Api\MessageController::class, 'contacts']);
    Route::get('/messages/{contactId}', [\App\Http\Controllers\Api\MessageController::class, 'getMessages']);
    Route::post('/messages', [\App\Http\Controllers\Api\MessageController::class, 'store']);

    // Notifications
    Route::get('/notifications', [\App\Http\Controllers\Api\NotificationController::class, 'index']);
    Route::put('/notifications/{id}/read', [\App\Http\Controllers\Api\NotificationController::class, 'markAsRead']);
    Route::put('/notifications/read-all', [\App\Http\Controllers\Api\NotificationController::class, 'markAllAsRead']);
});
