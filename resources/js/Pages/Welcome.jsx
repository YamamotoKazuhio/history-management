import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth, canLogin, canRegister }) {
    return (
        <>
            <Head title="在籍確認システム" />
            <div className="bg-gray-100 text-gray-800 min-h-screen flex flex-col justify-center items-center">
                <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
                    
                    {/* タイトル表記 */}
                    <h1 className="text-2xl font-bold mb-2 text-indigo-600">在席確認システム</h1>
                    <p className="text-gray-500 mb-8 text-sm">
                        社内メンバーの行先・スケジュール管理ポータル
                    </p>

                    {/* ログイン・登録ボタン */}
                    {auth.user ? (
                        <div>
                            <Link
                                href={route('dashboard')}
                                className="inline-block w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 transition"
                            >
                                ダッシュボード（行先一覧）へ進む
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {canLogin && (
                                <Link
                                    href={route('login')}
                                    className="inline-block w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 transition"
                                >
                                    ログイン
                                </Link>
                            )}

                            {canRegister && (
                                <Link
                                    href={route('register')}
                                    className="inline-block w-full bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-md hover:bg-gray-300 transition"
                                >
                                    新規アカウント登録
                                </Link>
                            )}
                        </div>
                    )}

                </div>
                
                <div className="mt-8 text-center text-xs text-gray-400">
                    &copy; 2026 在籍確認システム All Rights Reserved.
                </div>
            </div>
        </>
    );
}