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
                'message' => 'Gagal memuat data jabatan pegawai.',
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
            'nama_posisi.required' => 'Nama jabatan wajib diisi.',
            'nama_posisi.min' => 'Nama jabatan harus terdiri dari minimal 3 karakter.',
        ]);

        try {

            $employee_position = new EmployeePosition;
            $employee_position->nama_posisi = $request->nama_posisi;
            $employee_position->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => 'Jabatan pegawai berhasil ditambahkan.',
            ]);

            return to_route('employee-positions.index');
        } catch (\Exception $e) {
            Log::error('Error storing employee position: '.$e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Gagal menambahkan jabatan pegawai.',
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
                'message' => 'Jabatan pegawai tidak ditemukan.',
            ]);

            return back();
        }
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'nama_posisi' => 'required|string',
        ], [
            'nama_posisi.required' => 'Nama jabatan wajib diisi.',
            'nama_posisi.string' => 'Nama jabatan harus berupa teks yang valid.',
        ]);

        try {
            $employee_position = EmployeePosition::findOrFail($id);
            $employee_position->nama_posisi = $request->nama_posisi;
            $employee_position->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => 'Jabatan pegawai berhasil diperbarui.',
            ]);

            return to_route('employee-positions.index');

        } catch (\Exception $e) {
            Log::error('Error updating employee position: '.$e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Gagal memperbarui jabatan pegawai.',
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
                'message' => 'Jabatan pegawai berhasil dihapus.',
            ]);

            return back();

        } catch (\Exception $e) {
            Log::error('Error deleting employee position: '.$e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Gagal menghapus jabatan pegawai.',
            ]);

            return back();
        }
    }
}
