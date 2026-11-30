import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

export default function UserIndex({ users, currentUser }) {
    const handleDelete = (id) => {
        if (confirm('本当にこのユーザーを削除しますか？')) {
            router.delete(route('admin.users.destroy', id));
        }
    };

    return (
        <>
            <Head title="ユーザー管理" />
            <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">

                    {/* ヘッダー行 */}
                    <div className="flex justify-between items-center mb-6 border-b pb-4">
                        <div className="flex items-center gap-4">
                            <h1 className="text-2xl font-bold text-gray-800">ユーザー管理</h1>
                            <Link
                                href={route('admin.index')}
                                className="bg-gray-300 text-gray-700 text-sm font-semibold px-3 py-2 rounded-md hover:bg-gray-400 transition"
                            >
                                管理者メニューへ戻る
                            </Link>
                        </div>

                        <div className="flex items-center gap-3">
                            <Link
                                href={route('admin.users.create')}
                                className="bg-indigo-600 text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-indigo-700 transition"
                            >
                                新規ユーザー登録
                            </Link>
                        </div>
                    </div>

                    {/* ユーザー一覧テーブル */}
                    <div className="bg-white shadow-sm rounded-lg overflow-hidden border border-gray-200">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">社員番号</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">氏名</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">部署</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">メールアドレス</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">連絡先(TEL)</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">権限 / ロール</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">操作</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {users.map((user) => {
                                    const isSelf = user.id === currentUser.id;

                                    return (
                                        <tr key={user.id} className={isSelf ? 'bg-indigo-50/30' : ''}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.employee_number ?? user.employee_id ?? '-'}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {user.full_name}
                                                {isSelf && <span className="ml-2 text-xs text-indigo-600 font-normal">(自分)</span>}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.department}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.email}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.phone || '-'}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                {user.is_admin ? (
                                                    <span className="px-2 py-1 rounded text-xs font-semibold bg-indigo-100 text-indigo-800">管理者</span>
                                                ) : user.role === 'department_manager' ? (
                                                    <span className="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-800">部署マネージャー</span>
                                                ) : (
                                                    <span className="px-2 py-1 rounded text-xs font-semibold bg-gray-100 text-gray-800">一般</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <Link
                                                    href={route('admin.users.edit', user.id)}
                                                    className="text-indigo-600 hover:text-indigo-900 mr-4 font-semibold"
                                                >
                                                    編集
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(user.id)}
                                                    className="text-red-600 hover:text-red-900 font-semibold"
                                                >
                                                    削除
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>
        </>
    );
}