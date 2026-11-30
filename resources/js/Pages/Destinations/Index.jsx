import React, { useState, useEffect, useMemo } from 'react';
import { Head, Link, router } from '@inertiajs/react';

/**
 * [戻る][1][2][3]…[次へ] 形式のページネーションアイテムを生成
 */
function buildPaginationItems(currentPage, lastPage) {
    if (lastPage <= 1) return [];

    const pages = new Set([1, lastPage]);
    for (let p = currentPage - 1; p <= currentPage + 1; p++) {
        if (p >= 1 && p <= lastPage) {
            pages.add(p);
        }
    }
    if (currentPage <= 2 && lastPage >= 3) {
        pages.add(3);
    }

    const sorted = Array.from(pages).sort((a, b) => a - b);
    const items = [];
    let prev = null;

    for (const page of sorted) {
        if (prev !== null && page - prev > 1) {
            items.push({ type: 'ellipsis', key: `ellipsis-${prev}-${page}` });
        }
        items.push({ type: 'page', page, key: `page-${page}` });
        prev = page;
    }

    return items;
}

export default function Index({
    membersStatus = [],
    currentUser = {},
    currentDate = '',
    destinationMasters = [],
    allDepartments = [],
    filters = {},
}) {
    const [editState, setEditState] = useState({});

    // ブラウザの「戻る」ボタン（bfcache）で前ページに戻った際、強制的に親ポータルへ飛ばす
    useEffect(() => {
        const handlePageShow = (event) => {
            if (event.persisted) {
                window.location.href = 'http://18.182.179.224/';
            }
        };

        window.addEventListener('pageshow', handlePageShow);
        return () => {
            window.removeEventListener('pageshow', handlePageShow);
        };
    }, []);

    // 検索フォームの状態
    const [searchTerm, setSearchTerm] = useState(filters?.name || '');
    const [selectedDepartment, setSelectedDepartment] = useState(filters?.department || '');

    // ページネーションデータの正規化
    const memberList = useMemo(() => {
        if (Array.isArray(membersStatus?.data)) return membersStatus.data;
        if (Array.isArray(membersStatus)) return membersStatus;
        return [];
    }, [membersStatus]);

    const currentPage = Number(membersStatus?.current_page ?? 1);
    const lastPage = Number(membersStatus?.last_page ?? 1);
    const totalCount = Number(membersStatus?.total ?? memberList.length);
    const fromCount = Number(membersStatus?.from ?? (memberList.length > 0 ? 1 : 0));
    const toCount = Number(membersStatus?.to ?? memberList.length);

    const paginationItems = useMemo(
        () => buildPaginationItems(currentPage, lastPage),
        [currentPage, lastPage]
    );

    const buildQueryParams = (page = 1, overrides = {}) => {
        const nameVal = overrides.name !== undefined ? overrides.name : searchTerm;
        const deptVal = overrides.department !== undefined ? overrides.department : selectedDepartment;
        const params = { page };

        if (nameVal) params.name = nameVal;
        if (deptVal) params.department = deptVal;

        return params;
    };

    // 検索実行関数
    const handleSearch = (e) => {
        e.preventDefault();
        router.get(
            route('dashboard'),
            buildQueryParams(1),
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    // 検索リセット
    const handleReset = () => {
        setSearchTerm('');
        setSelectedDepartment('');
        router.get(
            route('dashboard'),
            {},
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    // ページ遷移
    const goToPage = (page) => {
        if (page < 1 || page > lastPage || page === currentPage) return;
        router.get(
            route('dashboard'),
            buildQueryParams(page),
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };

    const formatDateTime = (dateTimeStr) => {
        if (!dateTimeStr) return '-';
        const cleanStr = String(dateTimeStr).replace('T', ' ');
        const parts = cleanStr.split(' ');
        if (parts.length < 2) return dateTimeStr;

        const dateParts = parts[0].split('-');
        const timeParts = parts[1].split(':');

        if (dateParts.length < 3 || timeParts.length < 2) return dateTimeStr;

        const year = dateParts[0];
        const month = parseInt(dateParts[1], 10);
        const day = parseInt(dateParts[2], 10);
        const hour = timeParts[0];
        const minute = timeParts[1];

        return `${year}年${month}月${day}日 ${hour}時${minute}分`;
    };

    const handleInputChange = (userId, field, value, currentMember) => {
        setEditState((prev) => {
            const current = prev[userId] || {
                status: currentMember.status,
                destination: currentMember.destination,
                return_at: currentMember.return_at,
            };

            let updatedStatus = current.status;
            let updatedDestination = current.destination;
            let updatedReturnAt = current.return_at;

            if (field === 'status') {
                updatedStatus = value;
                updatedDestination = '';
                updatedReturnAt = '';
            } else if (field === 'destination') {
                updatedDestination = value;
            } else if (field === 'return_at') {
                updatedReturnAt = value;
            }

            return {
                ...prev,
                [userId]: {
                    status: updatedStatus,
                    destination: updatedDestination,
                    return_at: updatedReturnAt,
                    isEditing: true,
                },
            };
        });
    };

    const handleSave = (userId, targetDate) => {
        const state = editState[userId];
        if (!state) return;

        router.post(
            route('destinations.save'),
            {
                user_id: userId,
                target_date: targetDate,
                status: state.status,
                destination: state.destination,
                return_at: state.return_at,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setEditState((prev) => {
                        const newState = { ...prev };
                        delete newState[userId];
                        return newState;
                    });
                },
            }
        );
    };

    // 親サイト users テーブルの is_admin (tinyint(1) / boolean) や role に合わせて判定
    const isSystemAdmin = Number(currentUser?.is_admin) === 1 || currentUser?.is_admin === true;
    const hasRole = Boolean(currentUser?.role);
    const displayName = currentUser?.full_name || currentUser?.name || '';
    const departmentList = Array.isArray(allDepartments) ? allDepartments : [];
    const destinationList = Array.isArray(destinationMasters) ? destinationMasters : [];

    return (
        <>
            <Head title="在席登録・確認" />

            <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">

                    {/* ヘッダー行 */}
                    <div className="flex justify-between items-center mb-6 border-b pb-4 flex-wrap gap-4">
                        <div className="flex items-center gap-4 flex-wrap">
                            <h1 className="text-2xl font-bold text-gray-800">
                                {isSystemAdmin ? '全社' : (currentUser?.department || '')}：メンバー在席確認表
                            </h1>

                            <span className="text-sm font-medium text-gray-600 bg-white px-3 py-1.5 rounded-md border shadow-sm">
                                ログイン中: <span className="font-bold text-gray-800">{displayName}</span> さん
                            </span>

                            {isSystemAdmin && (
                                <Link
                                    href={route('admin.index')}
                                    className="bg-indigo-600 text-white text-sm font-semibold px-3 py-2 rounded-md hover:bg-indigo-700 transition"
                                >
                                    管理者ページ
                                </Link>
                            )}
                        </div>

                        {/* 操作ボタン群（ポータルに戻る ＆ ログアウト） */}
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => {
                                    window.location.href = 'http://18.182.179.224/dashboard';
                                }}
                                className="bg-gray-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-gray-700 transition"
                            >
                                ポータルに戻る
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    window.location.href = 'http://18.182.179.224/';
                                }}
                                className="bg-red-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-red-700 transition"
                            >
                                ログアウト
                            </button>
                        </div>
                    </div>

                    {/* 検索フィルターエリア */}
                    <div className="bg-white p-4 mb-4 shadow-sm rounded-lg border border-gray-200 flex flex-wrap items-center justify-between gap-4">
                        <form onSubmit={handleSearch} className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                            {/* 管理者の場合のみ部署プルダウンを表示 */}
                            {isSystemAdmin && (
                                <select
                                    value={selectedDepartment}
                                    onChange={(e) => setSelectedDepartment(e.target.value)}
                                    className="border-gray-300 rounded-md shadow-sm text-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">すべての部署</option>
                                    {departmentList.map((dept, index) => (
                                        <option key={index} value={dept}>
                                            {dept}
                                        </option>
                                    ))}
                                </select>
                            )}

                            {/* 氏名検索入力 */}
                            <input
                                type="text"
                                placeholder="氏名で検索..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="border-gray-300 rounded-md shadow-sm text-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />

                            <button
                                type="submit"
                                className="bg-gray-800 text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-gray-700 transition"
                            >
                                検索
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="bg-gray-200 text-gray-700 text-sm font-semibold px-4 py-2 rounded-md hover:bg-gray-300 transition"
                            >
                                クリア
                            </button>
                        </form>

                        <div className="text-sm font-medium text-gray-600">
                            {currentDate}
                        </div>
                    </div>

                    {/* 件数表示 */}
                    <div className="flex justify-between items-center mb-2 text-sm text-gray-600">
                        <div>
                            {totalCount > 0
                                ? `全 ${totalCount} 件中 ${fromCount} 〜 ${toCount} 件を表示（1ページ最大10件）`
                                : '該当するメンバーが見つかりません（0件）'}
                        </div>
                        {lastPage > 1 && (
                            <div>
                                {currentPage} / {lastPage} ページ
                            </div>
                        )}
                    </div>

                    {/* 一覧テーブル */}
                    <div className="bg-white shadow-sm rounded-lg overflow-hidden border border-gray-200">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">部署</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">氏名</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">状態</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">行先</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">戻り予定日時</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">操作</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {memberList.length > 0 ? (
                                    memberList.map((member) => {
                                        const isSelf = Number(member.user_id) === Number(currentUser?.id);
                                        const isSameDept =
                                            Boolean(member.department) &&
                                            member.department === currentUser?.department;
                                        const canEdit = isSystemAdmin || (hasRole && isSameDept) || isSelf;

                                        const currentStatus = editState[member.user_id]?.status ?? member.status;
                                        const currentDestination = editState[member.user_id]?.destination ?? member.destination;
                                        const currentReturnAt = editState[member.user_id]?.return_at ?? member.return_at;
                                        const isEditing = editState[member.user_id]?.isEditing ?? false;

                                        const isFreeInputDestination = ['出張', '客先訪問', '外出'].includes(currentStatus);
                                        const isMasterDestination = currentStatus === '社内';

                                        return (
                                            <tr key={member.user_id} className={isSelf ? 'bg-indigo-50/30' : ''}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                    {member.department || '-'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                    {member.full_name || member.name}
                                                    {isSelf && <span className="ml-2 text-xs text-indigo-600 font-normal">(自分)</span>}
                                                </td>

                                                {/* 状態プルダウン */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    {canEdit ? (
                                                        <select
                                                            value={currentStatus || '在席'}
                                                            onChange={(e) => handleInputChange(member.user_id, 'status', e.target.value, member)}
                                                            className="border-gray-300 rounded-md shadow-sm text-sm focus:border-indigo-500 focus:ring-indigo-500"
                                                        >
                                                            <option value="在席">在席</option>
                                                            <option value="テレワーク">テレワーク</option>
                                                            <option value="出張">出張</option>
                                                            <option value="客先訪問">客先訪問</option>
                                                            <option value="外出">外出</option>
                                                            <option value="社内">社内</option>
                                                            <option value="休暇">休暇</option>
                                                            <option value="帰宅">帰宅</option>
                                                        </select>
                                                    ) : (
                                                        <span className="px-2 py-1 rounded text-xs font-semibold bg-gray-100 text-gray-800">
                                                            {member.status}
                                                        </span>
                                                    )}
                                                </td>

                                                {/* 行先 */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    {canEdit && isFreeInputDestination ? (
                                                        <input
                                                            type="text"
                                                            value={currentDestination || ''}
                                                            placeholder="行先を入力"
                                                            onChange={(e) => handleInputChange(member.user_id, 'destination', e.target.value, member)}
                                                            className="border-gray-300 rounded-md shadow-sm text-sm focus:border-indigo-500 focus:ring-indigo-500"
                                                        />
                                                    ) : canEdit && isMasterDestination ? (
                                                        <select
                                                            value={currentDestination || ''}
                                                            onChange={(e) => handleInputChange(member.user_id, 'destination', e.target.value, member)}
                                                            className="border-gray-300 rounded-md shadow-sm text-sm focus:border-indigo-500 focus:ring-indigo-500"
                                                        >
                                                            <option value="">社内移動先を選択</option>
                                                            {destinationList.map((master) => (
                                                                <option key={master.id} value={master.name}>
                                                                    {master.name} {master.area ? `(${master.area})` : ''}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    ) : (
                                                        <span>{currentDestination || '-'}</span>
                                                    )}
                                                </td>

                                                {/* 戻り予定日時 */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    {canEdit && ['出張', '客先訪問', '外出', '社内'].includes(currentStatus) ? (
                                                        <input
                                                            type="datetime-local"
                                                            value={currentReturnAt ? String(currentReturnAt).replace(' ', 'T').slice(0, 16) : ''}
                                                            onChange={(e) => handleInputChange(member.user_id, 'return_at', e.target.value, member)}
                                                            className="border-gray-300 rounded-md shadow-sm text-sm focus:border-indigo-500 focus:ring-indigo-500"
                                                        />
                                                    ) : (
                                                        <span>{formatDateTime(currentReturnAt)}</span>
                                                    )}
                                                </td>

                                                {/* 操作ボタン */}
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    {canEdit ? (
                                                        <button
                                                            type="button"
                                                            onClick={() => handleSave(member.user_id, member.target_date)}
                                                            className={`px-3 py-1.5 rounded-md text-white text-xs font-semibold transition ${
                                                                isEditing ? 'bg-indigo-600 hover:bg-indigo-700 animate-pulse' : 'bg-gray-600 hover:bg-gray-700'
                                                            }`}
                                                        >
                                                            登録
                                                        </button>
                                                    ) : (
                                                        <span className="text-gray-400 text-xs">閲覧のみ</span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-4 text-center text-sm text-gray-500">
                                            該当するメンバーが見つかりません。
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* ページネーション：[戻る][1][2][3]…[次へ] */}
                    {lastPage > 1 && (
                        <nav
                            aria-label="ページネーション"
                            className="mt-6 flex justify-center items-center space-x-1 select-none"
                        >
                            <button
                                type="button"
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={currentPage <= 1}
                                className="px-3 py-2 rounded-md border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                戻る
                            </button>

                            {paginationItems.map((item) => {
                                if (item.type === 'ellipsis') {
                                    return (
                                        <span
                                            key={item.key}
                                            className="px-2 py-2 text-sm text-gray-500"
                                        >
                                            …
                                        </span>
                                    );
                                }

                                const isActive = item.page === currentPage;
                                return (
                                    <button
                                        key={item.key}
                                        type="button"
                                        onClick={() => goToPage(item.page)}
                                        aria-current={isActive ? 'page' : undefined}
                                        className={`px-3.5 py-2 rounded-md border text-sm font-medium ${
                                            isActive
                                                ? 'border-indigo-600 bg-indigo-600 text-white'
                                                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                                        }`}
                                    >
                                        {item.page}
                                    </button>
                                );
                            })}

                            <button
                                type="button"
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={currentPage >= lastPage}
                                className="px-3 py-2 rounded-md border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                次へ
                            </button>
                        </nav>
                    )}

                </div>
            </div>
        </>
    );
}