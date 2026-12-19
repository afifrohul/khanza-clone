<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Employee;
use App\Models\EmployeeMedicalPersonnel;
use App\Models\EmployeePosition;
use App\Models\User;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class EmployeeController extends Controller
{
    private function message(string $key): string
    {
        return __('messages/crud.'.$key, [
            'resource' => Str::lower(
                __('resources/employee.name')
            ),
        ]);
    }

    private function attributes(): array
    {
        return [
            'user_id' => Str::lower(
                __('resources/employee.attributes.user_id')
            ),
            'employee_position_id' => Str::lower(
                __('resources/employee.attributes.employee_position_id')
            ),
            'gelar_depan' => Str::lower(
                __('resources/employee.attributes.gelar_depan')
            ),
            'gelar_belakang' => Str::lower(
                __('resources/employee.attributes.gelar_belakang')
            ),
            'no_telp' => Str::lower(
                __('resources/employee.attributes.no_telp')
            ),
            'alamat' => Str::lower(
                __('resources/employee.attributes.alamat')
            ),
            'jenis_kelamin' => Str::lower(
                __('resources/employee.attributes.jenis_kelamin')
            ),
            'is_active' => Str::lower(
                __('resources/employee.attributes.is_active')
            ),
            'nip' => Str::lower(
                __('resources/employee.attributes.nip')
            ),
            'nik' => Str::lower(
                __('resources/employee.attributes.nik')
            ),
            'no_str' => Str::lower(
                __('resources/employee.attributes.no_str')
            ),
            'no_sip' => Str::lower(
                __('resources/employee.attributes.no_sip')
            ),
            'kode_dpjp_bpjs' => Str::lower(
                __('resources/employee.attributes.kode_dpjp_bpjs')
            ),
            'ihs_practitioner_id' => Str::lower(
                __('resources/employee.attributes.ihs_practitioner_id')
            ),
        ];
    }

    public function index(Request $request)
    {
        try {
            $perPage = $request->input('perPage', 10);
            $search = $request->input('search', '');

            $employee = Employee::with(['user:id,name', 'employeePosition:id,nama_posisi']);

            if ($search !== '') {
                $employee->whereHas('user', function ($query) use ($search) {
                    $query->whereRaw(
                        'LOWER(name) LIKE ?',
                        ['%' . strtolower($search) . '%']
                    );
                });
            }

            $employee = (clone $employee)
                ->paginate($perPage)
                ->withQueryString();

            $filters = [
                'search' => $search,
                'perPage' => $perPage,
            ];

            return Inertia::render(
                'employee/index',
                compact('employee', 'filters')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading employee: '.$e->getMessage()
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

        $users = User::get();
        $employeePositions = EmployeePosition::get();

        return Inertia::render('employee/create', compact('users', 'employeePositions'));
    }

    public function store(Request $request)
    {
        $request->validate(
            [
                'user_id' => 'required',
                'employee_position_id' => 'required',
                'gelar_depan' => 'string',
                'gelar_belakang' => 'string',
                'no_telp' => 'required|string',
                'alamat' => 'required|string',
                'jenis_kelamin' => 'required|string',
                'is_active' => 'required',
                'nip' => 'string',
                'nik' => 'string',
                'no_str' => 'string',
                'no_sip' => 'string',
                'kode_dpjp_bpjs' => 'string',
                'ihs_practitioner_id' => 'string',
            ],
            [],
            $this->attributes()
        );

        try {

            DB::transaction(function () use ($request) {
                $employee = new Employee;
                $employee->user_id = $request->user_id;
                $employee->employee_position_id = $request->employee_position_id;
                $employee->gelar_depan = $request->gelar_depan;
                $employee->gelar_belakang = $request->gelar_belakang;
                $employee->no_telp = $request->no_telp;
                $employee->alamat = $request->alamat;
                $employee->jenis_kelamin = $request->jenis_kelamin;
                $employee->is_active = $request->is_active;
                $employee->save();

                $employeeMedicalPersonnel = new EmployeeMedicalPersonnel;
                $employeeMedicalPersonnel->employee_id = $employee->id;
                $employeeMedicalPersonnel->nip = $request->nip;
                $employeeMedicalPersonnel->nik = $request->nik;
                $employeeMedicalPersonnel->no_str = $request->no_str;
                $employeeMedicalPersonnel->no_sip = $request->no_sip;
                $employeeMedicalPersonnel->kode_dpjp_bpjs = $request->kode_dpjp_bpjs;
                $employeeMedicalPersonnel->ihs_practitioner_id = $request->ihs_practitioner_id;
                $employeeMedicalPersonnel->save();
            });

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('store.success'),
            ]);

            return to_route('employees.index');
        } catch (\Exception $e) {
            Log::error(
                'Error storing employee: '.$e->getMessage()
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
            
            $users = User::with(['employee:id,gelar_depan,gelar_belakang,user_id'])->get();
            $employeePositions = EmployeePosition::get();
            $employee = Employee::with(['user', 'employeePosition', 'employeeMedicalPersonnel'])->findOrFail($id);

            return Inertia::render(
                'employee/edit',
                compact('employee', 'users', 'employeePositions')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading employee for edit: '.$e->getMessage()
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
                'user_id' => 'required',
                'employee_position_id' => 'required',
                'gelar_depan' => 'string',
                'gelar_belakang' => 'string',
                'no_telp' => 'required|string',
                'alamat' => 'required|string',
                'jenis_kelamin' => 'required|string',
                'is_active' => 'required',
                'nip' => 'string',
                'nik' => 'string',
                'no_str' => 'string',
                'no_sip' => 'string',
                'kode_dpjp_bpjs' => 'string',
                'ihs_practitioner_id' => 'string',
            ],
            [],
            $this->attributes()
        );

        try {
            DB::transaction(function () use ($request, $id) {
                $employee = Employee::findOrFail($id);
                $employee->user_id = $request->user_id;
                $employee->employee_position_id = $request->employee_position_id;
                $employee->gelar_depan = $request->gelar_depan;
                $employee->gelar_belakang = $request->gelar_belakang;
                $employee->no_telp = $request->no_telp;
                $employee->alamat = $request->alamat;
                $employee->jenis_kelamin = $request->jenis_kelamin;
                $employee->is_active = $request->boolean('is_active');
                $employee->save();

                EmployeeMedicalPersonnel::updateOrCreate(
                    ['employee_id' => $employee->id],
                    [
                        'nip' => $request->nip,
                        'nik' => $request->nik,
                        'no_str' => $request->no_str,
                        'no_sip' => $request->no_sip,
                        'kode_dpjp_bpjs' => $request->kode_dpjp_bpjs,
                        'ihs_practitioner_id' => $request->ihs_practitioner_id,
                    ]
                );
            });

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('update.success'),
            ]);

            return to_route('employees.index');
        } catch (\Throwable $e) {
            Log::error('Error updating employee: ' . $e->getMessage());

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
            $employee = Employee::findOrFail($id);
            $employee->delete();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('destroy.success'),
            ]);

            return back();
        } catch (\Exception $e) {
            Log::error(
                'Error deleting employee: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('destroy.error'),
            ]);

            return back();
        }
    }
}
