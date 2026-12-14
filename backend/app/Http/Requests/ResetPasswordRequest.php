<?php

namespace App\Http\Requests;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;

class ResetPasswordRequest extends Notification
{
    use Queueable;
    
    protected $otp;
    /**
     * Create a new notification instance.
     */
    public function __construct($otp)
    {
        $this->otp = $otp;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Mã OTP đặt lại mật khẩu')
            ->greeting('Xin chào!')
            ->line('Bạn vừa yêu cầu đặt lại mật khẩu.')
            ->line('Mã OTP của bạn là:')
            ->line('**' . $this->otp . '**')
            ->line('Mã OTP có hiệu lực trong 10 phút.')
            ->line('Không chia sẻ mã OTP này với bất kỳ ai.')
            ->line('Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email.');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'otp' => $this->otp,
        ];
    }
}
