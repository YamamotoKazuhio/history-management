<?php

namespace App\Http\Controllers;

use App\Models\DestinationHistory;
use App\Models\DestinationMaster;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Carbon\Carbon;

class DestinationHistoryController extends Controller
{
    use AuthorizesRequests;

    public function index(Request $request)
    {
        /** @var \App\Models\User $currentUser */
        $currentUser = Auth::user();

        $isAdmin = !empty($currentUser->is_admin);

        // 検索クエリの取得
        $searchDepartment = $request->input('department');
        $searchName = $request->input('name');

        // ベースとなるユーザー取得クエリ
        $query = User::query();

        if ($isAdmin) {
            // 管理者の場合：全部署が対象。部署・氏名で絞り込み可能
            if (!empty($searchDepartment)) {
                $query->where('department', $searchDepartment);
            }
        } else {
            // 部門マネージャー・一般ユーザーの場合：自部署のみ
            $query->where('department', $currentUser->department);
        }

        // 氏名による部分一致検索
        if (!empty($searchName)) {
            $query->where('full_name', 'like', '%' . $searchName . '%');
        }

        $targetUsers = $query->orderBy('id', 'asc')->get();
        $today = Carbon::today()->toDateString();

        $histories = DestinationHistory::whereIn('user_id', $targetUsers->pluck('id'))
            ->where('target_date', $today)
            ->get()
            ->keyBy('user_id');

        $membersStatusCollection = $targetUsers->map(function ($user) use ($histories, $today) {
            $history = $histories->get($user->id);
            return [
                'user_id' => $user->id,
                'full_name' => $user->full_name,
                'employee_id' => $user->employee_id,
                'department' => $user->department,
                'history_id' => $history ? $history->id : null,
                'target_date' => $history ? $history->target_date : $today,
                'status' => $history ? $history->status : '在席',
                'destination' => $history ? $history->destination : '',
                'return_at' => $history ? $history->return_at : '',
            ];
        })->values();

        // 1ページあたり最大10データでページネーション
        $perPage = 10;
        $currentPage = LengthAwarePaginator::resolveCurrentPage();
        $paginatedMembersStatus = new LengthAwarePaginator(
            $membersStatusCollection->slice(($currentPage - 1) * $perPage, $perPage)->values(),
            $membersStatusCollection->count(),
            $perPage,
            $currentPage,
            [
                'path' => $request->url(),
                'query' => $request->query(),
            ]
        );

        $destinationMasters = DestinationMaster::all();
        // 管理者のプルダウン用に全登録部署のリストを取得
        $allDepartments = User::select('department')->distinct()->pluck('department');

        return Inertia::render('Destinations/Index', [
            'membersStatus' => $paginatedMembersStatus,
            'currentUser' => $currentUser,
            'currentDate' => Carbon::now('Asia/Tokyo')->format('Y年m月d日'),
            'destinationMasters' => $destinationMasters,
            'allDepartments' => $allDepartments,
            'filters' => [
                'department' => $searchDepartment ?? '',
                'name' => $searchName ?? '',
            ],
        ]);
    }

    public function storeOrUpdate(Request $request)
    {
        /** @var \App\Models\User $currentUser */
        $currentUser = Auth::user();

        $validated = $request->validate([
            'user_id' => ['required', 'exists:users,id'],
            'target_date' => ['nullable', 'date'],
            'status' => ['required', 'in:在席,休暇,帰宅,テレワーク,出張,客先訪問,外出,社内'],
            'destination' => ['nullable', 'string', 'max:255'],
            'return_at' => ['nullable', 'string'],
        ]);

        $targetUser = User::findOrFail($validated['user_id']);
        
        $isAdmin = !empty($currentUser->is_admin);
        $hasRole = !empty($currentUser->role);
        $isSelf = ($targetUser->id === $currentUser->id);
        $isSameDept = ($currentUser->department === $targetUser->department);

        $canEdit = $isAdmin || ($hasRole && $isSameDept) || $isSelf;

        if (!$canEdit) {
            abort(403, '権限がありません。');
        }

        $targetDate = !empty($validated['target_date']) ? $validated['target_date'] : Carbon::today()->toDateString();

        $status = $validated['status'];
        $needsDestination = in_array($status, ['出張', '客先訪問', '外出', '社内']);
        $needsReturnAt = in_array($status, ['出張', '客先訪問', '外出', '社内']);

        DestinationHistory::updateOrCreate(
            [
                'user_id' => $validated['user_id'],
                'target_date' => $targetDate,
            ],
            [
                'status' => $status,
                'destination' => $needsDestination ? ($validated['destination'] ?? '') : '',
                'return_at' => $needsReturnAt ? ($validated['return_at'] ?? null) : null,
            ]
        );

        return redirect()->route('dashboard')->with('success', '在席状況を更新しました。');
    }
}