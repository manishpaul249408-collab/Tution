<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class BookingNotification extends Notification
{
    use Queueable;

    protected $title;
    protected $message;
    protected $bookingId;

    public function __construct($title, $message, $bookingId)
    {
        $this->title = $title;
        $this->message = $message;
        $this->bookingId = $bookingId;
    }

    public function via(object $notifiable): array
    {
        return ['database'];
    }

    public function toArray(object $notifiable): array
    {
        return [
            'title' => $this->title,
            'message' => $this->message,
            'booking_id' => $this->bookingId,
        ];
    }
}
