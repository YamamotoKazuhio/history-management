<?php

namespace App\Policies;

use App\Models\DestinationHistory;
use App\Models\User;

class DestinationHistoryPolicy
{
    /**
     * 登録（作成）可能かどうか
     * ※「自分自身分」の登録か、同じ部署のメンバー分としての登録かを判定
     */
    public function create(User $user, ?User $targetUser = null): bool
    {
        // 対象ユーザーが指定されていない場合は自分自身とみなす
        if (!$targetUser) {
            return true;
        }

        // 1. 自分自身のデータであればOK
        if ($targetUser->id === $user->id) {
            return true;
        }

        // 2. 変更権限を持っており、かつ同じ部署のユーザーであればOK
        if ($user->hasDepartmentManagementRole() && $user->department === $targetUser->department) {
            return true;
        }

        return false;
    }

    /**
     * 更新（編集）可能かどうか
     */
    public function update(User $user, DestinationHistory $destinationHistory): bool
    {
        $targetUser = $destinationHistory->user;

        // 1. 自分のデータであればOK
        if ($targetUser->id === $user->id) {
            return true;
        }

        // 2. 変更権限を持っており、かつ同じ部署のメンバーであればOK
        if ($user->hasDepartmentManagementRole() && $user->department === $targetUser->department) {
            return true;
        }

        return false;
    }

    /**
     * 削除可能かどうか
     */
    public function delete(User $user, DestinationHistory $destinationHistory): bool
    {
        // 更新と同様の権限ルールを適用
        return $this->update($user, $destinationHistory);
    }
}
