<?php

namespace App\Http\Controllers;

use App\Models\EmployeePosition;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class EmployeePositionController extends Controller
{
    public function index(Request $request)
    {
        try {

            $perPage = $request->input('perPage', 10);
            $search = $request->input('search', '');

            $raw_employee_positions = EmployeePosition::query();

            if ($search != '') {
                $raw_employee_positions->whereRaw(
                    'LOWER(nama_posisi) LIKE ?',
                    ['%'.strtolower($search).'%']
                );
            }

            $employee_positions = (clone $raw_employee_positions)->paginate($perPage)->withQueryString();

            $filters = [
                'search' => $search,
                'perPage' => $perPage,
            ];

            return Inertia::render('employeePosition/index', compact('employee_positions', 'filters'));
        } catch (\Exception $e) {
            Log::error('Error loading employee positions: '.$e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Failed to load employee positions.',
            ]);

            return back();
        }
    }

    public function create()
    {
        return Inertia::render('employeePosition/create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama_posisi' => 'required|min:3',
        ], [
            'nama_posisi.required' => 'The position name field is required.',
            'nama_posisi.min' => 'The position name must be at least 3 characters.',
        ]);

        try {

            $employee_position = new EmployeePosition;
            $employee_position->nama_posisi = $request->nama_posisi;
            $employee_position->save();

            return redirect()->route('employee-positions.index')->with('success', 'Employee position created successfully.');
        } catch (\Exception $e) {
            Log::error('Error storing employee position: '.$e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Failed to create employee position.',
            ]);

            return back();
        }
    }

    public function edit($id)
    {
        try {
            $employee_position = EmployeePosition::findOrFail($id);

            return Inertia::render('employeePosition/edit', compact('employee_position'));
        } catch (\Exception $e) {
            Log::error('Error loading employee position for edit: '.$e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Employee position not found.',
            ]);

            return back();
        }
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'nama_posisi' => 'required|string',
        ], [
            'nama_posisi.required' => 'The position name field is required.',
            'nama_posisi.string' => 'The position name must be a valid string.',
        ]);

        try {
            $employee_position = EmployeePosition::findOrFail($id);
            $employee_position->nama_posisi = $request->nama_posisi;
            $employee_position->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => 'Employee position updated successfully.',
            ]);

            return to_route('employee-positions.index');

        } catch (\Exception $e) {
            Log::error('Error updating employee position: '.$e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Failed to update employee position.',
            ]);

            return back();
        }
    }

    public function destroy($id)
    {
        try {
            $employee_position = EmployeePosition::findOrFail($id);
            $employee_position->delete();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => 'Employee position deleted successfully.',
            ]);

            return back();

        } catch (\Exception $e) {
            Log::error('Error deleting employee position: '.$e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Failed to delete employee position.',
            ]);

            return back();
        }
    }
}
