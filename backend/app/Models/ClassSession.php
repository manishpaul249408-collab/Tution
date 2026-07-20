<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ClassSession extends Model
{
    use HasFactory;

    protected $fillable = [
        'booking_id',
        'scheduled_start',
        'scheduled_end',
        'meeting_link',
        'status',
        'attendance',
    ];

    public function booking()
    {
        return $this->belongsTo(Booking::class);
    }
}
