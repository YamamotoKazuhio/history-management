<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        /** @var User $currentUser */
        $currentUser = Auth::user();

        $isAdmin = !empty($currentUser->is_admin);
        $isManager = $currentUser->role === 'department_manager';

        if (!$isAdmin && !$isManager) {
            abort(403, '権限がありません。');
        }

        if ($isAdmin) {
            $users = User::all();
        } else {
            $users = User::where('department', $currentUser->department)->get();
        }

        return Inertia::render('Admin/Users/Index', [
            'users' => $users,
            'currentUser' => $currentUser,
        ]);
    }

    public function create()
    {
        abort(403, 'ユーザーの新規登録は親サイト（社内ポータル）で行ってください。');
    }

    public function store(Request $request)
    {
        abort(403, 'ユーザーの新規登録は親サイト（社内ポータル）で行ってください。');
    }

    public function edit(User $user)
    {
        /** @var User $currentUser */
        $currentUser = Auth::user();

        $isAdmin = !empty($currentUser->is_admin);
        $isManager = $currentUser->role === 'department_manager' && $currentUser->department === $user->department;

        if (!$isAdmin && !$isManager) {
            abort(403, '権限がありません。');
        }

        return Inertia::render('Admin/Users/Edit', [
            'targetUser' => $user,
            'currentUser' => $currentUser,
        ]);
    }

    public function update(Request $request, User $user)
    {
        /** @var User $currentUser */
        $currentUser = Auth::user();

        $isAdmin = !empty($currentUser->is_admin);
        $isManager = $currentUser->role === 'department_manager' && $currentUser->department === $user->department;

        if (!$isAdmin && !$isManager) {
            abort(403, '権限がありません。');
        }

        // 親サイト集約方針のため、子サイト側では連絡先（user_details.phone_number）のみ更新を許可
        $validated = $request->validate([
            'phone' => ['nullable', 'string', 'max:50'],
        ]);

        $portalConnection = DB::connection('portal_mysql');
        $phoneNumber = $validated['phone'] ?? null;

        $existingDetail = $portalConnection->table('user_details')
            ->where('user_id', $user->id)
            ->first();

        if ($existingDetail) {
            $portalConnection->table('user_details')
                ->where('user_id', $user->id)
                ->update([
                    'phone_number' => $phoneNumber,
                    'updated_at' => now(),
                ]);
        } else {
            $portalConnection->table('user_details')->insert([
                'user_id' => $user->id,
                'phone_number' => $phoneNumber,
                'commute_fee' => 0.00,
                'granted_days' => 0.00,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        return redirect()->route('admin.users.index')->with('success', '連絡先を更新しました。');
    }

    public function destroy(User $user)
    {
        abort(403, 'ユーザーの削除は親サイト（社内ポータル）で行ってください。');
    }
}