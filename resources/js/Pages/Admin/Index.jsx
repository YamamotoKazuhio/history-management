import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function AdminIndex({ auth }) {
    const user = auth.user;
    
    // is_admin が 1 または true の場合を確実に判定
    const isAdmin = Number(user.is_admin) === 1 || user.is_admin === true;
    const isManager = user.role === 'department_manager';

    return (
        <>
            <Head title="管理者メニュー" />
            <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-sm border">
                    <div className="flex justify-between items-center mb-6 border-b pb-4">
                        <h1 className="text-2xl font-bold text-gray-800">管理者メニュー</h1>
                        <Link
                            href={route('dashboard')}
                            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 text-sm font-semibold transition"
                        >
                            在席確認表へ戻る
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* ユーザー管理ボタン（管理者、または部署マネージャーに表示） */}
                        {(isAdmin || isManager) && (
                            <Link
                                href={route('admin.users.index')}
                                className="p-6 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition text-center"
                            >
                                <h2 className="text-lg font-bold text-indigo-700 mb-2">ユーザー管理</h2>
                                <p className="text-xs text-gray-600">
                                    {isAdmin ? '全ユーザーの情報の閲覧・新規登録・編集・削除' : '自部署メンバーの閲覧・連絡先編集'}
                                </p>
                            </Link>
                        )}

                        {/* 社内移動先リストボタン（is_admin = 1 のみ表示） */}
                        {isAdmin && (
                            <Link
                                href={route('admin.destination-masters.index')}
                                className="p-6 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition text-center"
                            >
                                <h2 className="text-lg font-bold text-green-700 mb-2">社内移動先リスト</h2>
                                <p className="text-xs text-gray-600">社内移動先（場所名・エリア）の新規登録・編集・削除</p>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}