<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Poly;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PolyController extends Controller
{
    private function message(string $key): string
    {
        return __('messages/crud.'.$key, [
            'resource' => Str::lower(
                __('resources/poly.name')
            ),
        ]);
    }

    private function attributes(): array
    {
        return [
            'kode_unit' => Str::lower(
                __('resources/poly.attributes.kode_unit')
            ),
            'nama_unit' => Str::lower(
                __('resources/poly.attributes.nama_unit')
            ),
            'is_active' => Str::lower(
                __('resources/poly.attributes.is_active')
            ),
            'deskripsi' => Str::lower(
                __('resources/poly.attributes.deskripsi')
            ),
        ];
    }

    public function index(Request $request)
    {
        try {
            $perPage = $request->input('perPage', 10);
            $search = $request->input('search', '');

            $raw_polies = Poly::query();

            if ($search != '') {
                $raw_polies->whereRaw(
                    'LOWER(nama_unit) LIKE ?',
                    ['%'.strtolower($search).'%']
                );
            }

            $polies = (clone $raw_polies)
                ->paginate($perPage)
                ->withQueryString();

            $filters = [
                'search' => $search,
                'perPage' => $perPage,
            ];

            return Inertia::render(
                'poly/index',
                compact('polies', 'filters')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading polies: '.$e->getMessage()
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
        return Inertia::render('poly/create');
    }

    public function store(Request $request)
    {
        $request->validate(
            [
                'kode_unit' => 'required|string',
                'nama_unit' => 'required|string',
                'is_active' => 'required',
            ],
            [],
            $this->attributes()
        );

        try {
            $poly = new Poly;
            $poly->kode_unit = $request->kode_unit;
            $poly->nama_unit = $request->nama_unit;
            $poly->is_active = $request->is_active;
            $poly->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('store.success'),
            ]);

            return to_route('polies.index');
        } catch (\Exception $e) {
            Log::error(
                'Error storing poly: '.$e->getMessage()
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
            $poly = Poly::findOrFail($id);

            return Inertia::render(
                'poly/edit',
                compact('poly')
            );
        } catch (\Exception $e) {
            Log::error(
                'Error loading poly for edit: '.$e->getMessage()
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
                'kode_unit' => 'required|string',
                'nama_unit' => 'required|string',
                'is_active' => 'required',
            ],
            [],
            $this->attributes()
        );

        try {
            $poly = Poly::findOrFail($id);
            $poly->kode_unit = $request->kode_unit;
            $poly->nama_unit = $request->nama_unit;
            $poly->is_active = $request->is_active;
            $poly->save();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('update.success'),
            ]);

            return to_route('polies.index');
        } catch (\Exception $e) {
            Log::error(
                'Error updating poly: '.$e->getMessage()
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
            $poly = Poly::findOrFail($id);
            $poly->delete();

            Inertia::flash('toast', [
                'type' => 'success',
                'message' => $this->message('destroy.success'),
            ]);

            return back();
        } catch (\Exception $e) {
            Log::error(
                'Error deleting poly: '.$e->getMessage()
            );

            Inertia::flash('toast', [
                'type' => 'error',
                'message' => $this->message('destroy.error'),
            ]);

            return back();
        }
    }
}
