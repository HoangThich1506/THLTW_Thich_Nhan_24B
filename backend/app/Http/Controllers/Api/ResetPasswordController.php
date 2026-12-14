<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ResetPasswordRequest;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class ResetPasswordController extends Controller
{
    // Gửi mã OTP về email
    public function sendMail(Request $request)
    {
        $request->validate([
            'email' => ['required', 'email', 'exists:users,email'],
        ]);

        $user = User::where('email', $request->email)->firstOrFail();

        // Tạo OTP 6 chữ số
        $otp = str_pad(
            (string) random_int(0, 999999),
            6,
            '0',
            STR_PAD_LEFT
        );

        // Lưu OTP đã mã hóa vào database
        DB::table('password_resets')->updateOrInsert(
            ['email' => $user->email],
            [
                'token' => Hash::make($otp),
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );

        // Gửi OTP qua email
        $user->notify(new ResetPasswordRequest($otp));

        return response()->json([
            'success' => true,
            'message' => 'Mã OTP đã được gửi đến email của bạn.',
        ]);
    }

    // Xác thực OTP và đặt lại mật khẩu
    public function reset(Request $request)
    {
        $request->validate([
            'email' => ['required', 'email', 'exists:users,email'],
            'otp' => ['required', 'digits:6'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $passwordReset = DB::table('password_resets')
            ->where('email', $request->email)
            ->first();

        if (!$passwordReset) {
            return response()->json([
                'success' => false,
                'message' => 'Bạn chưa yêu cầu mã OTP.',
            ], 404);
        }

        // Kiểm tra thời hạn OTP: 10 phút
        if (Carbon::parse($passwordReset->created_at)
            ->addMinutes(10)->isPast()) {

            DB::table('password_resets')
                ->where('email', $request->email)
                ->delete();

            return response()->json([
                'success' => false,
                'message' => 'Mã OTP đã hết hạn.',
            ], 422);
        }

        // Kiểm tra mã OTP
        if (!Hash::check($request->otp, $passwordReset->token)) {
            return response()->json([
                'success' => false,
                'message' => 'Mã OTP không chính xác.',
            ], 422);
        }

        // Cập nhật mật khẩu
        $user = User::where('email', $request->email)->firstOrFail();

        $user->update([
            'password' => Hash::make($request->password),
        ]);

        // Xóa OTP sau khi sử dụng
        DB::table('password_resets')
            ->where('email', $request->email)
            ->delete();

        return response()->json([
            'success' => true,
            'message' => 'Đặt lại mật khẩu thành công!',
        ]);
    }
}
