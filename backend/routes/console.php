<?php

use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('admin:create', function () {
    if (! $this->input->isInteractive()) {
        $this->error('Hãy chạy lệnh trực tiếp trong terminal để nhập mật khẩu ẩn.');

        return 1;
    }

    $roleId = DB::table('roles')->where('role_name', 'admin')->value('id');

    if ($roleId === null) {
        $this->error('Không tìm thấy vai trò admin trong bảng roles.');

        return 1;
    }

    $name = trim((string) $this->ask('Họ và tên'));
    $email = trim((string) $this->ask('Email'));

    if ($name === '' || mb_strlen($name) > 150) {
        $this->error('Họ và tên phải có từ 1 đến 150 ký tự.');

        return 1;
    }

    if (strlen($email) > 150 || ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $this->error('Email phải hợp lệ và dài tối đa 150 ký tự.');

        return 1;
    }

    if (DB::table('users')->where('email', $email)->exists()) {
        $this->error('Email này đã có tài khoản.');

        return 1;
    }

    $password = (string) $this->secret('Mật khẩu', false);

    if (mb_strlen($password) < 8 || strlen($password) > 72) {
        $this->error('Mật khẩu phải có ít nhất 8 ký tự và tối đa 72 byte.');

        return 1;
    }

    if ($password !== $this->secret('Nhập lại mật khẩu', false)) {
        $this->error('Hai mật khẩu không khớp.');

        return 1;
    }

    try {
        DB::table('users')->insert([
            'role_id' => $roleId,
            'full_name' => $name,
            'email' => $email,
            'password' => Hash::make($password),
            'status' => 'active',
        ]);
    } catch (UniqueConstraintViolationException) {
        $this->error('Email này đã có tài khoản.');

        return 1;
    }

    $this->info('Đã tạo tài khoản admin.');

    return 0;
})->purpose('Tạo tài khoản quản trị viên');
