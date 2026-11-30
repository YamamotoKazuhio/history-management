<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DestinationMaster;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DestinationMasterController extends Controller
{
    public function index()
    {
        $masters = DestinationMaster::all();

        return Inertia::render('Admin/DestinationMasters/Index', [
            'masters' => $masters,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/DestinationMasters/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'area' => ['nullable', 'string', 'max:255'],
        ]);

        DestinationMaster::create($validated);

        return redirect()->route('admin.destination-masters.index')->with('success', '社内移動先を追加しました。');
    }

    public function edit(DestinationMaster $destinationMaster)
    {
        return Inertia::render('Admin/DestinationMasters/Edit', [
            'master' => $destinationMaster,
        ]);
    }

    public function update(Request $request, DestinationMaster $destinationMaster)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'area' => ['nullable', 'string', 'max:255'],
        ]);

        $destinationMaster->update($validated);

        return redirect()->route('admin.destination-masters.index')->with('success', '社内移動先を更新しました。');
    }

    public function destroy(DestinationMaster $destinationMaster)
    {
        $destinationMaster->delete();

        return redirect()->route('admin.destination-masters.index')->with('success', '社内移動先を削除しました。');
    }
}