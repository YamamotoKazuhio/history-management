import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

export default function MasterIndex({ masters }) {
    const handleDelete = (id) => {
        if (confirm('本当にこの移動先を削除しますか？')) {
            router.delete(route('admin.destination-masters.destroy', id));
        }
    };

    return (
        <>
            <Head title="社内移動先リスト管理" />
            <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <div className="flex justify-between items-center mb-6 border-b pb-4">
                        <div className="flex items-center gap-4">
                            <h1 className="text-2xl font-bold text-gray-800">社内移動先リスト管理</h1>
                            <Link
                                href={route('admin.index')}
                                className="bg-gray-300 text-gray-700 text-sm px-3 py-1.5 rounded-md hover:bg-gray-400 transition"
                            >
                                管理者メニューへ戻る
                            </Link>
                        </div>
                        <Link
                            href={route('admin.destination-masters.create')}
                            className="bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-green-700 transition"
                        >
                            新規場所追加
                        </Link>
                    </div>

                    <div className="bg-white shadow-sm rounded-lg overflow-hidden border">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">場所名</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">エリア（建屋名・階数）</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase">操作</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {masters.map((master) => (
                                    <tr key={master.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{master.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{master.area || '-'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <Link
                                                href={route('admin.destination-masters.edit', master.id)}
                                                className="text-indigo-600 hover:text-indigo-900 mr-4"
                                            >
                                                編集
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(master.id)}
                                                className="text-red-600 hover:text-red-900"
                                            >
                                                削除
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}