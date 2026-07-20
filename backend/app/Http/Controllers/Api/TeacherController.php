<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\TeacherProfile;
use Illuminate\Http\Request;

class TeacherController extends Controller
{
    public function index(Request $request)
    {
        $query = User::where('role', 'teacher')->with(['teacherProfile', 'subjects']);

        if ($request->filled('subject')) {
            $query->whereHas('subjects', function($q) use ($request) {
                $q->where('name', 'like', '%' . $request->subject . '%');
            });
        }

        if ($request->filled('max_price')) {
            $query->whereHas('teacherProfile', function($q) use ($request) {
                $q->where('hourly_rate', '<=', $request->max_price);
            });
        }

        if ($request->filled('min_rating')) {
            $query->whereHas('teacherProfile', function($q) use ($request) {
                $q->where('rating_avg', '>=', $request->min_rating);
            });
        }

        $teachers = $query->get();
            
        return response()->json($teachers);
    }

    public function show($id)
    {
        $teacher = User::where('role', 'teacher')
            ->with(['teacherProfile', 'subjects'])
            ->findOrFail($id);

        return response()->json($teacher);
    }

    public function updateProfile(Request $request)
    {
        $user = $request->user();

        if ($user->role !== 'teacher') {
            return response()->json(['message' => 'Unauthorized. Only teachers can update their profile.'], 403);
        }

        $validated = $request->validate([
            'headline' => 'nullable|string|max:255',
            'bio' => 'nullable|string',
            'hourly_rate' => 'nullable|numeric|min:0',
            'experience_years' => 'nullable|integer|min:0',
        ]);

        $profile = TeacherProfile::updateOrCreate(
            ['user_id' => $user->id],
            $validated
        );

        // Update subjects if provided
        if ($request->has('subjects')) {
            // Expected format: [['subject_id' => 1, 'class_levels' => '["Grade 10"]']]
            $subjectsData = [];
            foreach ($request->subjects as $subject) {
                $subjectsData[$subject['subject_id']] = ['class_levels' => json_encode($subject['class_levels'] ?? [])];
            }
            $user->subjects()->sync($subjectsData);
        }

        return response()->json([
            'message' => 'Profile updated successfully',
            'profile' => $profile->load('user.subjects')
        ]);
    }
}
