<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\PatientCategory;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PatientCategoryController extends Controller
{
    private function message(string $key): string
    {
        return __('messages/crud.'.$key, [
            'resource' => Str::lower(
                __('resources/patient_category.name')
            ),
        ]);
    }

    private function attributes(): array
    {
        return [
            'name' => Str::lower(
                __('resources/patient_category.attributes.name')
            ),
        ];
    }

    public function index(Request $request)
    {
        try {
            $perPage = $request->input('perPage', 10);
            $search = $request->input('search', '');

            $raw_patient_categories = PatientCategory::query();

            if ($search != '') {
                $raw_patient_categories->whereRaw(
                    'LOWER(name) LIKE ?',
                    ['%'.strtolower($search).'%']
                );
            }

            $patient_categories = (clone $raw_patient_categories)
                ->paginate($perPage)
                ->withQueryString();

            $filters = [
                'search' => $search,
                'perPage' => $perPage,
            ];

            return Inertia::render(
                'patientCategory/index',
                compact('patient_categories', 'filters')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading patient categories: '.$e->getMessage()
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
        return Inertia::render('patientCategory/create');
    }

    public function store(Request $request)
    {
        $request->validate(
            [
                'name' => 'required|string',
            ],
            [],
            $this->attributes()
        );

        try {
            $patient_category = new PatientCategory;
            $patient_category->name = $request->name;
            $patient_category->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('store.success'),
            ]);

            return to_route('patient-categories.index');
        } catch (\Exception $e) {
            Log::error(
                'Error storing patient category: '.$e->getMessage()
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
            $patient_category = PatientCategory::findOrFail($id);

            return Inertia::render(
                'patientCategory/edit',
                compact('patient_category')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading patient category for edit: '.$e->getMessage()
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
                'name' => 'required|string',
            ],
            [],
            $this->attributes()
        );

        try {
            $patient_category = PatientCategory::findOrFail($id);
            $patient_category->name = $request->name;
            $patient_category->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('update.success'),
            ]);

            return to_route('patient-categories.index');
        } catch (\Exception $e) {
            Log::error(
                'Error updating patient category: '.$e->getMessage()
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
            $patient_category = PatientCategory::findOrFail($id);
            $patient_category->delete();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('destroy.success'),
            ]);

            return back();
        } catch (\Exception $e) {
            Log::error(
                'Error deleting patient category: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('destroy.error'),
            ]);

            return back();
        }
    }
}
