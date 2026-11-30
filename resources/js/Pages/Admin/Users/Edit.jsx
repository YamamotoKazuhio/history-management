import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function UserEdit({ targetUser, currentUser }) {
    // 安全に管理者判定を行う
    const isAdmin = Boolean(currentUser.is_admin) || currentUser.is_admin === 1 || currentUser.is_admin === true;

    const { data, setData, put, processing, errors } = useForm({
        name: targetUser.name || '',
        email: targetUser.email || '',
        phone: targetUser.phone || '',
        employee_id: targetUser.employee_id || '',
        department: targetUser.department || '',
        full_name: targetUser.full_name || '',
        furigana: targetUser.furigana || '',
        is_admin: targetUser.is_admin === 1 || targetUser.is_admin === true,
        role: targetUser.role || '',
        password: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('admin.users.update', targetUser.id));
    };

    return (
        <>
            <Head title={isAdmin ? "ユーザー編集" : "連絡先編集"} />
            <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-sm border">
                    <h1 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">
                        {isAdmin ? 'ユーザー編集' : '自部署メンバー 連絡先編集'}
                    </h1>

                    {!isAdmin && (
                        <div className="bg-indigo-50 border border-indigo-200 p-3 rounded mb-4 text-xs text-indigo-700">
                            ※部署マネージャー権限では「連絡先(TEL)」のみ編集可能です。その他の項目は表示のみとなります。
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">ログイン名</label>
                            <input
                                type="text"
                                value={data.name}
                                disabled={!isAdmin}
                                onChange={(e) => setData('name', e.target.value)}
                                className={`mt-1 block w-full rounded-md shadow-sm ${!isAdmin ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'border-gray-300'}`}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">社員ID</label>
                            <input
                                type="text"
                                value={data.employee_id}
                                disabled={!isAdmin}
                                onChange={(e) => setData('employee_id', e.target.value)}
                                className={`mt-1 block w-full rounded-md shadow-sm ${!isAdmin ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'border-gray-300'}`}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">氏名</label>
                            <input
                                type="text"
                                value={data.full_name}
                                disabled={!isAdmin}
                                onChange={(e) => setData('full_name', e.target.value)}
                                className={`mt-1 block w-full rounded-md shadow-sm ${!isAdmin ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'border-gray-300'}`}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">部署</label>
                            <input
                                type="text"
                                value={data.department}
                                disabled={!isAdmin}
                                onChange={(e) => setData('department', e.target.value)}
                                className={`mt-1 block w-full rounded-md shadow-sm ${!isAdmin ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'border-gray-300'}`}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">メールアドレス</label>
                            <input
                                type="email"
                                value={data.email}
                                disabled={!isAdmin}
                                onChange={(e) => setData('email', e.target.value)}
                                className={`mt-1 block w-full rounded-md shadow-sm ${!isAdmin ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'border-gray-300'}`}
                            />
                        </div>

                        {/* 連絡先(TEL)は管理者でもマネージャーでも編集可能 */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                連絡先 (TEL) 
                            </label>
                            <input
                                type="text"
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}
                                placeholder="090-0000-0000"
                                className="mt-1 block w-full border-indigo-300 bg-indigo-50/30 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            {errors.phone && <div className="text-red-600 text-xs mt-1">{errors.phone}</div>}
                        </div>

                        {isAdmin && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">新しいパスワード (変更する場合のみ)</label>
                                    <input
                                        type="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={data.is_admin}
                                        onChange={(e) => setData('is_admin', e.target.checked)}
                                        id="is_admin"
                                        className="rounded border-gray-300"
                                    />
                                    <label htmlFor="is_admin" className="text-sm font-medium text-gray-700">システム管理者 (is_admin=1)</label>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">ロール</label>
                                    <select
                                        value={data.role}
                                        onChange={(e) => setData('role', e.target.value)}
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                    >
                                        <option value="">なし</option>
                                        <option value="department_manager">部署マネージャー (department_manager)</option>
                                    </select>
                                </div>
                            </>
                        )}

                        <div className="flex justify-end gap-4 pt-4">
                            <Link
                                href={route('admin.users.index')}
                                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-semibold hover:bg-gray-400"
                            >
                                キャンセル
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-indigo-700"
                            >
                                更新
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}