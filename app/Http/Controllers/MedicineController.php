<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Medicine;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;

class MedicineController extends Controller
{
    private function message(string $key): string
    {
        return __('messages/crud.'.$key, [
            'resource' => Str::lower(
                __('resources/medicine.name')
            ),
        ]);
    }

    private function attributes(): array
    {
        return [
            'name' => Str::lower(
                __('resources/medicine.attributes.name')
            ),
            'unit' => Str::lower(
                __('resources/medicine.attributes.name')
            ),
        ];
    }

    public function index(Request $request)
    {
        try {
            $perPage = $request->input('perPage', 10);
            $search = $request->input('search', '');

            $raw_medicines = Medicine::query();

            if ($search != '') {
                $raw_medicines->whereRaw(
                    'LOWER(name) LIKE ?',
                    ['%'.strtolower($search).'%']
                );
            }

            $medicines = (clone $raw_medicines)
                ->paginate($perPage)
                ->withQueryString();

            $filters = [
                'search' => $search,
                'perPage' => $perPage,
            ];

            return Inertia::render(
                'medicine/index',
                compact('medicines', 'filters')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading medicines: '.$e->getMessage()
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
        return Inertia::render('medicine/create');
    }

    public function store(Request $request)
    {
        $request->validate(
            [
                'name' => 'required|string',
                'unit' => 'required|string',
            ],
            [],
            $this->attributes()
        );

        try {
            $medicine = new Medicine;
            $medicine->name = $request->name;
            $medicine->unit = $request->unit;
            $medicine->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('store.success'),
            ]);

            return to_route('medicines.index');
        } catch (\Exception $e) {
            Log::error(
                'Error storing medicine: '.$e->getMessage()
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
            $medicine = Medicine::findOrFail($id);

            return Inertia::render(
                'medicine/edit',
                compact('medicine')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading medicine for edit: '.$e->getMessage()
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
                'unit' => 'required|string',
            ],
            [],
            $this->attributes()
        );

        try {
            $medicine = Medicine::findOrFail($id);
            $medicine->name = $request->name;
            $medicine->unit = $request->unit;
            $medicine->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('update.success'),
            ]);

            return to_route('medicines.index');
        } catch (\Exception $e) {
            Log::error(
                'Error updating medicine: '.$e->getMessage()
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
            $medicine = Medicine::findOrFail($id);
            $medicine->delete();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('destroy.success'),
            ]);

            return back();
        } catch (\Exception $e) {
            Log::error(
                'Error deleting medicine: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('destroy.error'),
            ]);

            return back();
        }
    }
}
