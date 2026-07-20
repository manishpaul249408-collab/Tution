<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TeacherProfile extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'headline',
        'bio',
        'hourly_rate',
        'experience_years',
        'rating_avg',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
