import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function MasterCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        area: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.destination-masters.store'));
    };

    return (
        <>
            <Head title="社内移動先の新規追加" />
            <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-sm border">
                    <h1 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">社内移動先の新規追加</h1>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">場所名</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="例: 第1会議室"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                            />
                            {errors.name && <div className="text-red-600 text-xs mt-1">{errors.name}</div>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">エリア（建屋名・階数）</label>
                            <input
                                type="text"
                                value={data.area}
                                onChange={(e) => setData('area', e.target.value)}
                                placeholder="例: 本館 3階"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                            />
                            {errors.area && <div className="text-red-600 text-xs mt-1">{errors.area}</div>}
                        </div>

                        <div className="flex justify-end gap-4 pt-4">
                            <Link
                                href={route('admin.destination-masters.index')}
                                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-semibold hover:bg-gray-400"
                            >
                                キャンセル
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-green-700"
                            >
                                登録
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}