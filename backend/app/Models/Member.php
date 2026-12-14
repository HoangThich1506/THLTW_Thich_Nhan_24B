<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Arttributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;


#[Fillable(['username', 'full_name', 'email', 'password', 'phone', 'address', 'status'])]

#[Hidden(['password', 'resey_token'])]
class Member extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $table = 'users';

    protected $fillable = [
        'username',
        'full_name',
        'email',
        'password',
        'phone',
        'address',
        'status'
    ];

    protected $hidden = [
        'password',
        'reset_token'
    ];

    protected function casts(): array
    {
        return [
            'password' => 'hashed',
            'status' => 'integer',
            'reset_expires' => 'datetime'
        ];
    }
    
}