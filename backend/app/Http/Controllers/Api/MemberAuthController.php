<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\RegisterRequest;
use App\Http\Resources\MemberResource;
use App\Models\Member;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class MemberAuthController extends Controller
{
    public function register(RegisterRequest $request): JsonResponse
    {
        $roleId = DB::table('roles')->where('role_name', 'member')->value('id');
        abort_if($roleId === null, 500, 'Chưa cấu hình vai trò member.');

        $member = new Member($request->validated());
        $member->role_id = $roleId;
        $member->save();

        return $this->authResponse($member->refresh(), 'Đăng ký thành công.', 201);
    }

    public function me(Request $request): MemberResource
    {
        return new MemberResource($request->user());
    }

    public function updateProfile(Request $request): MemberResource
{
    $data = $request->validate([
        'full_name' => ['sometimes', 'required', 'string', 'max:150'],
        'phone' => ['sometimes', 'nullable', 'string', 'max:20'],
        'address' => ['sometimes', 'nullable', 'string', 'max:255'],
    ]);

    $member = $request->user();
    $member->update($data);

    return new MemberResource($member);
}
   
    public function login(Request $request): JsonResponse
    {
        $data = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $member = Member::where('email', $data['email'])->first();

       
        if (! $member || ! Hash::check($data['password'], $member->password)) {
            return response()->json(['message' => 'Email hoặc mật khẩu không đúng.'], 401);
        }

       
        if ($member->getRawOriginal('status') !== 'active') {
            return response()->json(['message' => 'Tài khoản đã bị khóa.'], 403);
        }



        return $this->authResponse($member, 'Đăng nhập thành công.');
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Đăng xuất thành công.']);
    }


    
     private function authResponse(Member $member, string $message, int $status = 200): JsonResponse
    {
        return response()->json([
            'message' => $message,
            'token' => $member->createToken('member-token')->plainTextToken,
            'token_type' => 'Bearer',
            'member' => new MemberResource($member),
        ], $status);
    }
}
