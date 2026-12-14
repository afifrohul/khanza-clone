<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;
use App\Models\EmployeePosition;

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
                    ['%' . strtolower($search) . '%']
                );
            }

            $employee_positions = (clone $raw_employee_positions)->paginate($perPage)->withQueryString();

            $filters = [
                'search' => $search,
                'perPage' => $perPage,
            ];

            return Inertia::render('employeePosition/index', compact('employee_positions', 'filters'));
        } catch (\Exception $e) {
            Log::error('Error loading employee positions: ' . $e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Failed to load employee positions.',
            ]);

            return back();
        }
    }

    public function edit($id)
    {
        try {
            $faskes_profile = FaskesProfile::findOrFail($id);
            return Inertia::render('faskesProfile/edit', compact('faskes_profile'));
        } catch (\Exception $e) {
            Log::error('Error loading faskes profile for edit: ' . $e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Faskes profile not found.',
            ]);

            return back();
        }
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'nama_faskes' => 'required|string',
            'alamat' => 'required|string',
            'kota' => 'required|string',
            'provinsi' => 'required|string',
            'email' => 'required|string',
            'no_telp' => 'required|string',
            'kode_faskes_bpjs' => 'string',
            'kode_faskes_kemenkes' => 'string',
            'ihs_organization_id' => 'string'

        ]);

        try {
            $faskes_profile = FaskesProfile::findOrFail($id);
            $faskes_profile->nama_faskes = $request->nama_faskes;
            $faskes_profile->alamat = $request->alamat;
            $faskes_profile->kota = $request->kota;
            $faskes_profile->provinsi = $request->provinsi;
            $faskes_profile->email = $request->email;
            $faskes_profile->no_telp = $request->no_telp;
            $faskes_profile->kode_faskes_bpjs = $request->kode_faskes_bpjs;
            $faskes_profile->kode_faskes_kemenkes = $request->kode_faskes_kemenkes;
            $faskes_profile->ihs_organization_id = $request->ihs_organization_id;
            $faskes_profile->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => 'Faskes profile updated successfully.',
            ]);

            return to_route('faskes-profiles.index');

        } catch (\Exception $e) {
            Log::error('Error updating faskes profile: ' . $e->getMessage());

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Failed to update faskes profile.',
            ]);

            return back();
        }
    }
}
