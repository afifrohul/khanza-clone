<?php

namespace App\Http\Controllers;

use App\Models\EmployeePosition;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;

class EmployeePositionController extends Controller
{
    private function message(string $key): string
    {
        return __('messages/crud.'.$key, [
            'resource' => Str::lower(
                __('resources/employee_position.name')
            ),
        ]);
    }

    private function attributes(): array
    {
        return [
            'nama_posisi' => Str::lower(
                __('resources/employee_position.attributes.nama_posisi')
            ),
        ];
    }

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

            $employee_positions = (clone $raw_employee_positions)
                ->paginate($perPage)
                ->withQueryString();

            $filters = [
                'search' => $search,
                'perPage' => $perPage,
            ];

            return Inertia::render(
                'employeePosition/index',
                compact('employee_positions', 'filters')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading employee positions: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('index.error'),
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
        $request->validate(
            [
                'nama_posisi' => 'required|string|min:3',
            ],
            [],
            $this->attributes()
        );

        try {
            $employee_position = new EmployeePosition;
            $employee_position->nama_posisi = $request->nama_posisi;
            $employee_position->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('store.success'),
            ]);

            return to_route('employee-positions.index');
        } catch (\Exception $e) {
            Log::error(
                'Error storing employee position: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('store.error'),
            ]);

            return back();
        }
    }

    public function edit($id)
    {
        try {
            $employee_position = EmployeePosition::findOrFail($id);

            return Inertia::render(
                'employeePosition/edit',
                compact('employee_position')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading employee position for edit: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('not_found'),
            ]);

            return back();
        }
    }

    public function update(Request $request, $id)
    {
        $request->validate(
            [
                'nama_posisi' => 'required|string|min:3',
            ],
            [],
            $this->attributes()
        );

        try {
            $employee_position = EmployeePosition::findOrFail($id);
            $employee_position->nama_posisi = $request->nama_posisi;
            $employee_position->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('update.success'),
            ]);

            return to_route('employee-positions.index');
        } catch (\Exception $e) {
            Log::error(
                'Error updating employee position: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('update.error'),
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
                'message' => $this->message('destroy.success'),
            ]);

            return back();
        } catch (\Exception $e) {
            Log::error(
                'Error deleting employee position: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('destroy.error'),
            ]);

            return back();
        }
    }
}